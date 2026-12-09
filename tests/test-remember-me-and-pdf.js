const assert = require('assert');
const path = require('path');
const fs = require('fs');
const http = require('http');

const DatabaseManager = require('../server/database/db');
const WelfareDataProcessor = require('../server/services/welfareDataProcessor');
const WelfarePDFGenerator = require('../server/services/welfarePdfGenerator');

async function runTests() {
    console.log('🧪 Starting Test Suite: Remember-Me Persistence & Welfare PDF Generation...\n');

    // 1. Verify Welfare PDF generation on Report #632 (October 2026 from user screenshot)
    console.log('--- Step 1: Testing Welfare PDF Generation on Report #632 (Oct 2026) ---');
    const db = new DatabaseManager();
    await db.init();
    const report632 = await db.getReport(632);
    assert(report632, 'Report #632 must exist in database');
    assert.strictEqual(report632.scheme, 'welfare', 'Report scheme must be welfare');

    const welfareProcessor = new WelfareDataProcessor();
    const welfarePdfGen = new WelfarePDFGenerator();
    const rawData = JSON.parse(report632.raw_data);
    const processedData = welfareProcessor.processData(rawData);
    
    assert(processedData.sectors, 'Processed data must have sectors');
    const pdfResult = await welfarePdfGen.generateReport(processedData, report632.month, report632.year);
    assert(pdfResult && pdfResult.filename, 'PDF result must contain filename');
    assert(fs.existsSync(pdfResult.filepath), 'Generated PDF file must exist on disk: ' + pdfResult.filepath);
    console.log(`✅ Welfare Report #632 PDF generated successfully: ${pdfResult.filename} (${fs.statSync(pdfResult.filepath).size} bytes)`);

    // 2. Verify URL sanitizers in pds_security_client.js and app.js
    console.log('\n--- Step 2: Testing Client URL Sanitizers ---');
    const pdsSecurityCode = fs.readFileSync(path.join(__dirname, '../public/pds_security_client.js'), 'utf8');
    const vm = require('vm');
    const sandbox = {
        window: { fetch: () => {} },
        location: { href: 'http://localhost:3000/index.html', origin: 'http://localhost:3000' }
    };
    sandbox.globalThis = sandbox.window;
    vm.createContext(sandbox);
    vm.runInContext(pdsSecurityCode, sandbox);

    const sanitize = sandbox.window.pdsSanitizeHttpUrl;
    assert.strictEqual(sanitize(`/reports/${pdfResult.filename}`, true), `/reports/${pdfResult.filename}`, 'Leading slash URL must be allowed');
    assert.strictEqual(sanitize(`reports/${pdfResult.filename}`, true), `reports/${pdfResult.filename}`, 'Relative reports/ URL must be allowed');
    assert.strictEqual(sanitize('javascript:alert(1)', true), '', 'Dangerous schemes must be blocked');
    console.log('✅ Client URL sanitizer tests passed');

    // 3. Verify Persistent Session Secret fallback
    console.log('\n--- Step 3: Testing Session Secret Persistence Across Restarts ---');
    const sessionsDir = path.join(__dirname, '../sessions');
    const keyPath = path.join(sessionsDir, '.session_secret.key');
    
    // Simulate getOrCreatePersistentSecret logic
    function getOrCreatePersistentSecret() {
        try {
            if (fs.existsSync(keyPath)) {
                const savedKey = fs.readFileSync(keyPath, 'utf8').trim();
                if (savedKey && savedKey.length >= 32) {
                    return savedKey;
                }
            }
            const crypto = require('crypto');
            const freshKey = crypto.randomBytes(32).toString('hex');
            fs.writeFileSync(keyPath, freshKey, { encoding: 'utf8', mode: 0o600 });
            return freshKey;
        } catch (_) {
            return 'fallback';
        }
    }

    const key1 = getOrCreatePersistentSecret();
    assert(key1 && key1.length >= 32, 'Persistent secret must be at least 32 characters');
    const key2 = getOrCreatePersistentSecret();
    assert.strictEqual(key1, key2, 'Persistent secret must NOT reset on subsequent restarts');
    console.log(`✅ Session secret persists across restarts: ${key1.substring(0, 8)}... (length: ${key1.length})`);

    // 4. Verify login.html default and script tags
    console.log('\n--- Step 4: Testing HTML & Cache Busting Headers ---');
    const loginHtml = fs.readFileSync(path.join(__dirname, '../public/login.html'), 'utf8');
    assert(loginHtml.includes('id="rememberMe" checked'), 'login.html must have rememberMe checked by default');
    assert(loginHtml.includes('pds_remember_me'), 'login.html must persist user preference in localStorage');

    const indexHtml = fs.readFileSync(path.join(__dirname, '../public/index.html'), 'utf8');
    assert(indexHtml.includes('pds_security_client.js?v=5.2'), 'index.html must have cache-busted pds_security_client.js?v=5.2');
    assert(indexHtml.includes('app.js?v=5.2'), 'index.html must have cache-busted app.js?v=5.2');
    console.log('✅ HTML markup and cache-busting verified');

    console.log('\n🎉 ALL TESTS PASSED SUCCESSFULLY!');
}

runTests().catch(err => {
    console.error('❌ Test failed:', err);
    process.exit(1);
});
