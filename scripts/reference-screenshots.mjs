import { chromium } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
for (const [name, url] of [
  ["fastlane", "https://www.usefastlane.ai/for/saas"],
  ["viraloop", "https://viraloop.io/"],
]) {
  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(1800);
    await page.screenshot({ path: `/private/tmp/nichegen-${name}.png` });
    console.log(name, await page.title());
  } catch (e) {
    console.log(name, e.message);
  }
}
await browser.close();
