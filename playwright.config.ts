import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  webServer: { command: 'npm run dev', port: 3010, reuseExistingServer: true, timeout: 120_000 },
  use: { baseURL: 'http://localhost:3010' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile',   use: { ...devices['Pixel 7'] } },
  ],
  reporter: [['list'], ['html', { open: 'never' }]],
});
