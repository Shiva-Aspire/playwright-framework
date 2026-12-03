import { expect, Page } from '@playwright/test';

export type CheckoutInformation = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async completeInformation(information: CheckoutInformation): Promise<void> {
    await this.page.getByTestId('firstName').fill(information.firstName);
    await this.page.getByTestId('lastName').fill(information.lastName);
    await this.page.getByTestId('postalCode').fill(information.postalCode);
    await this.page.getByTestId('continue').click();
  }

  async expectOrderSummary(productNames: string[]): Promise<void> {
    const summaryItems = this.page.getByTestId('inventory-item');
    await expect(summaryItems).toHaveCount(productNames.length);

    for (const productName of productNames) {
      await expect(summaryItems.filter({ hasText: productName })).toHaveCount(1);
    }
  }

  async finishOrder(): Promise<void> {
    await this.page.getByTestId('finish').click();
  }
}