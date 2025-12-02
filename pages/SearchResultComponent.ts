import { Locator } from '@playwright/test';

export class SearchResultComponent {
  readonly container: Locator;
  readonly image: Locator;
  readonly address: Locator;
  readonly addToFavorites: Locator;
  readonly price: Locator;
  readonly description: Locator;
  readonly brokerLink: Locator;

  constructor(container: Locator) {
    this.container = container;
    this.image = container.locator('img');
    this.address = container.getByTestId('listingDetailsAddress');
    this.addToFavorites = container.locator('button');
    this.price = container.locator('.flex.gap-2 .font-semibold');
    this.description = container.locator('div.flex.gap-3');
    this.brokerLink = container.locator('a[href*="/makelaar/"]');
  }
}
