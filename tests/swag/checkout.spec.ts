import {test,expect} from '../fixtures';
import {makeCustomer} from '../data/factories';
test('додавання товару оновлює лічильник',async ({inventoryPage:p})=>{await p.product('Sauce Labs Backpack').addToCart();await expect(p.header.cartBadge).toHaveText('1');});
test('сортування lohi працює після рефакторингу',async ({inventoryPage:p})=>{await p.sortBy('lohi');await expect(p.pricesText.first()).toHaveText('$7.99');const a=await p.prices();expect(a).toEqual([...a].sort((x,y)=>x-y));});
test('успішне оформлення з Faker',{tag:'@smoke'},async ({inventoryPage,cartPage,checkoutPage})=>{
  await test.step('Додати товар до кошика',async()=>{await inventoryPage.product('Sauce Labs Bike Light').addToCart();});
  await test.step('Перейти до оформлення',async()=>{await inventoryPage.header.openCart();await expect(cartPage.items).toHaveCount(1);await cartPage.checkout();});
  await test.step('Заповнити дані й підтвердити',async()=>{await checkoutPage.fillCustomer(makeCustomer());await checkoutPage.finish();});
  await test.step('Перевірити підтвердження',async()=>{await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');});
});
test('порожнє прізвище блокує оформлення',async ({inventoryPage,cartPage,checkoutPage})=>{await inventoryPage.product('Sauce Labs Onesie').addToCart();await inventoryPage.header.openCart();await cartPage.checkout();await checkoutPage.fillCustomer(makeCustomer({lastName:''}));await expect(checkoutPage.error).toContainText(/Last Name is required/i);await expect(checkoutPage.title).toHaveText('Checkout: Your Information');});
