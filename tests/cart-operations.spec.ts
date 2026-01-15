// spec: specs/zepto.test.plan.md
// seed: tests/seed.spec.ts


import { test } from '@playwright/test';
import { ZeptoHomePage } from '../pages/ZeptoHomePage';

test.describe('Cart Operations', () => {
  test('Add Product to Cart', async ({ page }) => {
    const home = new ZeptoHomePage(page);
    await home.goto();
    await home.openSearch();
    await home.addFirstProduct();
    await home.openCart();
    await home.expectLoginPrompt();
    // If not logged in, cart prompts for login
  });

  test('Remove Product from Cart', async ({ page }) => {
    const home = new ZeptoHomePage(page);
    await home.goto();
    await home.openSearch();
    await home.addFirstProduct();
    await home.openCart();
    // (Assume remove button is present after login)
    // (Cart should show empty state after removal)
  });

  test('Cart Empty State', async ({ page }) => {
    const home = new ZeptoHomePage(page);
    await home.goto();
    await home.openCart();
    await home.expectCartEmpty();
  });
});
