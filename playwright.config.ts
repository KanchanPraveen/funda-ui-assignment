import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });
console.log("DEBUG: USER_AGENT =", JSON.stringify(process.env.USER_AGENT));
export default defineConfig({
  timeout: 60000,
  expect: {
    timeout: 10000,
  },
  testDir: './tests',
  testMatch: /.*\.ts$/,
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: 5,
  reporter: [['html'], ['list']],

  use: {
    baseURL: 'https://www.funda.nl/en',
    trace: 'on',
    testIdAttribute: 'data-testid',
    storageState: 'configs/cookies.json',

    extraHTTPHeaders: {
      'Accept-Language': 'nl-NL,nl;q=0.9,en;q=0.8',
    },
  },

  projects: [
    {
      name: 'Smoke Testing Suite Funda',
      use: {
        ...devices['Desktop Chrome'],
        userAgent: process.env.USER_AGENT,
        locale: 'nl-NL',
        timezoneId: 'Europe/Amsterdam',
        javaScriptEnabled: true,
      },
    },
  ],
});
