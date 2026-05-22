import { test, expect } from '@playwright/test';

test.describe('Quote', () => {
  test('empty cart shows fallback with link to catalog', async ({ page, context }) => {
    await context.addInitScript(() => localStorage.clear());
    await context.clearCookies();
    await page.goto('/quote');
    await expect(page.locator('h1')).toContainText('Заявка');
    await expect(page.getByText(/Кошик порожній/)).toBeVisible();
    await expect(page.getByRole('link', { name: /До каталогу/ })).toBeVisible();
  });

  test('success page renders with order ref from query string', async ({ page }) => {
    await page.goto('/quote/success?ref=MOC-TEST123');
    await expect(page.locator('h1')).toContainText('Заявку прийнято');
    await expect(page.getByText('MOC-TEST123')).toBeVisible();
    await expect(page.getByRole('link', { name: /Повернутись до каталогу/ })).toBeVisible();
  });

  test('quote API returns ref for valid POST', async ({ request }) => {
    const res = await request.post('/api/quote', {
      data: {
        lines: [{ sku: 'chzkeik-mokko-traifl', variant: 'chzkeik-mokko-traifl-portion', qty: 12, price_uah: 75 }],
        total: 900,
        method: 'pickup',
        address: 'Самовивіз: пров. Ярмарковий (Спартаківський), 3',
        date: '2026-05-11',
        name: 'Test Manager',
        phone: '+380501234567',
      },
    });
    expect(res.ok()).toBeTruthy();
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.ref).toMatch(/^MOC-/);
  });
});
