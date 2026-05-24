import { defineConfig } from '@playwright/test';

export default defineConfig({

  reporter: [['html', { open: 'always' }]],

  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'only-on-failure',
    trace: 'on',
    acceptDownloads: true,
  },

});