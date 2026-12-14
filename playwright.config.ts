import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({

   testDir: './tests',
  timeout : 40 * 1000,
  expect: { timeout: 5000 },
  reporter: 'html',
  use: {
    headless: false,
    screenshot: 'on',
    trace: 'retain-on-failure-and-retries',
    baseURL: 'https://eventhub.rahulshettyacademy.com',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
