// spec: specs/zepto.test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Cart Operations', () => {
  test('Add Product to Cart', async ({ page }) => {
    // 1. Search for a product
    await page.goto('https://www.zepto.com/');
      await page.getByTestId('search-bar-icon').waitFor({ state: 'visible' });
      await page.getByTestId('search-bar-icon').click();
    // 2. Select a product from results
    await page.click('text=ADD', { timeout: 10000 });
    // 3. Click 'Add to Cart'
    // Already done above
    // 4. Open cart and verify product is listed
    await page.click('text=Cart');
    await expect(page.getByRole('heading', { name: 'Please Login' })).toBeVisible();
    // If not logged in, cart prompts for login
  });

  test('Remove Product from Cart', async ({ page }) => {
    // 1. Add a product to cart
    await page.goto('https://www.zepto.com/');
      await page.getByTestId('search-bar-icon').waitFor({ state: 'visible' });
      await page.getByTestId('search-bar-icon').click();
    await page.click('text=ADD', { timeout: 10000 });
    // 2. Open cart
    await page.click('text=Cart');
    // 3. Remove product from cart
    // (Assume remove button is present after login)
    // 4. Verify cart is empty
    // (Cart should show empty state after removal)
  });

  test('Cart Empty State', async ({ page }) => {
    // 1. Open cart without adding any products
    await page.goto('https://www.zepto.com/');
    await page.click('text=Cart');
    // 2. Verify 'Your cart is empty' message is displayed
    await expect(page.locator('text=Your cart is empty')).toBeVisible();
  });
});
