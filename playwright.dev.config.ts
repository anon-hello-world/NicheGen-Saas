import { defineConfig } from "@playwright/test";
import config from "./playwright.config";

export default defineConfig({
  ...config,
  testMatch: "**/dashboard-dev.spec.ts",
  workers: 1,
  webServer: {
    command: "npm run dev -w @nichegen/dashboard",
    url: "http://localhost:5173",
    reuseExistingServer: true,
    timeout: 120000,
  },
});
