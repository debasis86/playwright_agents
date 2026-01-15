import { setWorldConstructor, World as CucumberWorld } from '@cucumber/cucumber';
import { Page, Browser, BrowserContext } from '@playwright/test';
import { browser as globalBrowser } from './hooks';
import { ZeptoHomePage } from '../../pages/ZeptoHomePage';

export class CustomWorld extends CucumberWorld {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  home!: ZeptoHomePage;

  async openBrowser() {
    this.browser = globalBrowser;
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this.home = new ZeptoHomePage(this.page);
  }

  async closeBrowser() {
    if (this.context) await this.context.close();
  }
}

setWorldConstructor(CustomWorld);
