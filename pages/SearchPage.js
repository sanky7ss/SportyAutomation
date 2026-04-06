
export class SearchPage {
  constructor(page) {
    this.page = page;
    this.searchButton = this.page.getByPlaceholder('Search');
    this.searchInput = this.page.getByRole('searchbox', { name: /Search/i });
    this.viewAllButton = this.page.getByLabel('View All Channel Search Results');
    this.streamers = this.page.getByText('followers');//locator('div.ScSvgWrapper-sc-wkgzod-0.dcBzzv.tw-svg');//locator('.Layout-sc-1xcs6mc-0.doaFqY');
  }

  async search(text) {
    await this.searchButton.click();
    await this.searchInput.fill(text);
    await this.page.keyboard.press('Enter');
    await this.viewAllButton.click();
  }


async scroll(times) {
  for (let i = 0; i < times; i++) {

    const previousCount = await this.streamers.count();

    await this.page.mouse.wheel(0, 2000);

    let newCount = previousCount;
    let retries = 5; 

    while (newCount <= previousCount && retries > 0) {
      await this.page.waitForTimeout(1000); 
      newCount = await this.streamers.count();
      retries--;
    }

    if (newCount === previousCount) {
      console.log('No new results loaded');
      break;
    }
  }
}

 

  async clickStreamer() {
  const firstStreamer = this.streamers.first();

  await firstStreamer.waitFor();
  await firstStreamer.scrollIntoViewIfNeeded();

  try {
    await firstStreamer.click();
  } catch {
    await firstStreamer.click({ force: true }); 
  }
}
}