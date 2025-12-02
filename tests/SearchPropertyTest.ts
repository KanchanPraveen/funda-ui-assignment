import { test, expect } from '../test';

test.describe('Search property functionality', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.navigateToHomePage();
  });

  test('This test will validate the property information', async ({ homePage, searchResultsPage }) => {
    // Verify autocomplete suggestions appear when typing in search box
    await homePage.typeInSearchField('Amsterdam');
    await homePage.verifyMultipleAutosuggestionPresent();

    // Search for properties in Amsterdam
    await homePage.searchForProperty('Amsterdam');
    await searchResultsPage.waitForSearchResults();
    await searchResultsPage.page.waitForURL(/\/zoeken/);

    // Verify at least one property card is displayed
    await expect(searchResultsPage.propertyCards.first()).toBeVisible();

    // Verify multiple properties are displayed
    const propertyCount = await searchResultsPage.getPropertyCardsCount();
    expect(propertyCount).toBeGreaterThanOrEqual(2);
  });
});
