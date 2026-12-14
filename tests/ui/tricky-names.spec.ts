// AI-generated data frozen in JSON; assertions reviewed, no calls to AI at runtime.
import { test, expect } from '../fixtures/index.ts';
import { makeCustomer } from '../data/factories.ts';
import names from '../data/tricky-last-names.json' with {type:'json'};
for(const {value,reason} of names) test(`прізвище: ${reason}`,async({page,inventoryPage,cartPage,checkoutPage})=>{
 await inventoryPage.product('Sauce Labs Bike Light').add();await inventoryPage.header.openCart();await cartPage.checkout();await checkoutPage.fillCustomer(makeCustomer({lastName:value}));
 if(value==='') { await expect(checkoutPage.error).toContainText('Last Name is required'); await expect(page).toHaveURL(/checkout-step-one\.html/); }
 else {
  // Exploratory oracle from the task: accept OR show a specific, meaningful field error.
  // Do not treat a blank page, generic error or unrelated field error as acceptable.
  await expect.poll(async()=>{
   if(/checkout-step-two\.html$/.test(page.url())) return 'accepted';
   if(await checkoutPage.error.isVisible() && /last name|surname|прізвищ/i.test(await checkoutPage.error.innerText())) return 'rejected';
   return 'pending';
  }).toMatch(/^(accepted|rejected)$/);
  if(/checkout-step-two\.html$/.test(page.url())) {await expect(checkoutPage.title).toHaveText('Checkout: Overview');await expect(checkoutPage.overviewItems).toHaveCount(1);test.info().annotations.push({type:'outcome',description:'accepted'});}
  else {await expect(checkoutPage.error).toContainText(/last name|surname|прізвищ/i);test.info().annotations.push({type:'outcome',description:'rejected'});}
 }
});
