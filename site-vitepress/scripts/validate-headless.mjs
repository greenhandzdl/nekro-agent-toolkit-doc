import { chromium } from 'playwright';

async function run() {
  const url = process.env.VP_URL || 'http://localhost:5190/';
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  try {
    const resp = await page.goto(url, { waitUntil: 'networkidle' });
    console.log('status', resp && resp.status());

    const vpSite = await page.evaluate(() => {
      return {
        vpSiteData: window.__VP_SITE_DATA__ || null,
        vpHashMap: window.__VP_HASH_MAP__ || null,
        appHtml: document.querySelector('#app')?.innerHTML.slice(0,200) || null
      };
    });
    console.log(JSON.stringify(vpSite, null, 2));
    await browser.close();
    return 0;
  } catch (e) {
    console.error('error', e && e.message);
    await browser.close();
    return 2;
  }
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1].endsWith('validate-headless.mjs')) {
  run().then(code => process.exit(code));
}
