const assert = require('assert');
require('dotenv').config();
const SCMScraper = require('../server/automation/scraper_v2');

async function testResilientNavigation() {
    console.log('🧪 Starting Test: SCM Resilient Navigation & Portal Connectivity...\n');

    const scraper = new SCMScraper();
    assert.strictEqual(scraper.VERSION, '1.0.9', 'SCMScraper version must be 1.0.9');
    console.log(`✅ SCMScraper Version: ${scraper.VERSION}`);
    console.log(`✅ Target URL: ${scraper.baseURL}`);

    console.log('🚀 Initializing scraper in headless mode...');
    await scraper.init(true);

    try {
        console.log('--- Testing navigateResiliently to SCM portal ---');
        const startTime = Date.now();
        const response = await scraper.navigateResiliently(scraper.baseURL, {
            waitUntil: 'domcontentloaded',
            timeout: 45000
        }, 4);

        const elapsed = Date.now() - startTime;
        console.log(`✅ Navigation completed in ${elapsed}ms with HTTP Status: ${response ? response.status() : 'OK'}`);

        const currentUrl = scraper.page.url();
        console.log(`✅ Current page URL: ${currentUrl}`);
        assert(currentUrl.includes('scm.mp.gov.in'), 'Page URL must be on scm.mp.gov.in');

        const pageTitle = await scraper.page.title();
        console.log(`✅ Page Title: "${pageTitle}"`);

        const hasInputs = await scraper.page.evaluate(() => {
            const inputs = document.querySelectorAll('input');
            return inputs.length > 0;
        });
        assert(hasInputs, 'Login page must have input fields');
        console.log('✅ Form fields successfully loaded in DOM');

    } finally {
        await scraper.close();
        console.log('🔚 Browser closed.');
    }

    console.log('\n🎉 ALL SCM RESILIENT NAVIGATION TESTS PASSED!');
}

testResilientNavigation().catch(err => {
    console.error('❌ Test failed:', err);
    process.exit(1);
});
