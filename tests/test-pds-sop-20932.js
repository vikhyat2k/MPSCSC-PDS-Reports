const assert = require('assert');
const fs = require('fs');
const path = require('path');
const DatabaseManager = require('../server/database/db');

async function runTests() {
    console.log('🧪 Starting PDS SOP (20932 / 07.12.2026) DM → RM Workflow Verification...\n');

    const db = new DatabaseManager();
    await db.init();

    // 1. Verify Official HQ Order SOP-20932-2026-12-07 seeding
    await db.seedSop20932OrderIfNeeded();
    const orderTask = await db.getSupervisionTaskById('SOP-20932-2026-12-07');
    assert(orderTask, 'SOP-20932-2026-12-07 must be seeded in supervision_tasks');
    assert(orderTask.letter_ref_no.includes('20932'), 'Order letter_ref_no must reference 20932');
    assert.strictEqual(orderTask.letter_date, '2026-12-07', 'Order date must be 2026-12-07');
    console.log('✅ 1. Official Order SOP-20932-2026-12-07 verified in supervision_tasks');

    // 2. Verify Seeded Betul 10 Issue Centers + 7-table sop20932 persistence & RM approval sync
    const testCycle = 'TEST-CYCLE-20932';
    const sopTables = [
        'sop20932_state',
        'sop20932_stock_centers',
        'sop20932_movement_orders',
        'sop20932_intra_transfers',
        'sop20932_approvals',
        'sop20932_extensions',
        'sop20932_transporter_actions'
    ];
    for (const tbl of sopTables) {
        await db.run(`DELETE FROM ${tbl} WHERE cycle = ?`, [testCycle]);
    }
    const seedState = await db.getSop20932State(testCycle);
    assert(seedState && seedState.cycle === testCycle, 'getSop20932State must return initialized test cycle');

    const betulCenters = (seedState.stockCenters || []).filter(c => c.district === 'बैतूल');
    assert.strictEqual(betulCenters.length, 10, `Betul must have 10 issue centers in seed data, got ${betulCenters.length}`);
    assert.strictEqual(seedState.stockCenters.length, 10, 'Seed must show only Betul issue centers (no Narmadapuram or Harda)');
    assert((seedState.approvals || []).length > 0, 'Seed data must include approvals');
    assert((seedState.movementOrders || []).length > 0, 'Seed data must include movementOrders');
    assert((seedState.intraDistrictTransfers || []).length > 0, 'Seed data must include intraDistrictTransfers');
    assert((seedState.extensionRequests || []).length > 0, 'Seed data must include extensionRequests');
    assert((seedState.transporterActions || []).length > 0, 'Seed data must include transporterActions');

    // Modify and save state across all 7 tables
    const customApprovalId = 'test-apr-20932-1';
    const customOrderId = 'test-mo-20932-1';
    seedState.selectedDistrict = 'बैतूल';
    seedState.movementOrders.push({
        id: customOrderId,
        orderNo: 'HO/TEST/20932',
        orderDate: '2026-12-08',
        fromDistrict: 'बैतूल',
        toDistrict: 'हरदा',
        centerName: 'प्रदायकेन्द्र बैतूल',
        commodity: 'गेहूं',
        qty: 250,
        window: '06-10',
        deadline: '2026-12-20',
        csmsOut: 250,
        csmsIn: 200,
        csmsEntryDate: '2026-12-09',
        committeeDone: true,
        committeeMembers: 'सदस्य 1, सदस्य 2',
        committeeDate: '2026-12-08',
        faqCertified: true,
        status: 'pending_rm_csms',
        rmVerified: false,
        rmRemark: '',
        qualityDetails: {
            partA: { warehouseName: 'WLC बैतूल', cropYear: 'RMS 2025-26', dsoName: 'DSO Test', dmName: 'DM Test', mpwlcManagerName: 'BM Test', rmRepName: 'RM Rep Test', allFourSigned: true },
            partB: { transportMode: 'LRT', qualityOutcome: 'BRL', millerName: 'Test Rice Mill', lotNo: 'LOT-42', upgradationBillAmount: 18500, retestPassed: true }
        }
    });
    seedState.approvals.push({
        id: customApprovalId,
        point: 5,
        pointTitle: 'बिंदु 5: CSMS प्रेषण/प्राप्ति सत्यापन',
        district: 'बैतूल',
        refNo: 'HO/TEST/20932',
        submittedBy: 'जिला प्रबंधक, बैतूल',
        submittedAt: '09/12/2026',
        summary: 'Test CSMS verification for 250 MT',
        status: 'pending',
        rmOrderNo: '',
        rmRemark: '',
        actionDate: '',
        refType: 'order_csms',
        refId: customOrderId
    });

    const savedState = await db.saveSop20932State(seedState);
    const savedMo = savedState.movementOrders.find(o => o.id === customOrderId);
    assert(savedMo, 'Saved movementOrder must persist');
    assert(savedMo.qualityDetails && savedMo.qualityDetails.partA.warehouseName === 'WLC बैतूल', 'Circular 423 partA must persist in quality_details_json');
    assert(savedMo.qualityDetails && savedMo.qualityDetails.partB.qualityOutcome === 'BRL' && savedMo.qualityDetails.partB.upgradationBillAmount === 18500, 'Circular 423 partB must persist in quality_details_json');
    assert(savedState.approvals.some(a => a.id === customApprovalId), 'Saved approval must persist');

    // Test RM Approval decision sync back to entity
    const decidedState = await db.decideSop20932Approval(
        testCycle,
        customApprovalId,
        'approve',
        'Test RM verified CSMS entry',
        'RM/NRMP/TEST/01'
    );
    const updatedApproval = decidedState.approvals.find(a => a.id === customApprovalId);
    const updatedOrder = decidedState.movementOrders.find(o => o.id === customOrderId);
    assert.strictEqual(updatedApproval.status, 'RM स्वीकृत', 'Approval status must be updated to RM स्वीकृत');
    assert.strictEqual(updatedApproval.rmOrderNo, 'RM/NRMP/TEST/01', 'RM order no must persist');
    assert.strictEqual(updatedOrder.rmCsmsApproved, true, 'Underlying movementOrder rmCsmsApproved must sync to true');

    // Clean up all 7 tables for testCycle
    for (const tbl of sopTables) {
        await db.run(`DELETE FROM ${tbl} WHERE cycle = ?`, [testCycle]);
    }
    console.log('✅ 2. All 7 sop20932_* tables, 10 Betul centers, save & RM approval sync verified and cleaned');

    // 3. Verify Server API routes
    const serverCode = fs.readFileSync(path.join(__dirname, '../server.js'), 'utf8');
    assert(serverCode.includes("app.get('/api/supervision/sop20932/state'"), 'GET /api/supervision/sop20932/state missing');
    assert(serverCode.includes("app.post('/api/supervision/sop20932/state'"), 'POST /api/supervision/sop20932/state missing');
    assert(serverCode.includes("app.post('/api/supervision/sop20932/approvals/:id/decide'"), 'POST /api/supervision/sop20932/approvals/:id/decide missing');
    assert(serverCode.includes("app.post('/api/supervision/sop20932/reset'"), 'POST /api/supervision/sop20932/reset missing');
    assert(serverCode.includes("app.post('/api/supervision/sop20932/upload'"), 'POST /api/supervision/sop20932/upload missing');
    assert(serverCode.includes("app.get('/api/supervision/sop20932/attachments/:filename'"), 'GET /api/supervision/sop20932/attachments/:filename missing');
    console.log('✅ 3. Server API routes for /api/supervision/sop20932/* verified');

    // 4. Verify UI, CSS, Print Studio, and clean JS wiring
    const html = fs.readFileSync(path.join(__dirname, '../public/supervision.html'), 'utf8');
    assert(html.includes('id="superv-nav-pds-sop"'), 'Sidebar nav item for PDS SOP 20932 missing');
    assert(html.includes('id="view-pds-sop"'), 'View section #view-pds-sop missing');
    assert(html.includes('id="sop20932Root"'), '#sop20932Root container missing');
    assert(html.includes('id="official-print-root"'), '#official-print-root missing');
    assert(html.includes('sop20932.js'), 'sop20932.js script tag missing');

    const css = fs.readFileSync(path.join(__dirname, '../public/supervision.css'), 'utf8');
    assert(css.includes('@page sop20932Portrait'), '@page sop20932Portrait missing in supervision.css');
    assert(css.includes('body.printing-sop20932 #official-print-root'), 'body.printing-sop20932 print rule missing');

    const sopJs = fs.readFileSync(path.join(__dirname, '../public/sop20932.js'), 'utf8');
    const requiredTabs = [
        'approval_inbox',
        'overview',
        'stock_demand',
        'movement_fifo',
        'csms_quality',
        'review_action',
        'print_center'
    ];
    for (const tab of requiredTabs) {
        assert(sopJs.includes(`'${tab}'`), `Tab '${tab}' missing in sop20932.js`);
    }
    const requiredReports = [
        'full_sop',
        'stock_demand',
        'fifo_proposal',
        'csms_quality',
        'monthly_review',
        'extension_transporter'
    ];
    for (const rpt of requiredReports) {
        assert(sopJs.includes(`'${rpt}'`), `Printable report '${rpt}' missing in sop20932.js`);
    }
    assert(sopJs.includes('मध्यप्रदेश स्टेट सिविल सप्लाईज कॉर्पोरेशन लि.'), 'Official letterhead missing in sop20932.js');
    assert(
        sopJs.includes('महाप्रबंधक (वितरण), म.प्र. स्टेट सिविल सप्लाईज कॉर्पोरेशन लि., मुख्यालय भोपाल।'),
        'Exact HO recipient/copy line missing in sop20932.js'
    );
    assert(sopJs.includes('formatDateDDMMYYYY'), 'DD/MM/YYYY date formatter missing in sop20932.js');
    assert(sopJs.includes('open-quality-423') && sopJs.includes('sop-form-quality-423'), 'Circular 423 modal & form missing in sop20932.js');
    assert(sopJs.includes('uploadSopAttachment'), 'Attachment upload helper missing in sop20932.js');
    assert(!sopJs.includes('<option value="नर्मदापुरम"'), 'Narmadapuram district option must be removed from dropdown');
    assert(!sopJs.includes('<option value="हरदा"'), 'Harda district option must be removed from dropdown');

    const logic = fs.readFileSync(path.join(__dirname, '../public/supervision_logic.js'), 'utf8');
    assert(logic.includes('window.Sop20932Module'), 'supervision_logic.js must delegate to window.Sop20932Module');
    assert(!logic.includes('const PDS_SOP_20932_POINTS'), 'Obsolete PDS_SOP_20932_POINTS must be removed from supervision_logic.js');

    console.log('✅ 4. UI (supervision.html, supervision.css, sop20932.js, supervision_logic.js) verified');
    await db.close();
    console.log('\n🎉 ALL PDS SOP 20932 WORKFLOW TESTS PASSED!');
}

runTests().catch(err => {
    console.error('❌ Test failed:', err);
    process.exit(1);
});
