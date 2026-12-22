
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  workers: process.env.CI ? 1 : 2,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,

  reporter: [
    ['html'],
    ['junit', { outputFile: 'test-results/e2e-results.xml' }]
  ],

  use: {
    trace: 'on-first-retry',
    navigationTimeout: 60000,
    actionTimeout: 30000,
},

  projects: [
    {
      name: process.platform === 'win32' ? 'chrome' : 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        ...(process.platform === 'win32' ? { channel: 'chrome' } : {}),
      },
    },
  ],
});
