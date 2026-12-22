import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  use: {
    baseURL: 'http://localhost:3000/escalidraw-md/',
    headless: true,
    launchOptions: {
      args: ['--headless=new'],
    },
  },
  webServer: {
    command: 'pnpm --filter docusaurus-site run serve --port 3000 --no-open',
    port: 3000,
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
  projects: [
    {
      name: 'chromium',
      use: {
        headless: true,
        launchOptions: {
          args: ['--headless=new'],
        },
      },
    },
  ],
});
