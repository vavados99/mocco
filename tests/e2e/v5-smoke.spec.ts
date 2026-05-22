import { test, expect } from '@playwright/test';

const URL = process.env.LIVE_URL ?? 'http://localhost:3010';

test.describe('v5 smoke', () => {
  test('hero collage + MOCCO wordmark + glass float-card', async ({ page }) => {
    await page.goto(URL);
    await expect(page.locator('[data-mocco-wordmark]').first()).toBeAttached();
    const collage = page.locator('[data-hero-collage]').first();
    await expect(collage).toBeVisible();
    await expect(page.locator('[data-glass-float]').first()).toBeVisible();
  });

  test('manifesto + manager Олена', async ({ page }) => {
    await page.goto(URL);
    await page.locator('#manager').scrollIntoViewIfNeeded();
    await expect(page.locator('#manager')).toContainText(/Олена/);
  });

  test('Compare and Honest removed from page', async ({ page }) => {
    await page.goto(URL);
    const html = await page.content();
    expect(html).not.toMatch(/CompareTable|Mocco Honest|Самопіч|Інший постачальник/);
  });

  test('nav compression on scroll', async ({ page }) => {
    await page.goto(URL);
    const header = page.locator('header').first();
    await page.evaluate(() => window.scrollTo({ top: 200 }));
    await page.waitForTimeout(500);
    await expect(header).toHaveAttribute('data-scrolled', 'true');
  });

  test('footer wordmark visible', async ({ page }) => {
    await page.goto(URL);
    await page.locator('footer').scrollIntoViewIfNeeded();
    await expect(page.locator('[data-footer-wordmark]').first()).toBeAttached();
  });
});
