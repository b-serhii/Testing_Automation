import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { LoginPage } from './pages/shop.ts';
test('auth seed', async ({page})=>{
 const login=new LoginPage(page);await login.open();await login.loginAs('standard_user');
 await expect(page).toHaveURL(/inventory\.html$/);
 mkdirSync('.auth',{recursive:true});await page.context().storageState({path:'.auth/standard.json'});
});
