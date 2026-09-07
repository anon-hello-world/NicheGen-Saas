import { test, expect } from "@playwright/test";
import {
  tools,
  useCases,
  customerNav,
  adminNav,
  formats,
} from "../packages/product-config/src/index";
import { initialState, STORAGE_KEY } from "../packages/demo-data/src/index";
import fs from "node:fs";
const publicRoutes = [
  "/",
  "/features",
  "/pricing",
  "/tools",
  "/resources",
  "/blog",
  "/docs",
  "/contact",
  "/affiliates",
  "/careers",
  "/privacy",
  "/terms",
  "/data-deletion",
  "/changelog",
  "/roadmap",
  "/status",
  ...tools.map((t) => "/tools/" + t.slug),
  ...useCases.map((u) => "/use-cases/" + u[0]),
  "/blog/a-thoughtful-content-week",
  "/blog/references-not-reposts",
  "/compare/planning-vs-publishing",
  "/alternatives/a-simpler-content-workflow",
  "/reviews/nichegen-demo",
  "/pricing-guides/understanding-content-costs",
  "/models/text-and-media-models",
  "/docs/getting-started",
  "/docs/integration-overview",
  "/docs/developer-access",
];
const customerRoutes = [
  ...customerNav.map((n) => n[1]),
  "/app/inspiration?view=collections",
  "/app/content/c1",
  "/app/content/c1/edit",
  "/app/automations/campaign-1",
  "/app/influencers/influencer-1",
  "/app/settings/connections",
  "/app/settings/members",
  "/app/settings/billing",
  "/app/settings/developers",
  "/app/notifications",
  ...[
    "connecting-accounts",
    "finding-inspiration",
    "uploading-media",
    "scheduling-content",
    "billing-and-credits",
    "planned-features",
  ].map((s) => "/app/guide/" + s),
  "/app/engagement",
  "/sign-in",
  "/sign-up",
  "/forgot-password",
  "/onboarding",
  ...formats.map((f) => "/app/content/new?format=" + f.id),
];
const adminRoutes = [
  ...adminNav.map((n) => n[1]),
  "/admin/users/u1",
  "/admin/workspaces/w1",
];
for (const [name, origin, paths] of [
  ["public", "http://localhost:3000", publicRoutes],
  ["customer", "http://localhost:5173", customerRoutes],
  ["admin", "http://localhost:5173", adminRoutes],
] as const) {
  test(`${name}: every specified route loads directly without runtime errors`, async ({
    page,
  }) => {
    test.setTimeout(240000);
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewportSize({ width: 1440, height: 1000 });
    for (const path of paths) {
      const response = await page.goto(origin + path);
      expect(response?.status(), path).toBeLessThan(400);
      await expect(page.locator("h1").first(), path).toBeVisible();
      await expect(
        page.getByText("This view could not be loaded."),
      ).toHaveCount(0);
      expect(errors, path).toEqual([]);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
        `horizontal overflow: ${path}`,
      ).toBe(true);
    }
  });
}
for (const width of [375, 768, 1024, 1440])
  test(`principal routes fit ${width}px and expose working navigation`, async ({
    page,
  }) => {
    test.setTimeout(150000);
    await page.setViewportSize({ width, height: 950 });
    for (const [name, url] of [
      ["marketing", "http://localhost:3000"],
      ["inspiration", "http://localhost:5173/app/inspiration"],
      ["editor", "http://localhost:5173/app/content/c2/edit"],
      ["calendar", "http://localhost:5173/app/calendar"],
      ["admin", "http://localhost:5173/admin/users"],
      ["warmed-accounts", "http://localhost:5173/app/warmed-accounts"],
      ["ingestion", "http://localhost:5173/admin/ingestion"],
      ["home", "http://localhost:5173/app"],
    ]) {
      await page.goto(url);
      await expect(page.locator("h1").first()).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
        `${name} at ${width}`,
      ).toBe(true);
      fs.mkdirSync("docs/screenshots", { recursive: true });
      await page.screenshot({
        path: `docs/screenshots/${name}-${width}.png`,
        fullPage: true,
      });
    }
    if (width === 375) {
      await page
        .getByRole("button", { name: "Open workspace navigation", exact: true })
        .click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page
        .getByRole("dialog")
        .getByRole("link", { name: "Calendar", exact: true })
        .click();
      await expect(page).toHaveURL(/app\/calendar/);
    }
  });

