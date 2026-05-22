import { test, expect } from '@playwright/test';

test('logistics page shows cold chain + 3 delivery days', async ({ page }) => {
  await page.goto('/logistics');
  await expect(page.locator('h1')).toContainText('Від цеху до вашої вітрини');
  await expect(page.getByText('Понеділок')).toBeVisible();
  await expect(page.getByText('Середа')).toBeVisible();
  await expect(page.getByText(/Пʼятниця/)).toBeVisible();
});

test('contacts page shows phone, email, address', async ({ page }) => {
  await page.goto('/contacts');
  await expect(page.locator('h1')).toContainText('Напишіть нам');
  await expect(page.getByText('+38 050 502 37 95').first()).toBeVisible();
  await expect(page.getByText('bakery24.ua@gmail.com').first()).toBeVisible();
  await expect(page.getByText(/Ярмарковий/).first()).toBeVisible();
});
