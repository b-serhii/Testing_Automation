import { test, expect } from '../fixtures/index.ts';
test('six products', async ({inventoryPage})=>{await expect(inventoryPage.cards).toHaveCount(6);});
for(const [mode,first,last] of [['lohi','$7.99','$49.99'],['hilo','$49.99','$7.99']]) test(`price ${mode}`,async({inventoryPage})=>{
 await inventoryPage.sortBy(mode);await expect(inventoryPage.prices.first()).toHaveText(first);await expect(inventoryPage.prices.last()).toHaveText(last);
 const prices=(await inventoryPage.prices.allTextContents()).map(x=>Number(x.slice(1)));expect(prices).toEqual([...prices].sort((a,b)=>mode==='lohi'?a-b:b-a));
});
test('Z to A',async({inventoryPage})=>{await inventoryPage.sortBy('za');await expect(inventoryPage.names.first()).toHaveText('Test.allTheThings() T-Shirt (Red)');await expect(inventoryPage.names.last()).toHaveText('Sauce Labs Backpack');});
test('add and remove',async({inventoryPage})=>{const card=inventoryPage.product('Sauce Labs Backpack');await card.add();await expect(inventoryPage.header.badge).toHaveText('1');await card.remove();await expect(inventoryPage.header.badge).toHaveCount(0);});
