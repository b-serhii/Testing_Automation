import { type Page } from '@playwright/test';
import { ProductCard } from '../components/product-card.component';
import { Header } from '../components/header.component';
export class InventoryPage {
  constructor(private page: Page) {}
  get header() { return new Header(this.page.locator('.primary_header')); }
  get cards() { return this.page.getByTestId('inventory-item'); }
  get title() { return this.page.getByTestId('title'); }
  get names() { return this.page.getByTestId('inventory-item-name'); }
  get pricesText() { return this.page.getByTestId('inventory-item-price'); }
  get sort() { return this.page.getByTestId('product-sort-container'); }
  async open() { await this.page.goto('/inventory.html'); }
  product(name:string) { return new ProductCard(this.cards.filter({has: this.page.getByText(name,{exact:true})})); }
  async sortBy(value:'az'|'za'|'lohi'|'hilo') { await this.sort.selectOption(value); }
  async prices() { return (await this.pricesText.allTextContents()).map(t=>Number(t.replace('$',''))); }
  async productNames() { return this.names.allTextContents(); }
}
