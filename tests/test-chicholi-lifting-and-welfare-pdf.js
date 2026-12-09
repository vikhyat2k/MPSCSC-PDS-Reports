const assert = require('assert');
const path = require('path');
const fs = require('fs');

const DatabaseManager = require('../server/database/db');
const DataProcessor = require('../server/services/dataProcessor');
const AdvancedAnalyticsCompute = require('../server/services/advancedAnalytics/advancedAnalyticsCompute');
const WelfareDataProcessor = require('../server/services/welfareDataProcessor');
const WelfarePDFGenerator = require('../server/services/welfarePdfGenerator');

async function runTestSuite() {
    console.log('🧪 Starting Test Suite: Chicholi Lifting & Welfare PDF Generation\n');

    const db = new DatabaseManager();
    await db.init();

    // =========================================================================
    // Part 1: Verify Chicholi Block Lifting on Reports #657 and #658
    // =========================================================================
    console.log('--- Part 1: Testing Chicholi Lifting & Shop 3104017 Reconciliation ---');
    const dp = new DataProcessor();
    const advCompute = new AdvancedAnalyticsCompute();

    for (const reportId of [657, 658]) {
        console.log(`\nVerifying Report #${reportId}...`);
        const rep = await db.getReport(reportId);
        assert(rep, `Report #${reportId} must exist in database`);

        const rawData = JSON.parse(rep.raw_data || '[]');
        const processed = dp.processData(rawData);

        // Verify Sector 9 (चिचोली सेक्टर क्र 9)
        const sec9 = processed.sectors.find(s => String(s.serialNo) === '9');
        assert(sec9, `Sector 9 must exist in processed report #${reportId}`);
        console.log(`Sector 9 found: "${sec9.sectorName}" | Block: "${sec9.block}"`);

        const sec9Alloc = Number(sec9.allocation.toFixed(2));
        const sec9Disp = Number(sec9.dispatch.toFixed(2));
        const sec9LiftPct = Number(((sec9Disp / sec9Alloc) * 100).toFixed(1));

        console.log(`Sector 9 Allocation: ${sec9Alloc} Qt | Dispatch: ${sec9Disp} Qt | Lift %: ${sec9LiftPct}% | Remaining: ${sec9.remaining}`);
        assert.strictEqual(sec9Alloc, 2704.39, `Sector 9 allocation must be 2704.39 Qt, got ${sec9Alloc}`);
        assert.strictEqual(sec9Disp, 2704.39, `Sector 9 dispatch must be 2704.39 Qt, got ${sec9Disp}`);
        assert.strictEqual(sec9LiftPct, 100.0, `Sector 9 lifting percentage must be 100.0%, got ${sec9LiftPct}%`);
        assert.strictEqual(sec9.remaining, 0, `Sector 9 remaining must be 0, got ${sec9.remaining}`);

        // Verify Shop 3104017 (PATAKHEDA)
        const shop3104017 = sec9.shops.find(s => String(s.shopCode) === '3104017');
        assert(shop3104017, `Shop 3104017 must exist in Sector 9 of report #${reportId}`);
        const shopAlloc = Number(shop3104017.allocation.toFixed(2));
        const shopDisp = Number(shop3104017.dispatch.toFixed(2));
        const shopPct = Number(((shopDisp / shopAlloc) * 100).toFixed(1));

        console.log(`Shop 3104017 Alloc: ${shopAlloc} Qt | Disp: ${shopDisp} Qt | Lift %: ${shopPct}%`);
        assert.strictEqual(shopAlloc, 187.04, `Shop 3104017 allocation must be 187.04 Qt, got ${shopAlloc}`);
        assert.strictEqual(shopDisp, 187.04, `Shop 3104017 dispatch must be 187.04 Qt, got ${shopDisp}`);
        assert.strictEqual(shopPct, 100.0, `Shop 3104017 lifting must be 100.0%, got ${shopPct}%`);

        // Verify Shop 3104007 is NOT in Sector 9 (mapped to Sector 10)
        const shop3104007InSec9 = sec9.shops.find(s => String(s.shopCode) === '3104007');
        assert(!shop3104007InSec9, `Shop 3104007 must not be in Sector 9`);
        const sec10 = processed.sectors.find(s => String(s.serialNo) === '10');
        assert(sec10, 'Sector 10 must exist');
        const shop3104007InSec10 = sec10.shops.find(s => String(s.shopCode) === '3104007');
        assert(shop3104007InSec10, `Shop 3104007 must be correctly mapped to Sector 10`);

        // Verify Block Performance Summary in Advanced Analytics
        const advResult = advCompute.compute(rep);
        const chicholiBlock = advResult.blocks.find(b => b.block.includes('चिचोली'));
        assert(chicholiBlock, `Chicholi block must exist in block performance ranking of report #${reportId}`);

        const blockAlloc = Number(chicholiBlock.allocation.toFixed(1));
        const blockDisp = Number(chicholiBlock.dispatch.toFixed(1));
        const blockLiftPct = Number((chicholiBlock.liftPct * 100).toFixed(1));

        console.log(`Chicholi Block Alloc: ${blockAlloc} Qt | Disp: ${blockDisp} Qt | Lift %: ${blockLiftPct}% | Remaining: ${chicholiBlock.remaining}`);
        assert.strictEqual(blockAlloc, 2704.4, `Chicholi block allocation must round to 2704.4 Qt`);
        assert.strictEqual(blockDisp, 2704.4, `Chicholi block dispatch must round to 2704.4 Qt`);
        assert.strictEqual(blockLiftPct, 100.0, `Chicholi block lifting % must be 100.0%, never > 100%`);
        assert.strictEqual(chicholiBlock.remaining, 0, `Chicholi block remaining must be 0`);
    }
    console.log('✅ Part 1 Passed: Chicholi lifting verified at 100.0% (Dispatch == Allocation) on both reports');

    // =========================================================================
    // Part 2: Verify Welfare PDF Generation (October 2026 Report #632 and #649)
    // =========================================================================
    console.log('\n--- Part 2: Testing Welfare PDF Generation ---');
    const welfareProcessor = new WelfareDataProcessor();
    const welfarePdfGen = new WelfarePDFGenerator();

    for (const reportId of [632, 649]) {
        const report = await db.getReport(reportId);
        assert(report, `Welfare report #${reportId} must exist`);
        assert.strictEqual(report.scheme, 'welfare', `Report #${reportId} scheme must be welfare`);

        const rawData = JSON.parse(report.raw_data || '[]');
        const processed = welfareProcessor.processData(rawData);
        assert(processed.sectors && processed.sectors.length > 0, `Report #${reportId} must have sectors`);
        console.log(`Report #${reportId} (${processed.totals.totalAllotted} Qt, Month: ${report.month}/${report.year}) has ${processed.sectors.length} sectors`);

        const pdfFile = await welfarePdfGen.generateReport(processed, report.month, report.year);
        assert(pdfFile && pdfFile.filename, `PDF result must have filename for report #${reportId}`);
        assert(fs.existsSync(pdfFile.filepath), `PDF file must exist at ${pdfFile.filepath}`);
        const stat = fs.statSync(pdfFile.filepath);
        assert(stat.size > 20000, `PDF file size (${stat.size} bytes) must be > 20KB`);
        console.log(`✅ Welfare Report #${reportId} PDF generated: ${pdfFile.filename} (${stat.size} bytes)`);
    }

    // =========================================================================
    // Part 3: Verify Client URL sanitization and URL leading slash
    // =========================================================================
    console.log('\n--- Part 3: Testing Client generatePDF Leading Slash & Error Handling ---');
    const appJsContent = fs.readFileSync(path.join(__dirname, '../public/app.js'), 'utf8');
    assert(appJsContent.includes('fetch(`/api/generate-pdf/${encodeURIComponent(id)}`'), 'generatePDF must use leading slash /api/generate-pdf');
    assert(!appJsContent.includes('fetch(`api/generate-pdf/${encodeURIComponent(id)}`'), 'generatePDF must not use relative path api/generate-pdf');
    assert(appJsContent.includes('popupBlocked'), 'generatePDF must handle popup blocking gracefully');
    console.log('✅ Part 3 Passed: Client generatePDF uses secure /api/generate-pdf path and robust error/popup handling');

    console.log('\n🎉 ALL TESTS PASSED SUCCESSFULLY!');
}

runTestSuite().catch(err => {
    console.error('❌ Test failed with error:', err);
    process.exit(1);
});
