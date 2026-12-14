// AI-assisted visual checks. Same baseline path for standard_user and problem_user.
import { test, expect } from '../fixtures/index.ts';
import { InventoryPage } from '../pages/shop.ts';
import { makeCustomer } from '../data/factories.ts';
test.use({storageState:{cookies:[],origins:[]}});
test('каталог', {tag:'@visual'}, async({page,loginPage})=>{
 await loginPage.open();await loginPage.loginAs(process.env.VISUAL_USER ?? 'standard_user');await expect(page).toHaveURL(/inventory\.html$/);
 await expect(page).toHaveScreenshot('inventory.png',{fullPage:true,animations:'disabled',maxDiffPixelRatio:0.01});
});
test('форма оформлення з маскою', {tag:'@visual'}, async({page,loginPage,cartPage,checkoutPage})=>{
 await loginPage.open();await loginPage.loginAs('standard_user');await expect(page).toHaveURL(/inventory\.html$/);
 // Enter generated customer data but do not submit the form before capturing.
 const inventory=new InventoryPage(page);await inventory.product('Sauce Labs Bike Light').add();await inventory.header.openCart();await cartPage.checkout();
 const c=makeCustomer({},100 + test.info().repeatEachIndex);await checkoutPage.firstName.fill(c.firstName);await checkoutPage.lastName.fill(c.lastName);await checkoutPage.postalCode.fill(c.postalCode);
 await expect(page).toHaveScreenshot('checkout-masked.png',{fullPage:true,animations:'disabled',maxDiffPixelRatio:0.01,mask:[checkoutPage.firstName,checkoutPage.lastName,checkoutPage.postalCode],maskColor:'#808080'});
});
