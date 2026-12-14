import { test, expect } from '../fixtures/index.ts';
test.use({storageState:{cookies:[],origins:[]}});
for(const [username,password,error] of [['locked_out_user','secret_sauce','locked out'],['','secret_sauce','Username is required'],['standard_user','','Password is required']]) {
 test(`login rejects ${error}`, async ({page,loginPage})=>{await loginPage.open();await loginPage.loginAs(username,password);await expect(loginPage.error).toContainText(error);await expect(page).not.toHaveURL(/inventory\.html/);});
}
