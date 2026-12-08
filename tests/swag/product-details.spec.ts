import {test,expect} from '../fixtures';
for(const productName of ['Sauce Labs Backpack','Sauce Labs Bike Light']) {
  test(`${productName}: назва, ціна та опис збігаються`,async ({inventoryPage,productDetailsPage,page})=>{
    const c=inventoryPage.product(productName);await expect(c.root).toHaveCount(1);await expect(c.name).toHaveText(productName);const expected=await c.snapshot();await c.openDetails();await expect(page).toHaveURL(/inventory-item\.html\?id=\d+/);
    const d=productDetailsPage.product;await expect(d.name).toHaveText(expected.name);await expect(d.price).toHaveText(expected.price);await expect(d.description).toHaveText(expected.description);await expect(d.addButton).toBeVisible();await d.addToCart();await expect(d.removeButton).toBeVisible();await productDetailsPage.backToProducts();await expect(inventoryPage.cards).toHaveCount(6);
  });
}
