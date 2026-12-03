import { expect, Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  async expectProducts(productNames: string[]): Promise<void> {
    const cartItems = this.page.getByTestId('inventory-item');
    await expect(cartItems).toHaveCount(productNames.length);

    for (const productName of productNames) {
      await expect(cartItems.filter({ hasText: productName })).toHaveCount(1);
    }
  }

  async proceedToCheckout(): Promise<void> {
    await this.page.getByTestId('checkout').click();
  }
}