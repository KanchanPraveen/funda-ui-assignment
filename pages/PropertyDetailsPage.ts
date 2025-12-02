import { Page, Locator } from '@playwright/test';

export class PropertyDetailsPage {
  readonly page: Page;
  readonly propertyAddress: Locator;
  readonly propertyPrice: Locator;
  readonly propertyDetails: Locator;
  readonly photoGallerySection: Locator;
  readonly photosLink: Locator;
  readonly showAgentNumber: Locator;
  readonly agentContactButton: Locator;
  readonly requestViewingButton: Locator;
  readonly descriptionSection: Locator;
  readonly characteristicsSection: Locator;
  readonly neighbourhoodSection: Locator;
  readonly mapSection: Locator;

  constructor(page: Page) {
    this.page = page;
    this.propertyAddress = page.locator('h1[data-global-id]');
    this.propertyPrice = page.locator('[class="my-3 flex flex-wrap items-center gap-2 md\:my-4"] span');
    this.propertyDetails = page.locator('flex flex-wrap gap-4');
    this.photoGallerySection = page.locator('#media');
    this.photosLink = page.getByTestId('photos');
    this.showAgentNumber = page.locator('[data-optimizely="contact-phone"]');
    this.agentContactButton = page.locator('[data-optimizely="contact-email"]');
    this.requestViewingButton = page.locator('[data-optimizely="contact-request-viewing"]');
    this.descriptionSection = page.locator('section.mt-6 #headlessui-disclosure-panel-v-0-2-1');
    this.characteristicsSection = page.locator('#features');
    this.neighbourhoodSection = page.locator('#neighbourhood');
    this.mapSection = page.locator('#map');
  }
  async waitForDetailsPageLoad(): Promise<void> {
    await this.page.waitForURL(/\/detail\//);
    await this.propertyAddress.waitFor({ state: 'visible' });
  }
}
