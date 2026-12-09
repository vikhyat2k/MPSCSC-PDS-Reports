/**
 * Safe Database Seed Synchronizer
 * 1. Creates a timestamped backup of database/pds-reports.db in database/backups/
 * 2. Checkpoints SQLite WAL into database/pds-reports.db
 * 3. Writes an isolated copy to database/pds-seed.db and scrubs credential/token tables
 * 4. Runs PRAGMA integrity_check and prints exact row counts
 */
const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const DatabaseManager = require('../server/database/db');

function runSql(sqliteDb, sql) {
    return new Promise((resolve, reject) => {
        sqliteDb.run(sql, err => (err ? reject(err) : resolve()));
    });
}

function getSql(sqliteDb, sql) {
    return new Promise((resolve, reject) => {
        sqliteDb.get(sql, (err, row) => (err ? reject(err) : resolve(row)));
    });
}

async function syncSeedDb(options = {}) {
    const dbDir = path.join(__dirname, '../database');
    const livePath = path.join(dbDir, 'pds-reports.db');
    const seedPath = path.join(dbDir, 'pds-seed.db');

    const externalDb = options.db || null;
    const db = externalDb || new DatabaseManager();
    if (!externalDb) {
        await db.init();
    }

    const backup = await db.createBackup(options.backupLabel || 'pre-seed-sync');
    console.log(`💾 Created backup: ${backup.filename} (${(backup.size / (1024 * 1024)).toFixed(2)} MB)`);

    await db.run('PRAGMA wal_checkpoint(TRUNCATE);');
    if (!externalDb) {
        await db.close();
    }

    const tmpSeed = path.join(dbDir, 'pds-seed.db.tmp');
    await fs.promises.copyFile(livePath, tmpSeed);

    const seedConn = new sqlite3.Database(tmpSeed);
    try {
        await runSql(seedConn, 'PRAGMA journal_mode = DELETE;');
        // Never commit live credentials, OAuth tokens, or volatile session artifacts in pds-seed.db
        await runSql(seedConn, 'DELETE FROM credentials;').catch(() => {});
        await runSql(seedConn, 'DELETE FROM official_email_accounts;').catch(() => {});
        await runSql(seedConn, 'VACUUM;');
        const check = await getSql(seedConn, 'PRAGMA integrity_check;');
        if (!check || check.integrity_check !== 'ok') {
            throw new Error(`Seed DB integrity check failed: ${JSON.stringify(check)}`);
        }
        const counts = await getSql(
            seedConn,
            `SELECT
                (SELECT COUNT(*) FROM reports) AS reports,
                (SELECT COUNT(*) FROM supervision_tasks) AS tasks,
                (SELECT COUNT(*) FROM sop20932_state) AS sopCycles,
                (SELECT COUNT(*) FROM sop20932_stock_centers) AS sopCenters`
        );
        console.log('📊 Scrubbed & verified seed snapshot:', counts);
    } finally {
        await new Promise(resolve => seedConn.close(() => resolve()));
    }

    await fs.promises.rename(tmpSeed, seedPath);
    // Remove leftover tmp wal/shm if created during VACUUM
    for (const suffix of ['-wal', '-shm']) {
        const p = seedPath + suffix;
        if (fs.existsSync(p)) fs.unlinkSync(p);
    }
    const stat = await fs.promises.stat(seedPath);
    console.log(`✅ Synchronized database/pds-seed.db (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`);
}

if (require.main === module) {
    syncSeedDb().catch(err => {
        console.error('❌ Seed sync failed:', err);
        process.exit(1);
    });
}

module.exports = { syncSeedDb };
