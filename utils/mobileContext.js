// utils/mobileContext.js
export function getMobileContext(browser) {
  return browser.newContext({
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 11; Mobile)',
  });
}