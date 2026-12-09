const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
const { execFile } = require('child_process');
const { syncSeedDb } = require('../../scripts/sync-seed-db');

function execFileAsync(cmd, args, opts = {}) {
    return new Promise((resolve, reject) => {
        execFile(cmd, args, opts, (err, stdout, stderr) => {
            if (err) {
                err.stdout = stdout;
                err.stderr = stderr;
                return reject(err);
            }
            resolve({ stdout: String(stdout || ''), stderr: String(stderr || '') });
        });
    });
}

/**
 * Automated Report Publishing, Health Telemetry & Failure Notification Service
 * Keeps published report manifests & SOP summaries synchronized with SQLite changes,
 * syncs newly generated/deleted localhost reports + seed DB to GitHub/Render,
 * and provides structured logging + failure notification safeguards.
 */
class ReportAutoPublisher {
    constructor(db, options = {}) {
        this.db = db;
        this.rootDir = options.rootDir || path.join(__dirname, '../..');
        this.reportsDir = options.reportsDir || path.join(this.rootDir, 'reports');
        this.logsDir = options.logsDir || path.join(this.rootDir, 'logs');
        this.manifestPath = path.join(this.reportsDir, 'published_manifest.json');
        this.logFilePath = path.join(this.logsDir, 'automation.log');
        this.debounceTimer = null;
        this.isPublishing = false;
        this.lastResult = null;
        this.lastError = null;
        this.cloudSyncTimer = null;
        this.isSyncingCloud = false;
        this.pendingCloudSyncReason = null;
        this.lastCloudSync = null;
        this.lastCloudSyncError = null;
    }

    async logEvent(level, event, details = {}) {
        const entry = {
            ts: new Date().toISOString(),
            level,
            event,
            ...details
        };
        try {
            await fs.promises.mkdir(this.logsDir, { recursive: true });
            await fs.promises.appendFile(this.logFilePath, JSON.stringify(entry) + '\n', 'utf8');
        } catch (_) {}
    }

