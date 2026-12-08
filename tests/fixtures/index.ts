import { test as base, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { ProductDetailsPage } from '../pages/product-details.page';
type Pages = {loginPage:LoginPage;inventoryPage:InventoryPage;cartPage:CartPage;checkoutPage:CheckoutPage;productDetailsPage:ProductDetailsPage;seedFaker:void};
export const test = base.extend<Pages>({
  seedFaker: [async ({},use,info)=>{ let h=0; for(const ch of info.titlePath.join(' > ')) h=(Math.imul(h,31)+ch.charCodeAt(0))|0; faker.seed(h>>>0); await use(); },{auto:true}],
  loginPage: async ({page},use)=>{await use(new LoginPage(page));},
  inventoryPage: async ({page},use)=>{const p=new InventoryPage(page);await p.open();await use(p);},
  cartPage: async ({page},use)=>{await use(new CartPage(page));},
  checkoutPage: async ({page},use)=>{await use(new CheckoutPage(page));},
  productDetailsPage: async ({page},use)=>{await use(new ProductDetailsPage(page));},
});
export {expect};
