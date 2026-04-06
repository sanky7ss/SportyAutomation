
import { test } from '@playwright/test';
import { getMobileContext } from '../utils/mobileContext';
import { HomePage } from '../pages/homepage';
import { SearchPage } from '../pages/SearchPage';
import { StreamerPage } from '../pages/StreamerPage';

test('Twitch mobile test', async ({ browser }) => {

  const context = await getMobileContext(browser);
  const page = await context.newPage();

  const home = new HomePage(page);
  const search = new SearchPage(page);
  const streamer = new StreamerPage(page);

  await home.open('https://m.twitch.tv');
  
  await home.clickSearch();
  await search.search('StarCraft II');


  await page.waitForLoadState('networkidle');
  await search.scroll(2);
  await search.clickStreamer();

 

  await streamer.waitForLoad();
  await streamer.takeScreenshot();

});