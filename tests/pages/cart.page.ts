import { type Page } from '@playwright/test';
export class CartPage {
  constructor(private page:Page) {}
  get items() { return this.page.getByTestId('inventory-item'); }
  async checkout() { await this.page.getByTestId('checkout').click(); }
}
