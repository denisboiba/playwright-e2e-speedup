import { createBdd } from 'playwright-bdd';
import { test } from '../support/fixtures'
import { STORED_SESSION_USER } from '../support/constants/auth';
import { getUserCredentials } from '../support/utils/Credentials';
import dotenv from 'dotenv';
dotenv.config();

const { Given, When, Then } = createBdd(test);

Given('I open PD admin app', async ({ loginPage }) => {
  await loginPage.navigate();
});

When('I login as {string} user', async ({ loginPage }, userType: string) => {
  const { username, password } = getUserCredentials(userType);
  await loginPage.login(username, password);
});

Given('I am logged in to PD admin app as {string} user', async ({ loginPage, pastDispatchesPage }, userType: string) => {
  if (userType !== STORED_SESSION_USER) {
    await loginPage.dropStoredSession();
  }
  await loginPage.openAppOrLoginForm(pastDispatchesPage.header.userAvatarInitials);
  if (await loginPage.isLoginFormVisible()) {
    const { username, password } = getUserCredentials(userType);
    await loginPage.login(username, password);
  }
});

Then('I see the PD main page', async ({ pastDispatchesPage }) => {
  // await pastDispatchesPage.header.verifyProductName('FDR PAST PERFORMANCE');
  await pastDispatchesPage.header.verifyHeaderLoaded('PreProd', 'CP');
  await pastDispatchesPage.pageNav.verifyNavigationLoaded();
});
