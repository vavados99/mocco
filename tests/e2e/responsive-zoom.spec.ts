import { test } from '@playwright/test';

const PAGES = ['/', '/contacts', '/catalog', '/faq', '/quote'];
const ZOOMS = [1.25, 1.5];

test('zoom 125/150 on 1440', async ({ browser }) => {
  test.setTimeout(8 * 60 * 1000);
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  for (const path of PAGES) {
    for (const z of ZOOMS) {
      await page.goto(`http://localhost:3010${path}`, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
      await page.evaluate((zoom) => { (document.body.style as any).zoom = String(zoom); }, z);
      await page.waitForTimeout(300);
      const r = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        iw: window.innerWidth,
      }));
      if (r.sw > r.iw) {
        console.log(`ZOOM_OVERFLOW path=${path} zoom=${z} sw=${r.sw} iw=${r.iw} overflow=${r.sw - r.iw}px`);
      } else {
        console.log(`ZOOM_OK path=${path} zoom=${z}`);
      }
    }
  }
  await ctx.close();
});
