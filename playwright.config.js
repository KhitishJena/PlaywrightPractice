// @ts-check
import { defineConfig, devices, expect } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout : 30000,    // this timeout is for the test to complete, if it takes more than this time, it will fail the test
  expect: {
    timeout: 5000     // this timeout is for the expect assertion to complete, if it takes more than this time, it will fail the test
  },
  reporter : 'html',
  use: {
    browserName : 'chromium',
    channel: 'msedge',
    headless : false,
    screenshot : 'on',
    trace: 'retain-on-failure' //off, on, retain-on-failure
    
  },
 
});
module.exports = config