test("save, revise, approve and schedule an owned draft; reschedule and cancel its destination", async ({
  page,
}) => {
  await page.goto("http://localhost:5173/app/content/new?format=slideshow");
  await page
    .getByLabel("Content title", { exact: true })
    .fill("Browser review draft");
  await page
    .getByLabel("Caption", { exact: true })
    .fill("An original caption for local scheduling.");
  await page
    .getByRole("button", { name: "Choose owned media", exact: true })
    .click();
  await page
    .getByRole("dialog")
    .getByText("Three things I stopped doing at work", { exact: true })
    .click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: /Use selected/ })
    .click();
  await page
    .getByRole("button", { name: "Review schedule", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("dialog").getByRole("checkbox").first().check();
  await page.getByLabel("Local date and time").fill("2026-09-25T10:00");
  await page.getByRole("checkbox", { name: /I approve revision/ }).check();
  await page
    .getByRole("button", { name: "Preview schedule", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.goto("http://localhost:5173/app/calendar");
  await page.getByRole("button", { name: "Agenda", exact: true }).click();
  await page
    .getByRole("button", { name: "Browser review draft", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText(
    "An original caption for local scheduling.",
  );
  await page.getByLabel("Reschedule local time").fill("2026-09-26T11:00");
  await page.getByRole("button", { name: "Save new time" }).click();
  await page
    .getByRole("button", { name: "Cancel destination", exact: true })
    .click();
  await page
    .getByRole("dialog")
    .last()
    .getByRole("button", { name: "Confirm", exact: true })
    .click();
  await page.reload();
  await page.getByRole("button", { name: "Agenda", exact: true }).click();
  await expect(
    page.getByRole("row").filter({ hasText: "Browser review draft" }),
  ).toContainText("canceled");
});

test("admin moderation, plan edits and feedback replies update customer data", async ({
  page,
}) => {
  await page.goto("http://localhost:5173/admin/trending-content");
  await page
    .getByRole("button", {
      name: "A calmer way to plan your week",
      exact: true,
    })
    .first()
    .click();
  await page.getByLabel("Library visibility").selectOption("hidden");
  await page
    .getByLabel("Moderation reason")
    .fill("Local review of duplicate fixture");
  await page.getByRole("button", { name: "Save moderation" }).click();
  await page.goto("http://localhost:5173/app/inspiration");
  const state = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)!),
    STORAGE_KEY,
  );
  expect(
    state.trends.find((t: { id: string }) => t.id === "t1").visibility,
  ).toBe("hidden");
  await page.goto("http://localhost:5173/admin/subscriptions");
  await page.getByRole("button", { name: "b1", exact: true }).click();
  await page
    .getByRole("dialog")
    .getByRole("combobox", { name: "Plan", exact: true })
    .selectOption("Pro");
  await page
    .getByLabel("Adjustment reason")
    .fill("Review shared billing plan propagation");
  await page.getByRole("button", { name: "Apply demo adjustment" }).click();
  await page.goto("http://localhost:5173/app/settings/billing");
  await expect(
    page.getByRole("heading", { name: "Pro · monthly" }),
  ).toBeVisible();
  await page.goto("http://localhost:5173/app/feedback");
  await page.getByLabel("Subject").fill("Browser feedback test");
  await page
    .getByLabel("Message", { exact: true })
    .fill("Please explain the scheduling timezone preview.");
  await page.getByRole("button", { name: "Submit demo feedback" }).click();
  await expect(
    page.getByRole("button", { name: "Browser feedback test", exact: true }),
  ).toBeVisible();
  await page.goto("http://localhost:5173/admin/feedback");
  await page
    .getByRole("button", { name: "Browser feedback test", exact: true })
    .click();
  await page
    .getByLabel("Local response draft")
    .fill("Each destination stores UTC with its selected IANA timezone.");
  await page
    .getByRole("dialog")
    .getByRole("combobox", { name: "Status", exact: true })
    .selectOption("resolved");
  await page
    .getByRole("button", { name: "Save triage and local response" })
    .click();
  await page.goto("http://localhost:5173/app/feedback");
  await page
    .getByRole("button", { name: "Browser feedback test", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText(
    "Each destination stores UTC",
  );
});

test("viewer controls, state previews, dialog keyboard focus and reset are usable", async ({
  page,
}) => {
  await page.goto("http://localhost:5173/app/brand");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", {
    name: "Skip to workspace content",
  });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
  const control = page.getByRole("button", {
    name: "Open developer demo controls",
  });
  await control.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(
    await page
      .getByRole("dialog")
      .evaluate((dialog) => dialog.contains(document.activeElement)),
  ).toBe(true);
  await page.getByLabel("Demo workspace role").selectOption("viewer");
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Save brand context" }),
  ).toBeDisabled();
  await control.click();
  await page.getByLabel("Page review state").selectOption("error");
  await page.keyboard.press("Escape");
  await expect(
    page.getByText("The demo data could not be loaded.", { exact: false }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Return to populated demo" }).click();
  await control.click();
  await page
    .getByRole("button", { name: "Reset demo data", exact: true })
    .click();
  await page
    .getByRole("dialog")
    .last()
    .getByRole("button", { name: "Confirm", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Save brand context" }),
  ).toBeEnabled();
  await page.reload();
  const state = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)!),
    STORAGE_KEY,
  );
  expect(state.role).toBe(initialState().role);
});

