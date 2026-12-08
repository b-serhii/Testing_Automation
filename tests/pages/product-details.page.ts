import { type Page } from '@playwright/test';
import { ProductDetails } from '../components/product-details.component';
export class ProductDetailsPage {
  constructor(private page:Page) {}
  get product() { return new ProductDetails(this.page.locator('.inventory_details_container')); }
  async backToProducts() { await this.page.getByTestId('back-to-products').click(); }
}
