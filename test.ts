import { test as base } from '@playwright/test';
import { HomePage } from './pages/HomePage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { PropertyDetailsPage } from './pages/PropertyDetailsPage';
import { ContactAgentPage } from './pages/ContactAgentPage';
import { AgentSearchPage } from './pages/AgentSearchPage';

type TestFixtures = {
  homePage: HomePage;
  searchResultsPage: SearchResultsPage;
  propertyDetailsPage: PropertyDetailsPage;
  contactAgentPage: ContactAgentPage;
  agentSearchPage: AgentSearchPage;
};

export const test = base.extend<TestFixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  searchResultsPage: async ({ page }, use) => {
    const searchResultsPage = new SearchResultsPage(page);
    await use(searchResultsPage);
  },

  propertyDetailsPage: async ({ page }, use) => {
    const propertyDetailsPage = new PropertyDetailsPage(page);
    await use(propertyDetailsPage);
  },
  contactAgentPage: async ({ page }, use) => {
    const contactAgentPage = new ContactAgentPage(page);
    await use(contactAgentPage);
  },
  agentSearchPage: async ({ page }, use) => {
    const agentSearchPage = new AgentSearchPage(page);
    await use(agentSearchPage);
  },
});

export { expect } from '@playwright/test';
