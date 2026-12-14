import { test, expect } from '../fixtures/index.ts';
import { makeCustomer } from '../data/factories.ts';
test('complete checkout',async({inventoryPage,cartPage,checkoutPage})=>{
 await inventoryPage.product('Sauce Labs Bike Light').add();await inventoryPage.header.openCart();await cartPage.checkout();await checkoutPage.fillCustomer(makeCustomer());
 await expect(checkoutPage.title).toHaveText('Checkout: Overview');await checkoutPage.finish();await expect(checkoutPage.complete).toHaveText('Thank you for your order!');
});
