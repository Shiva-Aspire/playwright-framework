import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async login(credentials: { username: string; password: string }): Promise<void> {
    await this.page.goto('/');
    await this.page.getByTestId('username').fill(credentials.username);
    await this.page.getByTestId('password').fill(credentials.password);
    await this.page.getByTestId('login-button').click();
  }
}