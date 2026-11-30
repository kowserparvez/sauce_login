// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

 

/**

 * @see https://playwright.dev/docs/test-configuration

 */

const config = ({

  testDir: './tests/',

 

 

  timeout : 40 * 1000,

  expect: {

    timeout : 40 * 1000,

  },

  retries: 1,

  reporter : 'html',

use: {

  

  browserName : 'chromium',

  video: 'off', // on , off , retain-on-failure, on-first-retry

  launchOptions: {slowMo: 1000},

  headless : false,

  actionTimeout : 10 * 1000,

  screenshot : 'off' , // on , off , retain-on-failure, on-first-retry

  trace : 'on-first-retry',  // 'retain-on-failure'. or 'off', 

  

  },

});

module.exports = config