import { test as base, expect } from '@playwright/test';
import { LoginPage, InventoryPage, CartPage, CheckoutPage, ProductDetailsPage } from '../pages/shop.ts';
export const test=base.extend<{loginPage:LoginPage;inventoryPage:InventoryPage;cartPage:CartPage;checkoutPage:CheckoutPage;productDetailsPage:ProductDetailsPage}>({
  loginPage:async({page},use)=>{await use(new LoginPage(page));},
  inventoryPage:async({page},use)=>{const inventory=new InventoryPage(page);await inventory.open();await use(inventory);},
  cartPage:async({page},use)=>{await use(new CartPage(page));},
  checkoutPage:async({page},use)=>{await use(new CheckoutPage(page));},
  productDetailsPage:async({page},use)=>{await use(new ProductDetailsPage(page));},
});
export {expect};
