import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    headless: false,
    testIdAttribute: 'data-test',
    channel: 'chrome',
  },
});
