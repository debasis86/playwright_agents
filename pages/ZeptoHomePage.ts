import { Page, Locator, expect } from '@playwright/test';

export class ZeptoHomePage {
  readonly page: Page;
  readonly searchBarIcon: Locator;
  readonly addButton: Locator;
  readonly cartButton: Locator;
  readonly cartEmptyMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBarIcon = page.getByTestId('search-bar-icon');
    this.addButton = page.locator('text=ADD');
    this.cartButton = page.getByTestId('cart-btn');
    this.cartEmptyMessage = page.locator('text=Your cart is empty');
  }

  async goto() {
    await this.page.goto('https://www.zepto.com/');
  }

  async openSearch() {
    await this.searchBarIcon.waitFor({ state: 'visible' });
    await this.searchBarIcon.click();
  }

  async addFirstProduct() {
    await this.addButton.first().click({ timeout: 10000 });
  }

  async openCart() {
    await this.cartButton.click();
  }

  async expectLoginPrompt() {
    await expect(this.page.getByRole('heading', { name: 'Please Login' })).toBeVisible();
  }

  async expectCartEmpty() {
    await expect(this.cartEmptyMessage).toBeVisible();
  }
}
