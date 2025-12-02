import { Page, Locator } from '@playwright/test';
import { SearchResultComponent } from './SearchResultComponent';

export class SearchResultsPage {
  readonly page: Page;
  readonly propertyCards: Locator;
  readonly paginationNext: Locator;
  readonly paginationNumbers: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.propertyCards = page.locator('.gap-3.mt-4 > div');
    this.paginationNext = page.getByTestId('pagination-next').locator("a[aria-label='Next']");
    this.paginationNumbers = page.getByTestId('pagination').locator('a');
    this.searchInput = page.getByTestId('search-box');
  }

  async waitForSearchResults(): Promise<void> {
    await this.propertyCards.first().waitFor({ state: 'visible' });
  }

  async getPropertyCardsCount(): Promise<number> {
    return await this.propertyCards.count();
  }

  async goToNextPage(): Promise<void> {
    if (await this.paginationNext.isVisible()) {
      await this.paginationNext.click();
      await this.waitForSearchResults();
    }
  }

  async goToPage(pageNumber: number): Promise<void> {
    const pageLink = this.paginationNumbers.locator(`text="${pageNumber}"`).first();
    if (await pageLink.isVisible()) {
      await pageLink.click();
      await this.waitForSearchResults();
    }
  }

  async getFirstPropertyResult() {
    return new SearchResultComponent(this.propertyCards.first());
  }
}
