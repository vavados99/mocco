import { test, expect } from '@playwright/test';

test.describe('Sticky Mobile CTA', () => {
  test('hidden on desktop', async ({ page, isMobile }) => {
    test.skip(isMobile, 'desktop only');
    await page.goto('/');
    const bar = page.locator('[data-testid="sticky-mobile-cta"]');
    // md:hidden makes the element hidden via display:none on desktop viewports
    await expect(bar).not.toBeInViewport({ ratio: 0.5 });
  });

  test('appears on mobile after 600px scroll', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only');
    await page.goto('/');
    const bar = page.locator('[data-testid="sticky-mobile-cta"]');
    await expect(bar).toHaveAttribute('data-visible', 'false');
    await page.evaluate(() => window.scrollTo({ top: 800, behavior: 'instant' as ScrollBehavior }));
    await expect(bar).toHaveAttribute('data-visible', 'true');
    await expect(page.getByRole('button', { name: /Замовити сет/ })).toBeVisible();
  });
});
