import { type Locator } from '@playwright/test';
export type ProductSnapshot = {name:string;price:string;description:string};
export class ProductCard {
  constructor(readonly root: Locator) {}
  get name() { return this.root.getByTestId('inventory-item-name'); }
  get price() { return this.root.getByTestId('inventory-item-price'); }
  get description() { return this.root.getByTestId('inventory-item-desc'); }
  async snapshot(): Promise<ProductSnapshot> { return {name:(await this.name.innerText()).trim(),price:(await this.price.innerText()).trim(),description:(await this.description.innerText()).trim()}; }
  async openDetails() { await this.name.click(); }
  async addToCart() { await this.root.getByRole('button',{name:'Add to cart'}).click(); }
  async remove() { await this.root.getByRole('button',{name:'Remove'}).click(); }
}
