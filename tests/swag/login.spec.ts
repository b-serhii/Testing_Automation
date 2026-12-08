import { test, expect } from '../fixtures';
import { USERS } from '../data/users';
test.use({storageState:{cookies:[],origins:[]}});
test('успішний вхід',{tag:'@smoke'},async ({loginPage,page})=>{
  await loginPage.open();await loginPage.loginAs(USERS.standard.username,USERS.standard.password);await expect(page).toHaveURL(/inventory\.html/);
});
test('заблокованому користувачу відмовлено',async ({loginPage,page})=>{
  await loginPage.open();await loginPage.loginAs(USERS.locked.username,USERS.locked.password);await expect(loginPage.error).toContainText(/locked out/i);await expect(page).not.toHaveURL(/inventory\.html/);
});
test('порожній логін',async ({loginPage})=>{await loginPage.open();await loginPage.submitEmpty();await expect(loginPage.error).toContainText('Username is required');});
test('порожній пароль',async ({loginPage})=>{await loginPage.open();await loginPage.enterUsernameAndSubmit(USERS.standard.username);await expect(loginPage.error).toContainText('Password is required');});
