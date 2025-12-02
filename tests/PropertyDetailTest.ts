import { test, expect } from '../test';

test.describe('Property details page functionality', () => {
  test.beforeEach(async ({ homePage, searchResultsPage, propertyDetailsPage }) => {
    await homePage.navigateToHomePage();
    await homePage.searchForProperty('Amsterdam');
    await searchResultsPage.waitForSearchResults();

    const firstProperty = await searchResultsPage.getFirstPropertyResult();
    await firstProperty.address.click();
    await propertyDetailsPage.waitForDetailsPageLoad();
  });

  test('This test will validates property details with all information.', async ({ propertyDetailsPage }) => {
    // Verify property details are visible
    await expect(propertyDetailsPage.propertyAddress).toBeVisible();
    await expect(propertyDetailsPage.propertyPrice).toBeVisible();
    await expect(propertyDetailsPage.photoGallerySection).toBeVisible();

    // Verify agent contact information is present
    await expect(propertyDetailsPage.agentContactButton.first()).toBeVisible();
    await expect(propertyDetailsPage.requestViewingButton).toBeVisible();

    // Verify main ad sections are present
    await expect(propertyDetailsPage.descriptionSection).toBeVisible();
    await expect(propertyDetailsPage.characteristicsSection).toBeVisible();
    await expect(propertyDetailsPage.mapSection).toBeVisible();
    await expect(propertyDetailsPage.neighbourhoodSection).toBeVisible();
  });
});
