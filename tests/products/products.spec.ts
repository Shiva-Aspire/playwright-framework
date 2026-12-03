import { test } from '../../fixtures/test';
import products from '../../data/products.json';
import users from '../../data/users.json';

test('user can add the selected products to the cart', async ({
  loginPage,
  inventoryPage,
  cartPage,
}) => {
  await loginPage.login(users.standardUser);
  await inventoryPage.addProductsToCart(products.checkoutProducts);
  await inventoryPage.openCart();
  await cartPage.expectProducts(products.checkoutProducts);
});