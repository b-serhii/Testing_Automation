import { test, expect } from '../fixtures';
test('рівно шість товарів',async ({inventoryPage},info)=>{
  const shard=process.env.LAB9_SHARD || 'unsharded';
  info.annotations.push({type:'shard',description:shard});
  await info.attach('shard',{body:shard,contentType:'text/plain'});
  const expected=process.env.LAB9_BREAK==='1'?7:6;
  await test.step(`Перевірити кількість товарів: ${expected}`,async ()=>{await expect(inventoryPage.cards).toHaveCount(expected);});
});
test('сортування за зростанням ціни',async ({inventoryPage})=>{
  await inventoryPage.sortBy('lohi');await expect(inventoryPage.pricesText.first()).toHaveText('$7.99');const a=await inventoryPage.prices();expect(a).toEqual([...a].sort((x,y)=>x-y));
});
test('додавання рюкзака збільшує лічильник',{tag:'@smoke'},async ({inventoryPage})=>{
  await inventoryPage.product('Sauce Labs Backpack').addToCart();await expect(inventoryPage.header.cartBadge).toHaveText('1');
});
test('видалення ліхтаря прибирає бейдж',async ({inventoryPage})=>{
  const c=inventoryPage.product('Sauce Labs Bike Light');await c.addToCart();await expect(inventoryPage.header.cartBadge).toHaveText('1');await c.remove();await expect(inventoryPage.header.cartBadge).toHaveCount(0);
});
