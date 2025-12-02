import { test, expect } from '../test';
import { SearchResultComponent } from '../pages/SearchResultComponent';

test.describe('Search results page functionality', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.navigateToHomePage();
  });

  test('This test validates the search results', async ({ homePage, searchResultsPage }) => {
    // Search for properties in Rotterdam
    await homePage.searchForProperty('Rotterdam');
    await searchResultsPage.waitForSearchResults();

    // Test next page navigation if available
    if (await searchResultsPage.paginationNext.isVisible()) {
      await searchResultsPage.goToNextPage();
      const newResults = await searchResultsPage.getPropertyCardsCount();
      expect(newResults).toBeGreaterThan(0);
    }

    // Test page number navigation if available
    if (await searchResultsPage.paginationNumbers.first().isVisible()) {
      await searchResultsPage.goToPage(2);
      const firstProperty = await searchResultsPage.getFirstPropertyResult();
      await expect(firstProperty.address).toBeVisible();
    }
  });
});
