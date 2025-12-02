import { test, expect } from '../test';

test.describe('Search for an Agent functionality', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.navigateToHomePage();
  });

  test('This test will search the agents in specific location', async ({ homePage, agentSearchPage }) => {
    // Navigate to agent search page
    await homePage.findNVMagentButton.click();

    // Select Buy option
    await agentSearchPage.selectBuy();

    // Search for agents in Amstelveen
    await agentSearchPage.searchForAgent('Amstelveen');

    // Verify search results page is displayed
    await agentSearchPage.waitForAgentResultsPage('aankoop', 'amstelveen');
    await expect(agentSearchPage.agentSearchResults).toBeVisible();
    await expect(agentSearchPage.agentSearchLocation).toContainText('Amstelveen');

    // Verify agent cards are displayed
    const agentCount = await agentSearchPage.agentCards.count();
    expect(agentCount).toBeGreaterThan(0);
  });
});