    async notifyFailure(subject, errorMessage, context = {}) {
        await this.logEvent('ERROR', 'FAILURE_ALERT', { subject, errorMessage, context });

        // 1. Optional webhook notification (Slack / Discord / custom Render monitor)
        const webhookUrl = process.env.FAILURE_WEBHOOK_URL;
        if (webhookUrl) {
            try {
                await fetch(webhookUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        service: 'pds-lifting-report',
                        level: 'error',
                        subject,
                        error: errorMessage,
                        context,
                        timestamp: new Date().toISOString()
                    })
                });
            } catch (err) {
                console.warn('⚠️ [AutoPublisher] Webhook notification failed:', err.message);
            }
        }

        // 2. Optional Email alert via configured SMTP environment variables
        if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS && process.env.EMAIL_TO) {
            try {
                const transporter = nodemailer.createTransport({
                    host: process.env.EMAIL_HOST,
                    port: Number(process.env.EMAIL_PORT) || 587,
                    secure: Number(process.env.EMAIL_PORT) === 465,
                    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
                });
                await transporter.sendMail({
                    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
                    to: process.env.EMAIL_TO,
                    subject: `[PDS Portal Alert] ${subject}`,
                    text: `Error: ${errorMessage}\nTimestamp: ${new Date().toISOString()}\nContext: ${JSON.stringify(context, null, 2)}`
                });
            } catch (err) {
                console.warn('⚠️ [AutoPublisher] Email alert skipped:', err.message);
            }
        }
    }

    /**
     * Build and atomically write reports/published_manifest.json from live SQLite records.
     */
    async publishNow(reason = 'manual', opts = {}) {
        if (this.isPublishing) {
            return this.lastResult || { skipped: true, reason: 'already_publishing' };
        }
        this.isPublishing = true;
        const startedAt = Date.now();
        try {
            await fs.promises.mkdir(this.reportsDir, { recursive: true });
            const health = await this.db.checkHealth();
            if (!health.healthy) {
                throw new Error('Database health check failed during publish');
            }

            if (opts.createBackup) {
                await this.db.createBackup(`publish-${reason}`);
            }

            const schemes = ['nfsa', 'nfsa_daterange', 'mdm', 'icds', 'welfare'];
            const latestByScheme = {};
            let totalReports = 0;

            const totalRow = await this.db.get('SELECT COUNT(*) AS cnt FROM reports');
            totalReports = totalRow ? totalRow.cnt : 0;

            for (const sc of schemes) {
                const row = await this.db.get(
                    `SELECT id, scheme, month, year, filename, total_allocation, total_dispatch, total_pos_receipt, dispatch_percentage, generated_at, from_date, to_date
                     FROM reports WHERE scheme = ? ORDER BY generated_at DESC, id DESC LIMIT 1`,
                    [sc]
                );
                if (row) {
                    const excelExists = row.filename ? fs.existsSync(path.join(this.reportsDir, row.filename)) : false;
                    const pdfCandidate = row.filename ? row.filename.replace(/\.xlsx$/i, '.pdf') : '';
                    const pdfExists = pdfCandidate ? fs.existsSync(path.join(this.reportsDir, pdfCandidate)) : false;
                    latestByScheme[sc] = {
                        id: row.id,
                        month: row.month,
                        year: row.year,
                        fromDate: row.from_date || null,
                        toDate: row.to_date || null,
                        filename: row.filename,
                        excelExists,
                        pdfExists,
                        totalAllotted: row.total_allocation,
                        totalDispatched: row.total_dispatch,
                        totalReceived: row.total_pos_receipt,
                        dispatchPercentage: row.dispatch_percentage,
                        generatedAt: row.generated_at
                    };
                }
            }

            const tasksRow = await this.db.get('SELECT COUNT(*) AS cnt FROM supervision_tasks');
            const sopCycles = await this.db.all('SELECT cycle, selected_district, updated_at FROM sop20932_state ORDER BY updated_at DESC');
            const sopApr = await this.db.get(
                `SELECT COUNT(*) AS total,
                        SUM(CASE WHEN status = 'RM स्वीकृत' THEN 1 ELSE 0 END) AS approved
                 FROM sop20932_approvals`
            );

            const filesOnDisk = (await fs.promises.readdir(this.reportsDir)).filter(f => /\.(pdf|xlsx)$/i.test(f));

            const manifest = {
                publishedAt: new Date().toISOString(),
                reason,
                durationMs: Date.now() - startedAt,
                database: {
                    healthy: true,
                    totalReports,
                    supervisionTasks: tasksRow ? tasksRow.cnt : 0,
                    sop20932Cycles: sopCycles.length,
                    sop20932Approvals: {
                        total: sopApr ? sopApr.total : 0,
                        approved: sopApr && sopApr.approved ? sopApr.approved : 0
                    }
                },
                reportsArtifactsCount: filesOnDisk.length,
                latestByScheme,
                sop20932ActiveCycles: sopCycles
            };

            const tmpPath = this.manifestPath + '.tmp';
            await fs.promises.writeFile(tmpPath, JSON.stringify(manifest, null, 2), 'utf8');
            await fs.promises.rename(tmpPath, this.manifestPath);

            this.lastResult = manifest;
            this.lastError = null;
            await this.logEvent('INFO', 'REPORT_MANIFEST_PUBLISHED', {
                reason,
                totalReports,
                reportsArtifactsCount: filesOnDisk.length,
                durationMs: manifest.durationMs
            });
            return manifest;
        } catch (err) {
            this.lastError = { message: err.message, at: new Date().toISOString(), reason };
            await this.notifyFailure('Automated Report Publish Failed', err.message, { reason });
            throw err;
        } finally {
            this.isPublishing = false;
        }
    }

    /**
     * Debounced trigger after database writes so rapid saves coalesce cleanly.
     */
    schedulePublish(reason = 'data_change', delayMs = 1500) {
        if (this.debounceTimer) clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => {
            this.publishNow(reason).catch(err => {
                console.warn(`⚠️ [AutoPublisher] Scheduled publish (${reason}) failed:`, err.message);
            });
        }, delayMs);
    }

    isReportCloudSyncEnabled() {
        if (process.env.NODE_ENV === 'production' || process.env.NODE_ENV === 'test') return false;
        if (process.env.REPORT_CLOUD_SYNC === 'false') return false;
        return fs.existsSync(path.join(this.rootDir, '.git'));
    }

    /**
     * Debounced trigger after local report generation, PDF update, or deletion
     * so added, updated, and deleted files in reports/ + database/pds-seed.db sync to GitHub/Render.
     */
    scheduleCloudSync(reason = 'report_change', delayMs = 8000) {
        if (!this.isReportCloudSyncEnabled()) return false;
        if (this.cloudSyncTimer) clearTimeout(this.cloudSyncTimer);
        this.cloudSyncTimer = setTimeout(() => {
            this.cloudSyncTimer = null;
            this.syncReportsToCloud(reason).catch(err => {
                console.warn(`⚠️ [CloudSync] Scheduled report sync (${reason}) failed:`, err.message);
            });
        }, delayMs);
        if (this.cloudSyncTimer.unref) this.cloudSyncTimer.unref();
        return true;
    }

    /**
     * Synchronize local reports/ (including additions & deletions) and database/pds-seed.db
     * to origin/main so Render auto-deploys exact local report state.
     */
    async syncReportsToCloud(reason = 'manual') {
        if (!this.isReportCloudSyncEnabled()) {
            return { synced: false, skipped: true, reason: 'cloud_sync_disabled_or_production' };
        }
        if (this.isSyncingCloud) {
            this.pendingCloudSyncReason = reason;
            return { synced: false, queued: true, reason: 'sync_in_progress' };
        }

        this.isSyncingCloud = true;
        const startedAt = Date.now();
        try {
            await this.publishNow(`cloud_sync_${reason}`);
            await syncSeedDb({ db: this.db, backupLabel: `cloud-${reason}` });

            // Stage ONLY reports/ (additions + deletions + manifest) and database/pds-seed.db
            await execFileAsync('git', ['add', '-A', '--', 'reports/', 'database/pds-seed.db'], { cwd: this.rootDir });

            const { stdout: changedFilesRaw } = await execFileAsync(
                'git',
                ['diff', '--cached', '--name-status', '--', 'reports/', 'database/pds-seed.db'],
                { cwd: this.rootDir }
            );
            const changedLines = changedFilesRaw.split(/\r?\n/).map(s => s.trim()).filter(Boolean);

            if (changedLines.length === 0) {
                this.lastCloudSync = {
                    synced: false,
                    at: new Date().toISOString(),
                    reason,
                    changesCount: 0,
                    durationMs: Date.now() - startedAt
                };
                await this.logEvent('INFO', 'CLOUD_SYNC_NO_CHANGES', { reason });
                return this.lastCloudSync;
            }

            const msg = `chore(data-sync): sync reports & seed DB (${reason})`;
            await execFileAsync('git', ['commit', '-m', msg, '--', 'reports/', 'database/pds-seed.db'], { cwd: this.rootDir });
            await execFileAsync('git', ['push', 'origin', 'main'], { cwd: this.rootDir });

            // Optionally trigger Render Deploy Hook if configured locally
            if (process.env.RENDER_DEPLOY_HOOK_URL) {
                await fetch(process.env.RENDER_DEPLOY_HOOK_URL, { method: 'POST' }).catch(() => {});
            }

            this.lastCloudSync = {
                synced: true,
                at: new Date().toISOString(),
                reason,
                changesCount: changedLines.length,
                changesSample: changedLines.slice(0, 10),
                durationMs: Date.now() - startedAt
            };
            this.lastCloudSyncError = null;
            await this.logEvent('INFO', 'CLOUD_SYNC_PUSHED', this.lastCloudSync);
            console.log(`☁️ [CloudSync] Pushed ${changedLines.length} report/DB change(s) (${reason}) -> Render auto-deploy triggered.`);
            return this.lastCloudSync;
        } catch (err) {
            this.lastCloudSyncError = {
                message: err.stderr || err.message,
                at: new Date().toISOString(),
                reason
            };
            await this.notifyFailure('Local Report Cloud Sync Failed', err.stderr || err.message, { reason });
            throw err;
        } finally {
            this.isSyncingCloud = false;
            if (this.pendingCloudSyncReason) {
                const queuedReason = this.pendingCloudSyncReason;
                this.pendingCloudSyncReason = null;
                this.scheduleCloudSync(`queued_${queuedReason}`, 3000);
            }
        }
    }

    getStatus() {
        let diskManifest = null;
        try {
            if (fs.existsSync(this.manifestPath)) {
                diskManifest = JSON.parse(fs.readFileSync(this.manifestPath, 'utf8'));
            }
        } catch (_) {}
        return {
            isPublishing: this.isPublishing,
            lastError: this.lastError,
            reportCloudSyncEnabled: this.isReportCloudSyncEnabled(),
            isSyncingCloud: this.isSyncingCloud,
            lastCloudSync: this.lastCloudSync,
            lastCloudSyncError: this.lastCloudSyncError,
            manifest: this.lastResult || diskManifest
        };
    }
}

module.exports = ReportAutoPublisher;
