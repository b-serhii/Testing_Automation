// AI-assisted; accepted provisionally after audit. Oracle is independent of page text.
import { test, expect } from '../fixtures/index.ts';
import { makeCustomer } from '../data/factories.ts';
test('two products: overview monetary totals',async({inventoryPage,cartPage,checkoutPage})=>{
 await inventoryPage.product('Sauce Labs Backpack').add();
 await inventoryPage.product('Sauce Labs Bike Light').add();
 await inventoryPage.header.openCart();await cartPage.checkout();await checkoutPage.fillCustomer(makeCustomer());
 await expect(checkoutPage.title).toHaveText('Checkout: Overview');
 await expect(checkoutPage.overviewItems).toHaveCount(2);
 await expect(checkoutPage.subtotal).toHaveText('Item total: $39.98');
 await expect(checkoutPage.tax).toHaveText('Tax: $3.20');
 await expect(checkoutPage.total).toHaveText('Total: $43.18');
});
