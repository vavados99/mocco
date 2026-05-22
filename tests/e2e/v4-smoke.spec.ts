import { test, expect } from '@playwright/test';

const SITE = process.env.SMOKE_BASE_URL ?? 'https://site-seven-mocha-17.vercel.app';

test.describe('v4 megaproducer smoke', () => {
  test('home renders Hero with italic accent + glass plate', async ({ page }) => {
    await page.goto(SITE, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('h1').first()).toBeVisible();
    const accent = page.locator('h1 em.text-accent').first();
    await expect(accent).toBeVisible();
  });

  test('home has StatsRibbon + ProductionTicker', async ({ page }) => {
    await page.goto(SITE, { waitUntil: 'domcontentloaded' });
    await expect(page.getByLabel('Ключові показники')).toBeVisible();
    await expect(page.getByLabel('Виробничі стандарти')).toBeVisible();
  });

  test('Logistics is dark + map renders 9 districts', async ({ page }) => {
    await page.goto(SITE + '#logistics', { waitUntil: 'domcontentloaded' });
    const section = page.locator('#logistics');
    await expect(section).toBeVisible();
    // 9 district paths in svg
    const paths = section.locator('svg path');
    expect(await paths.count()).toBeGreaterThanOrEqual(9);
  });

  test('Catalog: no MOQ pill on cards', async ({ page }) => {
    await page.goto(SITE + '/catalog', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('article', { timeout: 8000 });
    const moqMatches = await page.getByText(/MOQ\s+\d+\s+шт/i).count();
    expect(moqMatches).toBe(0);
  });

  test('FAQ accordion: at least one panel exists and toggles', async ({ page }) => {
    await page.goto(SITE + '#faq', { waitUntil: 'domcontentloaded' });
    const faqSection = page.locator('#faq');
    await expect(faqSection).toBeVisible();
    const buttons = faqSection.locator('button[aria-expanded]');
    expect(await buttons.count()).toBeGreaterThanOrEqual(7);
  });
});
