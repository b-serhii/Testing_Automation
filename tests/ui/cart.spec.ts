// AI-assisted candidate plan reviewed; only useful scenarios retained.
import { test, expect } from '../fixtures/index.ts';
test('two distinct items, remove one',async({inventoryPage,cartPage})=>{
 await inventoryPage.product('Sauce Labs Backpack').add();await inventoryPage.product('Sauce Labs Bike Light').add();await inventoryPage.header.openCart();
 await expect(cartPage.names).toHaveText(['Sauce Labs Backpack','Sauce Labs Bike Light']);await cartPage.remove('Sauce Labs Backpack');await expect(cartPage.names).toHaveText(['Sauce Labs Bike Light']);
});
test('continue shopping preserves cart',async({inventoryPage,cartPage})=>{
 await inventoryPage.product('Sauce Labs Bike Light').add();await inventoryPage.header.openCart();await cartPage.continueShopping();await expect(inventoryPage.title).toHaveText('Products');await expect(inventoryPage.header.badge).toHaveText('1');
});
