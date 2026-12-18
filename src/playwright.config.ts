import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import dotenv from 'dotenv';
dotenv.config();

const env = process.env['RUN_ENV'] || 'dev';
const isCI = !!process.env['CI'];

const testDir = defineBddConfig({
  features: 'e2e/features/**/*.feature',
  steps: 'e2e/steps/**/*.{ts,js}',
  importTestFrom: 'e2e/support/fixtures.ts',
});

export default defineConfig({
  testDir,
  // feature files run in parallel (one worker per file), scenarios inside a file run in order
  // fullyParallel: true - breaks playwright-bdd here ("bddTestData not found for test")
  fullyParallel: false,
  workers: isCI ? 2 : 4,
  // the first test of every worker logs in at the same moment as the others and sometimes
  // does not get the openam login page in time; a retry starts later and passes
  retries: 1,
  timeout: 120 * 1000,
  // timeout: 30_000,
  // expect: { timeout: 15_000 },

  use: {
    headless: true,
    baseURL: env === 'preprd' ? 'https://local.preprd.example.com:4400' : 'https://local.dev.example.net:4400',
    ignoreHTTPSErrors: true,
    trace: isCI ? 'on-first-retry' : 'retain-on-failure',
  },

  webServer: {
    command: `ng serve --port=4400 --configuration=${env === 'preprd' ? 'preprd' : 'development'} --host ${env === 'preprd' ? 'local.preprd.example.com' : 'local.dev.example.net'} --ssl`,
    url: env === 'preprd' ? 'https://local.preprd.example.com:4400' : 'https://local.dev.example.net:4400',
    reuseExistingServer: !isCI,
    ignoreHTTPSErrors: true,
    timeout: 180000,
    stdout: 'ignore',
    stderr: 'pipe',
  },

  reporter: [
    ['list'], ['html', { open: 'never' }],
    //['./e2e/support/xray-reporter.ts']
  ],

  projects: [
    { name: 'setup', testDir: './e2e/setup', testMatch: /.*\.setup\.ts/ },
    { name: 'chromium', use: { browserName: 'chromium' }, dependencies: ['setup'] },
    //{ name: 'firefox', use: { browserName: 'firefox' } },
    //{ name: 'webkit', use: { browserName: 'webkit' } },
  ],
});
