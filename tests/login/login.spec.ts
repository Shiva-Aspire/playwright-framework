import { test } from '../../fixtures/test';
import users from '../../data/users.json';

test('standard user can log in', async ({ loginPage, inventoryPage }) => {
  await loginPage.login(users.standardUser);
  await inventoryPage.expectLoaded();
});
