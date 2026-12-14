import { test, expect } from '../fixtures/index.ts';
for(const name of ['Sauce Labs Backpack','Sauce Labs Bike Light']) test(`${name}: lab 8 variant 1`,async({page,inventoryPage,productDetailsPage})=>{
 const card=inventoryPage.product(name);await expect(card.name).toHaveText(name);const expected=await card.snapshot();await card.openDetails();
 await expect(page).toHaveURL(/inventory-item\.html/);const detail=productDetailsPage.product;
 await expect(detail.name).toHaveText(expected.name);await expect(detail.price).toHaveText(expected.price);await expect(detail.description).toHaveText(expected.description);
 await detail.addButton.click();await expect(detail.removeButton).toBeVisible();await productDetailsPage.back();await expect(inventoryPage.cards).toHaveCount(6);
});
