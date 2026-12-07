
const { defineConfig } = require('@playwright/test');

const baseURL =
  process.env.TEST_BASE_URL || 'http://localhost:5173';

module.exports = defineConfig({
  testDir: './e2e',

  timeout: 30000,

  use: {
    baseURL,
    trace: 'on',
    video: 'on',
    screenshot: 'on',
  },

  reporter: [
    ['html', { open: 'never' }],
    ['list'],
  ],

  webServer: process.env.TEST_BASE_URL
    ? undefined
    : {
        command: 'npm run dev',
        url: baseURL,
        reuseExistingServer: true,
        timeout: 120000,
      },
});
