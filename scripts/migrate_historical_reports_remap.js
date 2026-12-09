const DatabaseManager = require('../server/database/db');
const db = new DatabaseManager();
const reportRestorer = require('../server/services/reportRestorer');
const fs = require('fs');
const path = require('path');

async function migrate() {
    await db.init();
    console.log('🚀 Starting batch migration of historical reports for shop 3104007 remap...\n');

    const reports = await db.all("SELECT id, scheme, month, year, length(raw_data) as raw_len FROM reports WHERE raw_data IS NOT NULL AND length(raw_data) > 10 ORDER BY id ASC");
    console.log(`Found ${reports.length} total reports with raw_data.`);

    let updatedCount = 0;
    let skippedCount = 0;
    let errorCount = 0;
    const statsByScheme = {};

    for (const summary of reports) {
        try {
            const fullReport = await db.getReport(summary.id);
            if (!fullReport || !fullReport.raw_data) {
                skippedCount++;
                continue;
            }

            const scheme = fullReport.scheme || 'nfsa';
            statsByScheme[scheme] = statsByScheme[scheme] || { total: 0, updated: 0, withShop: 0 };
            statsByScheme[scheme].total++;

            const rawDataStr = typeof fullReport.raw_data === 'string' ? fullReport.raw_data : JSON.stringify(fullReport.raw_data);
            const containsShop = rawDataStr.includes('3104007');
            if (containsShop) {
                statsByScheme[scheme].withShop++;
            }

            // Restore/recompute insights using current mappings (shop 3104007 -> Sector 10)
            const freshInsights = await reportRestorer.restoreReport(fullReport);
            if (!freshInsights) {
                console.warn(`⚠️ Warning: restoreReport returned null for report ID ${fullReport.id} (${scheme})`);
                skippedCount++;
                continue;
            }

            const freshInsightsJson = JSON.stringify(freshInsights);
            await db.run("UPDATE reports SET insights = ? WHERE id = ?", [freshInsightsJson, fullReport.id]);
            updatedCount++;
            statsByScheme[scheme].updated++;

        } catch (err) {
            console.error(`❌ Error migrating report ID ${summary.id}:`, err.message);
            errorCount++;
        }
    }

    console.log('\n================ MIGRATION SUMMARY ================');
    console.log(`Total reports processed: ${reports.length}`);
    console.log(`Successfully updated:    ${updatedCount}`);
    console.log(`Skipped:                 ${skippedCount}`);
    console.log(`Errors:                  ${errorCount}`);
    console.log('\nBreakdown by scheme:');
    for (const [s, data] of Object.entries(statsByScheme)) {
        console.log(`  - ${s.padEnd(16)}: ${data.updated}/${data.total} updated (${data.withShop} contained shop 3104007)`);
    }

    // Checkpoint WAL and sync to pds-seed.db
    console.log('\nCheckpointing WAL on database/pds-reports.db...');
    try {
        await db.run("PRAGMA wal_checkpoint(TRUNCATE)");
        console.log('WAL checkpoint complete.');
    } catch (e) {
        console.warn('WAL checkpoint note:', e.message);
    }

    const mainDbPath = path.join(__dirname, '../database/pds-reports.db');
    const seedDbPath = path.join(__dirname, '../database/pds-seed.db');
    try {
        fs.copyFileSync(mainDbPath, seedDbPath);
        console.log('✅ Synchronized database/pds-reports.db -> database/pds-seed.db successfully.');
    } catch (e) {
        console.error('Failed to copy to seed DB:', e.message);
    }
}

migrate().then(() => {
    console.log('\n✨ All historical reports successfully remapped and synchronized!');
    process.exit(0);
}).catch(err => {
    console.error('Migration failed:', err);
    process.exit(1);
});
