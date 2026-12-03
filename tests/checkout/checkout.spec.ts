import { test } from '../../fixtures/test';
import checkout from '../../data/checkout.json';
import products from '../../data/products.json';
import users from '../../data/users.json';

test('user can place an order for two products', async ({
  loginPage,
  inventoryPage,
  cartPage,
  checkoutPage,
  confirmationPage,
}) => {
  await loginPage.login(users.standardUser);
  await inventoryPage.addProductsToCart(products.checkoutProducts);
  await inventoryPage.openCart();
  await cartPage.expectProducts(products.checkoutProducts);
  await cartPage.proceedToCheckout();

  await checkoutPage.completeInformation(checkout.customer);
  await checkoutPage.expectOrderSummary(products.checkoutProducts);
  await checkoutPage.finishOrder();
  await confirmationPage.expectOrderConfirmed();
});