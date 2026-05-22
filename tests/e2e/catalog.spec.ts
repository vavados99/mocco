import { test, expect } from '@playwright/test';

test.describe('Catalog', () => {
  test('catalog page lists products and filters by category', async ({ page }) => {
    await page.goto('/catalog');
    await expect(page.locator('h1')).toContainText('17 позицій');
    const cards = page.locator('article');
    await expect(cards.first()).toBeVisible();
    const trifleLink = page.getByLabel('Категорії').getByRole('link', { name: 'Трайфли', exact: true });
    await trifleLink.click();
    await expect(page).toHaveURL(/cat=trifle/);
  });

  test('product page shows price, MOQ, shelf life', async ({ page }) => {
    await page.goto('/catalog/chzkeik-mokko-traifl');
    await expect(page.locator('h1')).toContainText('Чізкейк Мокко');
    await expect(page.getByText('MOQ', { exact: true })).toBeVisible();
    await expect(page.getByText(/діб/).first()).toBeVisible();
    await expect(page.getByRole('button', { name: /Додати до кошика/ })).toBeVisible();
  });

  test('add to cart shows sticky bar', async ({ page }) => {
    await page.goto('/catalog/chzkeik-mokko-traifl');
    const addBtn = page.getByRole('button', { name: /Додати до кошика/ });
    await addBtn.click();
    await expect(page.getByText(/У кошику/)).toBeVisible();
  });
});
