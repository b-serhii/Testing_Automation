import { type Locator } from '@playwright/test';
export class ProductDetails {
  constructor(readonly root: Locator) {}
  get name() { return this.root.locator('.inventory_details_name'); }
  get price() { return this.root.locator('.inventory_details_price'); }
  get description() { return this.root.locator('.inventory_details_desc'); }
  get addButton() { return this.root.getByRole('button',{name:'Add to cart'}); }
  get removeButton() { return this.root.getByRole('button',{name:'Remove'}); }
  async addToCart() { await this.addButton.click(); }
}
