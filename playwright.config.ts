import { defineConfig, devices, type PlaywrightTestConfig } from '@playwright/test';
const browser = process.env.PW_BROWSER || 'chromium';
if (!['chromium', 'firefox', 'webkit'].includes(browser)) throw new Error('Unknown PW_BROWSER');
const profiles = { chromium: 'Desktop Chrome', firefox: 'Desktop Firefox', webkit: 'Desktop Safari' } as const;
const profile = devices[profiles[browser as keyof typeof profiles]];
const auth = `.auth/${browser}.json`;
const reporter: PlaywrightTestConfig['reporter'] = process.env.REPORT_MODE === 'blob'
  ? [['list'], ['blob'], ['allure-playwright', { resultsDir: 'allure-results' }]]
  : [['list'], ['html', { open: 'never' }], ['allure-playwright', { resultsDir: 'allure-results' }]];
export default defineConfig({
  testDir: './tests', testMatch: /.*\.spec\.ts/,
  timeout: 60_000, expect: { timeout: 10_000 },
  fullyParallel: true, workers: process.env.CI ? 2 : 2,
  forbidOnly: !!process.env.CI, retries: process.env.CI ? 1 : 0,
  reporter, metadata: { browser, shard: process.env.LAB9_SHARD || 'unsharded' },
  use: { testIdAttribute: 'data-test', actionTimeout: 15_000,
    trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [
    { name: `setup-${browser}`, testMatch: /auth\.setup\.ts/, use: { ...profile, baseURL: 'https://www.saucedemo.com' } },
    { name: `swag-${browser}`, testDir: './tests/swag', dependencies: [`setup-${browser}`],
      use: { ...profile, baseURL: 'https://www.saucedemo.com', storageState: auth } },
    { name: `internet-${browser}`, testDir: './tests/internet',
      use: { ...profile, baseURL: 'https://the-internet.herokuapp.com' } },
  ],
});
