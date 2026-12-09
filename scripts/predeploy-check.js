/**
 * Pre-Deploy & Build Validation Check
 * Verifies:
 *  1. Critical project files & configuration JSON validity
 *  2. JS syntax checks (`node -c`) across server, services, scripts, and public JS
 *  3. SQLite database schema, integrity_check, and seed DB presence (`database/pds-seed.db`)
 *  4. Security & SOP 20932 critical routes
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const sqlite3 = require('sqlite3').verbose();

const ROOT = path.resolve(__dirname, '..');

function collectJsFiles(dir, out = []) {
    if (!fs.existsSync(dir)) return out;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            if (entry.name === 'node_modules' || entry.name === '.git') continue;
            collectJsFiles(full, out);
        } else if (entry.name.endsWith('.js')) {
            out.push(full);
        }
    }
    return out;
}

function checkSqliteFile(dbPath) {
    return new Promise((resolve, reject) => {
        if (!fs.existsSync(dbPath)) {
            return reject(new Error(`Missing SQLite file: ${dbPath}`));
        }
        const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, err => {
            if (err) return reject(err);
        });
        db.get('PRAGMA integrity_check;', (err, row) => {
            if (err) {
                db.close();
                return reject(err);
            }
            if (!row || row.integrity_check !== 'ok') {
                db.close();
                return reject(new Error(`Integrity check failed for ${dbPath}: ${JSON.stringify(row)}`));
            }
            db.get(
                `SELECT (SELECT COUNT(*) FROM reports) AS reports,
                        (SELECT COUNT(*) FROM credentials) AS creds,
                        (SELECT COUNT(*) FROM official_email_accounts) AS emailAccounts`,
                (e2, counts) => {
                    db.close();
                    if (e2) return reject(e2);
                    resolve(counts);
                }
            );
        });
    });
}

async function main() {
    console.log('🔍 Running PDS Portal Pre-Deploy Validation...\n');

    // 1. Critical files
    const requiredFiles = [
        'server.js',
        'package.json',
        'render.yaml',
        'Dockerfile',
        'server/database/db.js',
        'server/services/reportAutoPublisher.js',
        'public/index.html',
        'public/supervision.html',
        'public/sop20932.js',
        'database/pds-seed.db'
    ];
    for (const rel of requiredFiles) {
        const p = path.join(ROOT, rel);
        if (!fs.existsSync(p) || fs.statSync(p).size === 0) {
            throw new Error(`Required file missing or empty: ${rel}`);
        }
    }
    console.log(`✅ 1. All ${requiredFiles.length} critical files present and non-empty`);

    // 2. JSON configs
    const jsonFiles = ['package.json', 'config/sectors.json', 'config/shops-mapping.json', 'config/lifting-adjustments.json']
        .filter(rel => fs.existsSync(path.join(ROOT, rel)));
    for (const rel of jsonFiles) {
        JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
    }
    console.log(`✅ 2. Parsed ${jsonFiles.length} JSON configuration files cleanly`);

    // 3. JS syntax checks across runtime codebase and active automation scripts
    const activeScripts = ['autoCloudSync.js', 'pid-manager.js', 'predeploy-check.js', 'sync-seed-db.js', 'migrate_historical_reports_remap.js']
        .map(name => path.join(ROOT, 'scripts', name))
        .filter(p => fs.existsSync(p));
    const jsFiles = [
        path.join(ROOT, 'server.js'),
        ...collectJsFiles(path.join(ROOT, 'server')),
        ...activeScripts,
        ...collectJsFiles(path.join(ROOT, 'public'))
    ];
    for (const file of jsFiles) {
        execFileSync(process.execPath, ['-c', file], { stdio: 'pipe' });
    }
    console.log(`✅ 3. Syntax check (node -c) passed on ${jsFiles.length} active JavaScript files`);

    // 4. Verify database/pds-seed.db integrity and ensure no credential secrets are stored in seed
    const seedStats = await checkSqliteFile(path.join(ROOT, 'database/pds-seed.db'));
    if (seedStats.creds > 0 || seedStats.emailAccounts > 0) {
        throw new Error(`Security check failed: pds-seed.db contains ${seedStats.creds} credentials / ${seedStats.emailAccounts} email accounts. Run npm run sync:seed.`);
    }
    console.log(`✅ 4. Seed DB integrity OK (reports: ${seedStats.reports}, scrubbed credentials/tokens: 0)`);

    // 5. Verify health & automation routes exist in server.js
    const serverSrc = fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8');
    for (const token of ['/api/health', '/healthz', '/api/automation/status', '/api/automation/publish-now', '/api/automation/sync-reports-cloud', '/api/reports/:id/publish']) {
        if (!serverSrc.includes(token)) {
            throw new Error(`Missing route ${token} in server.js`);
        }
    }
    console.log('✅ 5. Health, automation, and publish endpoints verified in server.js');
    console.log('\n🎉 PRE-DEPLOY VALIDATION PASSED!');
}

main().catch(err => {
    console.error('❌ Pre-deploy validation failed:', err.message);
    process.exit(1);
});
