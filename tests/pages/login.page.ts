import { type Page } from '@playwright/test';
export class LoginPage {
  constructor(private page: Page) {}
  get error() { return this.page.getByTestId('error'); }
  async open() { await this.page.goto('/'); }
  async loginAs(user: string, password: string) {
    await this.page.getByPlaceholder('Username').fill(user);
    await this.page.getByPlaceholder('Password').fill(password);
    await this.submitEmpty();
  }
  async submitEmpty() { await this.page.getByRole('button', {name:'Login'}).click(); }
  async enterUsernameAndSubmit(user: string) {
    await this.page.getByPlaceholder('Username').fill(user); await this.submitEmpty();
  }
}
