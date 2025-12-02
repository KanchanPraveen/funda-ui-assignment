import { test, expect } from '../test';

test.describe('Agent Contact Functionality', () => {
  test.beforeEach(async ({ homePage, searchResultsPage, propertyDetailsPage, contactAgentPage }) => {
    // Navigate to homepage and search for properties
    await homePage.navigateToHomePage();
    await homePage.searchForProperty('Utrecht');
    await searchResultsPage.waitForSearchResults();

    // Navigate to property details page
    const firstProperty = await searchResultsPage.getFirstPropertyResult();
    await firstProperty.address.click();
    await propertyDetailsPage.waitForDetailsPageLoad();

    // Navigate to contact agent page
    await propertyDetailsPage.agentContactButton.first().click();
    await contactAgentPage.waitForContactPageLoad();
  });

  test('This test will validates contact from and fills the details.', async ({ contactAgentPage }) => {
    // Verify listing details component
    await expect(contactAgentPage.listingDetails).toBeVisible();
    await expect(contactAgentPage.listingDetails).toContainText('Contact the agent about this house');

    // Verify all required and optional form fields are visible
    await expect(contactAgentPage.questionTextarea).toBeVisible();
    await expect(contactAgentPage.emailInput).toBeVisible();
    await expect(contactAgentPage.firstNameInput).toBeVisible();
    await expect(contactAgentPage.lastNameInput).toBeVisible();
    await expect(contactAgentPage.phoneInput).toBeVisible();
    await expect(contactAgentPage.viewingRequestCheckbox).toBeVisible();
    await expect(contactAgentPage.postcodeInput).toBeVisible();
    await expect(contactAgentPage.houseNumberInput).toBeVisible();
    await expect(contactAgentPage.sellingHouseYesRadio).toBeVisible();
    await expect(contactAgentPage.mortgageAdviceNoRadio).toBeVisible();

    // Fill in all required fields
    await contactAgentPage.fillContactForm({
      question: 'I would like more information about this property',
      email: 'test@example.com',
      firstName: 'John',
      lastName: 'Doe',
      phone: '0612345678',
      postcode: '1012AB',
      houseNumber: '123',
      requestViewing: true,
      sellingHouse: 'no',
      financialAdvice: 'yes',
    });

    // Verify submit button
    await expect(contactAgentPage.submitButton).toBeVisible();
    await expect(contactAgentPage.submitButton).toBeEnabled();

    // Verify agent information
    await expect(contactAgentPage.agentName).toBeVisible();
  });
});
