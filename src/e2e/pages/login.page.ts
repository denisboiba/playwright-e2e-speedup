import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly pwdinput: Locator;
  readonly loginLogo: Locator;

  constructor(page: Page) {
    super(page)
    this.usernameInput = page.locator('#idToken1');
    this.loginButton = page.locator('#loginButton_0');
    this.pwdinput = page.locator('#idToken2');
    this.errorMessage = page.locator('.error-toast');
    this.loginLogo = page.locator('img[alt=\'Company logo\']')
  }

  async navigate() {
    await expect(async () => {
      await this.page.goto('/');
      await expect(this.loginLogo).toBeVisible({ timeout: 20000 });
    }).toPass({ timeout: 90000, intervals: [2000, 5000, 10000] });
  }

  async openAppOrLoginForm(loggedInMarker: Locator) {
    await expect(async () => {
      await this.page.goto('/');
      await expect(this.usernameInput.or(loggedInMarker).first()).toBeVisible({ timeout: 20000 });
    }).toPass({ timeout: 90000, intervals: [2000, 5000, 10000] });
  }

  async isLoginFormVisible() {
    return await this.usernameInput.isVisible();
  }

  async dropStoredSession() {
    await this.page.context().clearCookies();
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.pwdinput.fill(password)
    await this.loginButton.click();
  }
}
