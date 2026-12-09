const assert = require('assert');
const fs = require('fs');
const path = require('path');
const DatabaseManager = require('../server/database/db');

async function runTests() {
    console.log('🧪 Starting PDS SOP (20932 / 07.12.2026) Supervision Module Verification...\n');

    const db = new DatabaseManager();
    await db.init();

    // 1. Verify Official HQ Order SOP-20932-2026-12-07 seeding
    await db.seedSop20932OrderIfNeeded();
    const orderTask = await db.getSupervisionTaskById('SOP-20932-2026-12-07');
    assert(orderTask, 'SOP-20932-2026-12-07 must be seeded in supervision_tasks');
    assert(orderTask.letter_ref_no.includes('20932'), 'Order letter_ref_no must reference 20932');
    assert.strictEqual(orderTask.letter_date, '2026-12-07', 'Order date must be 2026-12-07');
    console.log('✅ 1. Official Order SOP-20932-2026-12-07 verified in supervision_tasks');

    // 2. Verify DM and RM SOP point persistence in temporary test cycle '2099-01'
    const testCycle = '2099-01';
    const dmSaved = await db.savePdsSopPoint({
        cycle_month: testCycle,
        role_level: 'dm',
        point_no: 2,
        status: 'COMPLETED',
        action_date: '2099-01-03',
        deficit_demand_sent: 1,
        remarks: 'Test DM demand sent before 5th'
    });
    assert.strictEqual(dmSaved.status, 'COMPLETED');
    assert.strictEqual(dmSaved.deficit_demand_sent, 1);

    const rmSaved = await db.savePdsSopPoint({
        cycle_month: testCycle,
        role_level: 'rm',
        point_no: 9,
        status: 'ESCALATED',
        action_date: '2099-01-20',
        transporter_action_count: 2,
        remarks: 'Test RM action against 2 defaulting transporters'
    });
    assert.strictEqual(rmSaved.status, 'ESCALATED');
    assert.strictEqual(rmSaved.transporter_action_count, 2);

    const allRows = await db.getPdsSopProgress(testCycle, 'all');
    assert.strictEqual(allRows.length, 2, 'Should retrieve both DM and RM records for test cycle');

    // Clean up test cycle rows
    await db.run('DELETE FROM supervision_pds_sop WHERE cycle_month = ?', [testCycle]);
    console.log('✅ 2. Dual-role (DM & RM) supervision_pds_sop persistence verified and test rows cleaned');

    // 3. Verify UI & Server wiring
    const html = fs.readFileSync(path.join(__dirname, '../public/supervision.html'), 'utf8');
    assert(html.includes('id="superv-nav-pds-sop"'), 'Sidebar nav item for PDS SOP 20932 missing');
    assert(html.includes('id="view-pds-sop"'), 'View section #view-pds-sop missing');
    assert(html.includes('id="sopRoleSelector"'), 'Role selector (DM & RM) missing');
    assert(html.includes('20932/2026-27/494'), 'Circular reference 20932/2026-27/494 missing in HTML');

    const logic = fs.readFileSync(path.join(__dirname, '../public/supervision_logic.js'), 'utf8');
    const pointMatches = logic.match(/const PDS_SOP_20932_POINTS/g) || [];
    assert.strictEqual(pointMatches.length, 1, 'PDS_SOP_20932_POINTS must be defined exactly once');
    for (let i = 1; i <= 9; i++) {
        assert(logic.includes(`no: ${i},`), `SOP Point ${i} missing in PDS_SOP_20932_POINTS`);
    }
    assert(logic.includes('function loadPdsSopProgress()'), 'loadPdsSopProgress missing');
    assert(logic.includes('function savePdsSopPoint('), 'savePdsSopPoint missing');
    assert(logic.includes('function printPdsSopReport()'), 'printPdsSopReport missing');

    const serverCode = fs.readFileSync(path.join(__dirname, '../server.js'), 'utf8');
    assert(serverCode.includes("app.get('/api/supervision/pds-sop'"), 'GET /api/supervision/pds-sop route missing');
    assert(serverCode.includes("app.post('/api/supervision/pds-sop'"), 'POST /api/supervision/pds-sop route missing');

    console.log('✅ 3. UI (supervision.html, supervision_logic.js) and Server API wiring verified');
    await db.close();
    console.log('\n🎉 ALL PDS SOP 20932 TESTS PASSED!');
}

runTests().catch(err => {
    console.error('❌ Test failed:', err);
    process.exit(1);
});
