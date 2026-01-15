import { setDefaultTimeout, Given, When, Then, After } from '@cucumber/cucumber';
import timeout from '../support/timeout';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
setDefaultTimeout(timeout);


Given('I am on the Zepto homepage', async function (this: CustomWorld) {
  if (!this.page) await this.openBrowser();
  await this.home.goto();
});


When('I search for a product and add it to the cart', async function (this: CustomWorld) {
  await this.home.openSearch();
  await this.home.addFirstProduct();
});


When('I open the cart', async function (this: CustomWorld) {
  await this.home.openCart();
});


Then('I should see a login prompt', async function (this: CustomWorld) {
  await this.home.expectLoginPrompt();
});


Then('I should see the cart empty message', async function (this: CustomWorld) {
  await this.home.expectCartEmpty();
});


After(async function (this: CustomWorld) {
  await this.closeBrowser();
});
