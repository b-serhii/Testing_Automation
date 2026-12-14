import { test, expect } from '../fixtures/index.ts';
test.use({storageState:{cookies:[],origins:[]}});
test('seed: login before agent exploration',async({page,loginPage})=>{
 await loginPage.open(); await loginPage.loginAs('standard_user'); await expect(page).toHaveURL(/inventory\.html$/);
});
