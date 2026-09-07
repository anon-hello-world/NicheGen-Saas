import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/frontend.spec.ts",
  timeout: 90000,
  expect: { timeout: 10000 },
  workers: 2,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    channel: "chrome",
    actionTimeout: 10000,
    navigationTimeout: 30000,
    headless: true,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 120000,
  },
});
