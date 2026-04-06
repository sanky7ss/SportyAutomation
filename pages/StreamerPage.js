
export class StreamerPage {
  constructor(page) {
    this.page = page;
    this.streamertitle = this.page.locator('h1[title]');
    
  }

  async waitForLoad() {
    await this.page.waitForLoadState('networkidle');
    await this.streamertitle.waitFor({ state: 'visible' });
    await this.page.waitForLoadState('networkidle');
  }

  async takeScreenshot() {
    await this.page.screenshot({ path: 'streamer.png' });
  }
}