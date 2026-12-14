// AI-assisted POM, reconstructed from the previous lab's described architecture.
import type { Page, Locator } from '@playwright/test';
import type { Customer } from '../data/factories.ts';
export class LoginPage {
  readonly error: Locator;
  constructor(private page: Page) { this.error = page.getByTestId('error'); }
  async open() { await this.page.goto('/'); }
  async loginAs(user: string, password = process.env.SWAG_PASSWORD ?? 'secret_sauce') {
    await this.page.getByTestId('username').fill(user);
    await this.page.getByTestId('password').fill(password);
    await this.page.getByTestId('login-button').click();
  }
}
export class Header {
  readonly badge: Locator;
  readonly cart: Locator;
  constructor(root: Locator) { this.badge = root.getByTestId('shopping-cart-badge'); this.cart = root.getByTestId('shopping-cart-link'); }
  async openCart() { await this.cart.click(); }
}
export class ProductCard {
  readonly name: Locator; readonly price: Locator; readonly description: Locator;
  constructor(readonly root: Locator) {
    this.name = root.getByTestId('inventory-item-name');
    this.price = root.getByTestId('inventory-item-price');
    this.description = root.getByTestId('inventory-item-desc');
  }
  async snapshot() { return {name: await this.name.innerText(), price: await this.price.innerText(), description: await this.description.innerText()}; }
  async add() { await this.root.getByRole('button', {name:'Add to cart',exact:true}).click(); }
  async remove() { await this.root.getByRole('button', {name:'Remove',exact:true}).click(); }
  async openDetails() { await this.name.click(); }
}
export class InventoryPage {
  readonly cards: Locator; readonly names: Locator; readonly prices: Locator; readonly header: Header; readonly sort: Locator; readonly title: Locator;
  constructor(private page: Page) {
    this.cards = page.getByTestId('inventory-item'); this.names = page.getByTestId('inventory-item-name');
    this.prices = page.getByTestId('inventory-item-price'); this.header = new Header(page.locator('.primary_header'));
    this.sort = page.getByTestId('product-sort-container'); this.title = page.getByTestId('title');
  }
  async open() { await this.page.goto('/inventory.html'); }
  product(name:string) { return new ProductCard(this.cards.filter({has:this.page.getByText(name,{exact:true})})); }
  async sortBy(value:string) { await this.sort.selectOption(value); }
}
export class ProductDetails {
  readonly name: Locator; readonly price: Locator; readonly description: Locator; readonly addButton: Locator; readonly removeButton: Locator;
  constructor(root: Locator) {
    this.name=root.getByTestId('inventory-item-name'); this.price=root.getByTestId('inventory-item-price'); this.description=root.getByTestId('inventory-item-desc');
    this.addButton=root.getByRole('button',{name:'Add to cart'}); this.removeButton=root.getByRole('button',{name:'Remove'});
  }
}
export class ProductDetailsPage {
  readonly product: ProductDetails;
  constructor(private page:Page) { this.product=new ProductDetails(page.locator('.inventory_details_container')); }
  async back() { await this.page.getByTestId('back-to-products').click(); }
}
export class CartPage {
  readonly items: Locator; readonly names: Locator; readonly checkoutButton: Locator; readonly title: Locator;
  constructor(private page: Page) { this.items=page.getByTestId('inventory-item'); this.names=page.getByTestId('inventory-item-name'); this.checkoutButton=page.getByTestId('checkout'); this.title=page.getByTestId('title'); }
  async checkout() { await this.checkoutButton.click(); }
  async continueShopping() { await this.page.getByTestId('continue-shopping').click(); }
  async remove(name:string) { await this.items.filter({has:this.page.getByText(name,{exact:true})}).getByRole('button',{name:'Remove'}).click(); }
}
export class CheckoutPage {
  readonly error: Locator; readonly title: Locator; readonly complete: Locator; readonly overviewItems: Locator; readonly subtotal: Locator; readonly tax: Locator; readonly total: Locator; readonly firstName:Locator; readonly lastName:Locator; readonly postalCode:Locator;
  constructor(private page: Page) {
    this.error=page.getByTestId('error'); this.title=page.getByTestId('title'); this.complete=page.getByTestId('complete-header'); this.overviewItems=page.getByTestId('inventory-item');
    this.subtotal=page.getByTestId('subtotal-label');this.tax=page.getByTestId('tax-label');this.total=page.getByTestId('total-label');
    this.firstName=page.getByTestId('firstName');this.lastName=page.getByTestId('lastName');this.postalCode=page.getByTestId('postalCode');
  }
  async fillCustomer(c:Customer) { await this.firstName.fill(c.firstName); await this.lastName.fill(c.lastName); await this.postalCode.fill(c.postalCode); await this.page.getByTestId('continue').click(); }
  async finish() { await this.page.getByTestId('finish').click(); }
}
