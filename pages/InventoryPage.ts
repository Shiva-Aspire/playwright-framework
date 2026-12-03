import { expect, Page } from '@playwright/test';

export class InventoryPage {
  constructor(private readonly page: Page) {}

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory/);
    await expect(this.page.getByTestId('inventory-container')).toBeVisible();
  }

  async addProductsToCart(productNames: string[]): Promise<void> {
    for (const productName of productNames) {
      const product = this.page.locator('.inventory_item').filter({ hasText: productName });
      await product.getByRole('button', { name: 'Add to cart' }).click();
    }
  }

  async openCart(): Promise<void> {
    await this.page.getByTestId('shopping-cart-link').click();
  }
}