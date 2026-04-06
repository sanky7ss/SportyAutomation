export class HomePage {
  constructor(page) {
    this.page = page;
    this.searchIcon = this.page.getByText('Browse', { exact: true });
    this.popUp = this.page.getByText("Keep using web");
    
  }

  async open(url) {
    await this.page.goto(url/*'https://www.twitch.tv'*/);
    await this.popUp.waitFor({state:'visible'});
    await this.page.waitForTimeout(5000);
    await this.popUp.click();
  }

  async clickSearch() {
    await this.searchIcon.click();
  }
}