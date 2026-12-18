import fs from 'fs';
import path from 'path';
import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { PastDispatchesPage } from '../pages/pastDispatches.page';
import { AUTH_STATE_FILE, STORED_SESSION_USER } from '../support/constants/auth';
import { getUserCredentials } from '../support/utils/Credentials';

setup('store the session of the internal user', async ({ page }) => {
  fs.rmSync(AUTH_STATE_FILE, { force: true });
  try {
    const loginPage = new LoginPage(page);
    const mainPage = new PastDispatchesPage(page);
    const { username, password } = getUserCredentials(STORED_SESSION_USER);
    await loginPage.navigate();
    await loginPage.login(username, password);
    await expect(mainPage.header.userAvatarInitials).toBeVisible({ timeout: 45000 });
    fs.mkdirSync(path.dirname(AUTH_STATE_FILE), { recursive: true });
    await page.context().storageState({ path: AUTH_STATE_FILE });
  } catch (error) {
    const reason = error instanceof Error ? error.message.split('\n')[0] : String(error);
    setup.info().annotations.push({
      type: 'warning',
      description: `Session was not stored, every scenario logs in itself: ${reason}`,
    });
  }
});
