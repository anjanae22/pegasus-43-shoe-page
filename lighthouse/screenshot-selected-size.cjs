// Phone-width screenshot of the live page with one in-stock size selected.
// Viewport matches the Web Platform profile: 375 x 812 CSS px, 3x, mobile.
// Usage: node lighthouse/screenshot-selected-size.cjs [url] [out.png]
const puppeteer = require('puppeteer-core');
const url = process.argv[2] || 'https://pegasus-43-shoe-page.vercel.app';
const out = process.argv[3] || 'screenshots/live-phone-size-selected.png';
(async () => {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
  });
  const page = await browser.newPage();
  await page.setViewport({width: 375, height: 812, deviceScaleFactor: 3, isMobile: true, hasTouch: true});
  await page.goto(url, {waitUntil: 'networkidle0'});
  await page.evaluate(() => document.fonts.ready);
  const btn = await page.$('[data-testid="size-button"]:not([disabled])');
  await btn.scrollIntoView();
  await btn.tap();
  await page.waitForSelector('[data-testid="size-button"][aria-checked="true"]');
  const label = await page.$eval('p[aria-live="polite"]', (el) => el.textContent);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({path: out, fullPage: true});
  console.log(`Saved ${out} — ${label}`);
  await browser.close();
})();
