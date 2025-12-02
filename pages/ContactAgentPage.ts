import { Page, Locator } from '@playwright/test';

export class ContactAgentPage {
  readonly page: Page;
  readonly listingDetails: Locator;
  readonly questionTextarea: Locator;
  readonly viewingRequestCheckbox: Locator;
  readonly emailInput: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly phoneInput: Locator;
  readonly postcodeInput: Locator;
  readonly houseNumberInput: Locator;
  readonly houseNumberAdditionInput: Locator;
  readonly sellingHouseYesRadio: Locator;
  readonly sellingHouseNoRadio: Locator;
  readonly mortgageAdviceNoRadio: Locator;
  readonly mortgageAdviceYesRadio: Locator;
  readonly submitButton: Locator;
  readonly agentName: Locator;

  readonly questionInputErrorMessage: Locator;
  readonly emailInputValidationError: Locator;
  readonly firstNameInputValidationError: Locator;
  readonly lastNameInputValidationError: Locator;
  readonly phoneNumberInputValudationError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.listingDetails = page.getByTestId('listing-detail-card-container');
    this.questionTextarea = page.locator('[id="questionInput"]');
    this.viewingRequestCheckbox = page.locator('[id="checkbox-viewingRequest"]');
    this.emailInput = page.locator('[id="emailAddress"]');
    this.firstNameInput = page.locator('[id="firstName"]');
    this.lastNameInput = page.locator('[id="lastName"]');
    this.phoneInput = page.locator('[id="phoneNumber"]');
    this.postcodeInput = page.locator('[id="postCode"]');
    this.houseNumberInput = page.locator('[id="houseNumber"]');
    this.houseNumberAdditionInput = page.locator('[id="addition"]');
    this.sellingHouseYesRadio = page.locator('[id="radioOption-sellYes"]');
    this.sellingHouseNoRadio = page.locator('[id="radioOption-sellNo"]');
    this.mortgageAdviceNoRadio = page.locator('[id="radioOption-mortgageNo"]');
    this.mortgageAdviceYesRadio = page.locator('[id="radioOption-mortgageYes"]');
    this.submitButton = page.locator('form button[type="submit"]');
    this.agentName = page.locator('h3 a[href*="/makelaar/"]');

    this.questionInputErrorMessage = page.locator('[id="questionInput-error"]');
    this.emailInputValidationError = page.locator('[id="emailAddress-error"]');
    this.firstNameInputValidationError = page.locator('[id="firstName-error"]');
    this.lastNameInputValidationError = page.locator('[id="lastName-error"]');
    this.phoneNumberInputValudationError = page.locator('[id="phoneNumber-error"]');
  }

  async waitForContactPageLoad(): Promise<void> {
    await this.page.waitForURL(/\/makelaar-contact/);
    await this.submitButton.waitFor({ state: 'visible' });
  }

  async fillContactForm(data: {
    question: string;
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
    postcode?: string;
    houseNumber?: string;
    requestViewing?: boolean;
    sellingHouse?: 'yes' | 'no';
    financialAdvice?: 'yes' | 'no';
  }): Promise<void> {
    await this.questionTextarea.fill(data.question);

    if (data.requestViewing) {
      await this.viewingRequestCheckbox.click();
    }
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.phoneInput.fill(data.phone);

    if (data.postcode) {
      await this.postcodeInput.fill(data.postcode);
    }

    if (data.houseNumber) {
      await this.houseNumberInput.fill(data.houseNumber);
    }

    if (data.sellingHouse === 'yes') {
      await this.sellingHouseYesRadio.click();
    } else if (data.sellingHouse === 'no') {
      await this.sellingHouseNoRadio.click();
    }

    if (data.financialAdvice === 'yes') {
      await this.mortgageAdviceYesRadio.click();
    } else if (data.financialAdvice === 'no') {
      await this.mortgageAdviceNoRadio.click();
    }
    await this.emailInput.fill(data.email);
  }
}
