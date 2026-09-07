import { test, expect } from "@playwright/test";
import {
  initialState,
  serializeDemo,
  STORAGE_KEY,
} from "../packages/demo-data/src/index";

// Production previews bypass Vite's dependency optimizer. Keep this check
// explicitly on the development server so a 200 HTML shell cannot pass it.
for (const persisted of [false, true]) {
  test(`Vite mounts both dashboards, navigates and refreshes with ${persisted ? "saved" : "fresh"} demo state`, async ({
    page,
  }) => {
    const failures: string[] = [];
    page.on("pageerror", (error) => failures.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") failures.push(message.text());
    });
    page.on("requestfailed", (request) => {
      failures.push(`${request.url()}: ${request.failure()?.errorText}`);
    });
    page.on("response", (response) => {
      if (response.status() >= 400)
        failures.push(`${response.status()} ${response.url()}`);
    });

    const state = initialState();
    state.workspaces[0].name = "Preserved review workspace";
    state.content[0].title = "Keep my saved draft";
    const saved = serializeDemo(state);
    if (persisted) {
      // This writes only to Playwright's isolated context, once before mounting.
      // Subsequent navigation/refresh must read the existing value unchanged.
      await page.addInitScript(
        ({ key, value }) => {
          if (
            location.origin === "http://localhost:5173" &&
            !sessionStorage.getItem("nichegen-regression-seeded")
          ) {
            localStorage.setItem(key, value);
            sessionStorage.setItem("nichegen-regression-seeded", "true");
          }
        },
        { key: STORAGE_KEY, value: saved },
      );
    }

    for (const route of [
      {
        path: "/app",
        heading: "A fresh perspective starts here.",
        link: "Inspiration Library",
        destination: "/app/inspiration",
      },
      {
        path: "/admin",
        heading: "A clear view of operations.",
        link: "Workspaces",
        destination: "/admin/workspaces",
      },
    ]) {
      await page.goto("http://localhost:5173" + route.path);
      await expect(page.locator('script[src="/@vite/client"]')).toHaveCount(1);
      await expect(
        page.getByRole("heading", { name: route.heading, exact: true }),
      ).toBeVisible();
      await expect(page.locator("#root main")).toBeVisible();

      await page.getByRole("link", { name: route.link, exact: true }).click();
      await expect(page).toHaveURL("http://localhost:5173" + route.destination);
      await expect(page.locator("main h1")).toBeVisible();
      if (persisted)
        await expect(page.locator("#root")).toContainText(
          state.workspaces[0].name,
        );

      await page.goto("http://localhost:5173" + route.path);
      await page.reload();
      await expect(
        page.getByRole("heading", { name: route.heading, exact: true }),
      ).toBeVisible();
      await page.waitForLoadState("networkidle");
      if (persisted)
        expect(
          await page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY),
        ).toBe(saved);
      expect(failures).toEqual([]);
    }
  });
}
