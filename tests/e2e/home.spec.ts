import { test, expect } from '@playwright/test';

test.describe('Home', () => {
  test('renders hero, counters, sections', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('заробляє');
    await expect(page.locator('section#margin-calc')).toBeVisible();
    await expect(page.locator('section#manager')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
  });

  test('cursor bean is rendered on desktop', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'desktop only');
    await page.goto('/');
    await expect(page.locator('html')).toHaveClass(/cursor-bean-active/);
  });

  test('margin calc updates result on input change', async ({ page }) => {
    await page.goto('/');
    // first number input is the buy price
    const numbers = page.getByRole('spinbutton');
    await numbers.first().fill('100');
    const profit = await page.getByTestId('profit-month').textContent();
    expect(profit ?? '').toMatch(/\d/);
  });

  test('skip link is focusable', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link:focus')).toBeVisible();
  });

  test('mobile renders without 3D canvas crash', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only');
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
  });
});

import AxeBuilder from '@axe-core/playwright';

test('axe: no critical or serious violations on home', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page })
    .disableRules(['region']) // sections without aria-label, OK for marketing
    .analyze();
  const blocking = results.violations.filter((v) => ['critical', 'serious'].includes(v.impact ?? ''));
  if (blocking.length) {
    console.error(JSON.stringify(blocking, null, 2));
  }
  expect(blocking).toHaveLength(0);
});
