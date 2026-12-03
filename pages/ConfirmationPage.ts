import { expect, Page } from '@playwright/test';

export class ConfirmationPage {
  constructor(private readonly page: Page) {}

  async expectOrderConfirmed(): Promise<void> {
    await expect(this.page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
    await expect(this.page.getByTestId('complete-text')).toContainText('Your order has been dispatched');
  }
}
