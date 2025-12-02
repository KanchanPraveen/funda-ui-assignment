import { Page, Locator } from '@playwright/test';

export class AgentSearchPage {
  readonly page: Page;
  readonly buyButton: Locator;
  readonly areaSearchInput: Locator;
  readonly firstSuggestion: Locator;
  readonly searchButton: Locator;
  readonly agentSearchResults: Locator;
  readonly agentSearchLocation: Locator;
  readonly agentCards: Locator;

  constructor(page: Page) {
    this.page = page;
    this.buyButton = page.getByTestId('intend-aankoop');
    this.areaSearchInput = page.locator('[id="AreaSearch-input"]');
    this.firstSuggestion = page.getByTestId('area-suggestions-0');
    this.searchButton = page.getByTestId('search-button');
    this.agentSearchResults = page.locator('[componentid="SearchResult"]');
    this.agentSearchLocation = page.locator('.pr-2.font-normal');
    this.agentCards = page.locator('.border-t.p-4 ');
  }

  async selectBuy(): Promise<void> {
    await this.buyButton.waitFor({ state: 'visible' });
    await this.buyButton.click();
  }

  async searchForAgent(location: string): Promise<void> {
    await this.areaSearchInput.fill(location);
    await this.firstSuggestion.waitFor({ state: 'visible' });
    await this.firstSuggestion.click();
    await this.searchButton.click();
  }

  async waitForAgentResultsPage(intent: string, location: string): Promise<void> {
    const urlPattern = new RegExp(`/makelaar-zoeken/${intent}/${location.toLowerCase()}/`);
    await this.page.waitForURL(urlPattern);
    await this.agentSearchResults.waitFor({ state: 'visible' });
  }
}
