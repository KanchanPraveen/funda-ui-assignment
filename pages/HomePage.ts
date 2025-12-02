import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly autoCompleteSuggestion: Locator;
  readonly findNVMagentButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByTestId('search-box');
    this.autoCompleteSuggestion = page.getByTestId('SearchBox-location-suggestion');
    this.findNVMagentButton = page.locator('a[href="https://www.funda.nl/en/makelaar-zoeken"]');
  }

  async navigateToHomePage(): Promise<void> {
    await this.page.goto('');
  }

  async typeInSearchField(location: string): Promise<void> {
    await this.searchInput.waitFor({ state: 'visible' });
    await this.searchInput.click();
    await this.page.waitForTimeout(100);
    await this.searchInput.clear();
    await this.searchInput.pressSequentially(location, { delay: 50 });
  }

  async searchForProperty(location: string): Promise<void> {
    await this.typeInSearchField(location);
    await this.verifyMultipleAutosuggestionPresent();
    await this.autoCompleteSuggestion.first().click();
  }

  async verifyMultipleAutosuggestionPresent() {
    await expect(this.autoCompleteSuggestion.first()).toBeVisible();
    const count = await this.autoCompleteSuggestion.count();
    expect(count).toBeGreaterThanOrEqual(1);
  }
}
