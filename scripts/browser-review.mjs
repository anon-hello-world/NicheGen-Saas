import { chromium } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1050 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
for (const [url, name] of [
  ["http://localhost:3000", "marketing"],
  ["http://localhost:5173/app", "dashboard"],
  ["http://localhost:5173/admin", "admin"],
]) {
  await page.goto(url);
  await page.waitForTimeout(1200);
  await page.screenshot({
    path: `/private/tmp/nichegen-${name}-review.png`,
    fullPage: true,
  });
  process.stdout.write(
    JSON.stringify({
      name,
      title: await page.title(),
      h1: await page.locator("h1").allTextContents(),
      errors,
    }) + "\n",
  );
}
await browser.close();
