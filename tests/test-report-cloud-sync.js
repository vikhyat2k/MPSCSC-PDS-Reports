const assert = require('assert');
const fs = require('fs');
const path = require('path');
const DatabaseManager = require('../server/database/db');
const ReportAutoPublisher = require('../server/services/reportAutoPublisher');
const { syncSeedDb } = require('../scripts/sync-seed-db');

async function run() {
    console.log('🧪 Testing Local Report Create/Delete -> Render Cloud Sync Pipeline...\n');

    const db = new DatabaseManager();
    await db.init();
    const publisher = new ReportAutoPublisher(db);

    // 1. Verify production & opt-out guards prevent accidental git pushes on Render or in CI/tests
    const prevNodeEnv = process.env.NODE_ENV;
    const prevFlag = process.env.REPORT_CLOUD_SYNC;

    process.env.NODE_ENV = 'production';
    assert.strictEqual(publisher.isReportCloudSyncEnabled(), false, 'Cloud sync must be disabled in production');

    process.env.NODE_ENV = 'test';
    assert.strictEqual(publisher.isReportCloudSyncEnabled(), false, 'Cloud sync must be disabled in test env');

    process.env.NODE_ENV = 'development';
    process.env.REPORT_CLOUD_SYNC = 'false';
    assert.strictEqual(publisher.isReportCloudSyncEnabled(), false, 'Cloud sync must honor REPORT_CLOUD_SYNC=false');
    const skippedRes = await publisher.syncReportsToCloud('test_skip');
    assert.strictEqual(skippedRes.skipped, true, 'syncReportsToCloud must skip when disabled');

    delete process.env.REPORT_CLOUD_SYNC;
    assert.strictEqual(publisher.isReportCloudSyncEnabled(), true, 'Cloud sync must be active on localhost dev with .git');
    console.log('✅ 1. Environment & safety guards verified');

    // 2. Verify live DB handle remains open & usable after syncSeedDb({ db })
    await syncSeedDb({ db, backupLabel: 'test-cloud-sync' });
    const checkRow = await db.get('SELECT COUNT(*) AS cnt FROM reports');
    assert(checkRow && checkRow.cnt >= 1, 'Open DB handle must remain usable after syncSeedDb({ db })');
    console.log(`✅ 2. In-process syncSeedDb({ db }) succeeded without closing live DB handle (reports=${checkRow.cnt})`);

    // 3. Verify publishNow updates published_manifest.json cleanly
    const manifest = await publisher.publishNow('test_cloud_sync_manifest');
    assert(manifest && fs.existsSync(publisher.manifestPath), 'published_manifest.json must exist after publishNow');
    console.log(`✅ 3. Published manifest verified (artifacts=${manifest.reportsArtifactsCount})`);

    // 4. Verify server.js hooks scheduleCloudSync on create, PDF generation, publish, and delete
    const serverSrc = fs.readFileSync(path.join(__dirname, '../server.js'), 'utf8');
    const hooks = [
        "reportAutoPublisher.scheduleCloudSync('report_saved')",
        "reportAutoPublisher.scheduleCloudSync(`pdf_generated_${scheme}_${req.params.id}`)",
        "reportAutoPublisher.scheduleCloudSync(`report_deleted_${id}`)",
        "reportAutoPublisher.scheduleCloudSync(`report_published_${scheme}_${report.id}`)",
        "/api/automation/sync-reports-cloud"
    ];
    for (const h of hooks) {
        assert(serverSrc.includes(h), `Missing cloud sync hook in server.js: ${h}`);
    }

    // Verify ReportAutoPublisher uses git add -A -- reports/ database/pds-seed.db (covers deletions & additions)
    const pubSrc = fs.readFileSync(path.join(__dirname, '../server/services/reportAutoPublisher.js'), 'utf8');
    assert(pubSrc.includes("'add', '-A', '--', 'reports/', 'database/pds-seed.db'"), 'git add -A scoped to reports/ and database/pds-seed.db missing');
    assert(pubSrc.includes("'commit', '-m', msg, '--', 'reports/', 'database/pds-seed.db'"), 'scoped git commit missing');
    console.log('✅ 4. Scoped git add -A (additions + deletions) & server mutation hooks verified');

    if (prevNodeEnv !== undefined) process.env.NODE_ENV = prevNodeEnv;
    else delete process.env.NODE_ENV;
    if (prevFlag !== undefined) process.env.REPORT_CLOUD_SYNC = prevFlag;

    await db.close();
    console.log('\n🎉 ALL REPORT CLOUD SYNC TESTS PASSED!');
}

run().catch(err => {
    console.error('❌ Test failed:', err);
    process.exit(1);
});
