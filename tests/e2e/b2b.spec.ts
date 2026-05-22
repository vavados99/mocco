import { test, expect } from '@playwright/test';

test.describe('B2B Portal', () => {
  test('protected /b2b/dashboard redirects to /b2b/login when no session', async ({ page, context }) => {
    await context.clearCookies();
    await page.goto('/b2b/dashboard');
    await expect(page).toHaveURL(/\/b2b\/login/);
  });

  test('login page renders form', async ({ page }) => {
    await page.goto('/b2b/login');
    await expect(page.locator('h1')).toContainText('Вхід');
    await expect(page.getByLabel(/E-mail/)).toBeVisible();
  });

  test('successful login redirects to dashboard', async ({ page }) => {
    await page.goto('/b2b/login');
    // Wait for client-side hydration before submitting (dev-mode race).
    await page.waitForLoadState('networkidle');
    await page.getByLabel(/E-mail/).fill('test@example.com');
    await page.getByLabel(/Імʼя/).first().fill('Тест');
    await Promise.all([
      page.waitForResponse((r) => r.url().includes('/api/auth/login') && r.ok()),
      page.getByRole('button', { name: /Увійти/ }).click(),
    ]);
    await page.waitForURL(/\/b2b\/dashboard/, { timeout: 10_000 });
    await expect(page.locator('h1')).toContainText(/Привіт/);
  });
});
