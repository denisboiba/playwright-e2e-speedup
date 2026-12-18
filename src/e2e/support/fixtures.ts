import fs from 'fs';
import { test as base } from 'playwright-bdd';
import { AUTH_STATE_FILE } from './constants/auth';
import devData from '../data/dev.json';
import preprdData from '../data/preprd.json';
import { LoginPage } from '../pages/login.page';
import { PastDispatchesPage } from '../pages/pastDispatches.page';
import { PerformanceDetailsPage } from '../pages/performanceDetails.page';
import { TableRowData } from './types/table';
import { ChartBarTarget } from './types/chart';

export type TestData = {
  user: string;
  pageName: string;
  testOrg: string;
  testSite: string;
  secondTestSite: string;
  testProgr: string;
  testPerf: string;
  testDemand: string;
  testEnrollment: string;
  headerDate: string;
  headerDuration: string;
  testDelivered: string;
  testRowPerformance: string;
  testDataQuality: string;
  testPeriodStart: string;
  testPeriodEnd: string;
  testCustomDate: string;
};

export type ScenarioState = {
  selectedOrganization?: string;
  selectedSite?: string;
  selectedPeriod?: string;
  appliedYears?: { startYear: string; endYear: string };
  foundRowData?: Partial<TableRowData>;
  optionsCountBeforeSearch?: number;
  downloadedCsv?: string;
  clickedChartBar?: ChartBarTarget;
  hoveredChartBar?: ChartBarTarget;
  hoveredChartIndex?: number;
};

type MyFixtures = {
  testData: TestData;
  scenarioState: ScenarioState;
  loginPage: LoginPage;
  pastDispatchesPage: PastDispatchesPage;
  performanceDetailsPage: PerformanceDetailsPage;
};

export const test = base.extend<MyFixtures>({
  testData: async ({ }, use) => {
    const env = process.env['ENV'] || 'dev';
    const data = (env === 'preprd' ? preprdData : devData) as TestData;
    await use(data);
  },

  scenarioState: async ({ }, use) => {
    await use({});
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  pastDispatchesPage: async ({ page }, use) => {
    await use(new PastDispatchesPage(page));
  },

  performanceDetailsPage: async ({ page }, use) => {
    await use(new PerformanceDetailsPage(page));
  },

  storageState: async ({ }, use) => {
    await use(fs.existsSync(AUTH_STATE_FILE) ? AUTH_STATE_FILE : undefined);
  },
});