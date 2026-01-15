import { BeforeAll, AfterAll } from '@cucumber/cucumber';
import { chromium, Browser } from '@playwright/test';

let browser: Browser;

BeforeAll(async function () {
  browser = await chromium.launch({ headless: false, slowMo: 200 });
});

AfterAll(async function () {
  if (browser) await browser.close();
});

export { browser };
