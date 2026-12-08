import { test as setup, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { LoginPage } from './pages/login.page';
import { USERS } from './data/users';
setup('збереження авторизації', async ({page}) => {
  const login = new LoginPage(page); await login.open();
  await login.loginAs(USERS.standard.username,USERS.standard.password);
  await expect(page).toHaveURL(/inventory\.html/);
  mkdirSync('.auth',{recursive:true});
  await page.context().storageState({path:`.auth/${process.env.PW_BROWSER || 'chromium'}.json`});
});