test("public content bridge only exposes published public records", async ({
  page,
  context,
}) => {
  await page.goto("http://localhost:5173/admin/content-ops");
  await page
    .getByRole("button", {
      name: /A more thoughtful content workflow/,
    })
    .click();
  await page
    .getByLabel("Title", { exact: true })
    .fill("A verified local public update");
  await page
    .getByLabel("Reason for change")
    .fill("Verify the public projection");
  await page.getByRole("button", { name: "Save local change" }).click();
  const publicPage = await context.newPage();
  await publicPage.goto("http://localhost:3000/changelog");
  await expect(
    publicPage.getByRole("heading", { name: "A verified local public update" }),
  ).toBeVisible();
  await expect(
    publicPage.getByText("Connect an eligible social account", { exact: true }),
  ).toHaveCount(0);
});

test("public calculators validate arithmetic, pricing toggles and concept reset work", async ({
  page,
}) => {
  await page.goto("http://localhost:3000/tools/engagement-rate-calculator");
  await page.getByLabel("Likes", { exact: true }).fill("100");
  await page.getByLabel("Comments", { exact: true }).fill("20");
  await page.getByLabel("Shares", { exact: true }).fill("10");
  await page.getByLabel("Saves", { exact: true }).fill("0");
  await page.getByLabel("Views", { exact: true }).fill("1000");
  await page.getByRole("button", { name: "Calculate locally" }).click();
  await expect(page.getByText("13.00%", { exact: true })).toBeVisible();
  await page.getByLabel("Views", { exact: true }).fill("0");
  await page.getByRole("button", { name: "Calculate locally" }).click();
  await expect(page.locator("form").getByRole("alert")).toContainText(
    "greater than zero",
  );
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(page.getByLabel("Likes", { exact: true })).toHaveValue("");
  await page.goto("http://localhost:3000/pricing");
  await page.getByRole("button", { name: "annual", exact: true }).click();
  await expect(
    page.getByText("$490 annual total", { exact: true }),
  ).toBeVisible();
  await page.goto("http://localhost:3000/tools/hook-generator");
  for (const input of await page.locator("form input,form textarea").all())
    await input.fill("A thoughtful daily planning app");
  await page.getByRole("button", { name: "Simulate concept" }).click();
  await expect(
    page.getByText("Illustrative result — no external action", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(
    page.getByText("A place to begin.", { exact: true }),
  ).toBeVisible();
});

test("AI lifecycle records credits and saves only a bundled local asset", async ({
  page,
}) => {
  await page.goto("http://localhost:5173/app/ai-studio");
  await page
    .getByLabel("Your image prompt")
    .fill("Browser concept for a calmer morning");
  await page
    .getByRole("button", { name: "Simulate image", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText("succeeded");
  await page
    .getByRole("button", { name: "Save demo output to Library" })
    .click();
  await page.keyboard.press("Escape");
  await page.goto("http://localhost:5173/app/library");
  await expect(
    page
      .getByText("Image · Browser concept for a calmer mornin", {
        exact: false,
      })
      .first(),
  ).toBeVisible();
  const data = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)!),
    STORAGE_KEY,
  );
  const job = data.jobs.find((j: { prompt: string }) =>
    j.prompt.includes("Browser concept"),
  );
  expect(
    data.ledger.filter(
      (l: { jobId: string; kind: string }) =>
        l.jobId === job.id && l.kind === "settlement",
    ),
  ).toHaveLength(1);
  expect(
    data.assets.find((a: { tags: string }) => a.tags === `job:${job.id}`).src,
  ).toMatch(/^\/media\/concept-/);
});

test("campaign recurrence creates reviewed local slots and cancellation preserves history", async ({
  page,
}) => {
  await page.goto("http://localhost:5173/app/automations");
  await page.getByRole("button", { name: "New campaign", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Campaign name").fill("A considered October");
  await dialog.getByLabel("Start date", { exact: true }).fill("2026-10-01");
  await dialog.getByLabel("End date", { exact: true }).fill("2026-10-03");
  await dialog
    .getByRole("checkbox", { name: "Instagram · connected", exact: true })
    .check();
  await dialog
    .getByRole("checkbox", { name: /A calmer way to plan your week ·/ })
    .check();
  await dialog
    .getByRole("button", { name: "Save campaign", exact: true })
    .click();
  await page.getByRole("checkbox", { name: /I reviewed the content/ }).check();
  await page
    .getByRole("button", { name: "Preview launch", exact: true })
    .click();
  const state = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)!),
    STORAGE_KEY,
  );
  const campaign = state.campaigns.find(
    (c: { title: string }) => c.title === "A considered October",
  );
  expect(
    state.posts.filter(
      (p: { settings: { campaignId: string } }) =>
        p.settings.campaignId === campaign.id,
    ),
  ).toHaveLength(3);
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Confirm", exact: true })
    .click();
  await expect(
    page.getByText("Canceled by demo reviewer", { exact: true }),
  ).toBeVisible();
});

test("local upload persists metadata and expires its session preview", async ({
  page,
}) => {
  await page.goto("http://localhost:5173/app/library");
  await page.getByRole("button", { name: /Upload media/ }).click();
  await page
    .getByRole("dialog")
    .locator('input[type="file"]')
    .setInputFiles({
      name: "Local review illustration.svg",
      mimeType: "image/svg+xml",
      buffer: fs.readFileSync("apps/dashboard/public/media/concept-1.svg"),
    });
  await expect(
    page.getByText("Local review illustration.svg", { exact: true }).first(),
  ).toBeVisible();
  const raw = await page.evaluate(
    (key) => localStorage.getItem(key)!,
    STORAGE_KEY,
  );
  expect(raw).not.toContain("blob:");
  expect(raw).not.toContain("<svg");
  await page.reload();
  await page
    .getByText("Local review illustration.svg", { exact: true })
    .first()
    .click();
  await expect(page.getByRole("dialog")).toContainText(
    "Session preview expired",
  );
});
