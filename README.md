# NicheGen

A complete local frontend for a social media SaaS: a static marketing site, customer workspace and admin panel. It includes all 19 public tools, seven use cases, content editors, publishing review, calendar, campaigns, AI previews, billing and operational screens.

Everything runs with fictional data. No API keys or paid accounts are needed. Authentication, AI, publishing, payments, email, scraping and account provisioning remain unconnected.

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
npm install
npm run dev
```

- Marketing: http://localhost:3000
- Customer demo: http://localhost:5173/app
- Admin demo: http://localhost:5173/admin
- Sign-in preview: http://localhost:5173/sign-in

Keep both applications running and use `localhost` consistently. Ports 3000 and 5173 must be available. No `.env` file is required. For a reproducible clean install, use `npm ci` with the included lockfile.

## Review the demo

The **Demo controls** button switches review states, workspace roles, trial/plan states and destination outcomes. **Reset demo data** restores the deterministic baseline. Workspace selection is in the sidebar. Admin access is explicitly available through demo controls and the URL above; this is demonstration navigation, not a security boundary.

Try Inspiration → save a reference → create an original draft → choose owned media → save → review destinations → preview schedule → Calendar. Admin moderation, subscription changes, feedback replies, credits and content operations update the same local records.

The fixed demo clock is **September 6, 2026, 12:00 UTC**. Choose later scheduling dates. Uploaded files use temporary object URLs: metadata persists, but previews expire on refresh. No passwords, tokens, provider secrets or uploaded media bytes enter localStorage.

Marketing release pages synchronize a whitelist of public records from the dashboard through a localhost-only iframe handshake. Private workspace data and operator history are excluded. Without the dashboard, marketing uses its bundled fictional baseline.

## Verify and preview production output

```sh
npm run check          # TypeScript, ESLint and 7 local workflow tests
npm run test:dev       # Vite boot, navigation and refresh on port 5173
npm run build          # Next.js static export + Vite production build
npm run preview        # Serve the built files on the same local ports
npm run test:browser   # Chrome route, responsive and workflow checks
```

Stop `npm run dev` before starting `npm run preview`. Browser tests use an installed Google Chrome; if no server is running, they start the development apps automatically. Screenshots are written to `docs/screenshots/`; failures retain traces in `test-results/` and a report in `playwright-report/`.

Run `npm run test:dev` against the development dashboard before handing off a running `npm run dev` session. This focused check requires Vite's client script, visibly rendered customer/admin content, working navigation and refresh, and unchanged saved demo records. It cannot pass against a static preview. It starts the dashboard if port 5173 is available; stop any static preview on that port first.

If a development page is blank and the console shows `504 (Outdated Optimize Dep)` for React imports, inspect the Vite terminal and dependency files. A running server whose generated `apps/dashboard/node_modules/.vite/deps` files have disappeared must be restarted: stop the root `npm run dev` process with Ctrl+C and run `npm run dev` again. This rebuilds the dependency cache without clearing browser data. Do not delete that cache while Vite is running. See the [diagnosis](docs/dashboard-blank-page-fix.md) for the reproduced incident.

Static outputs are `apps/marketing/out` and `apps/dashboard/dist`. The dashboard includes a `_redirects` SPA fallback for a compatible static host. No deployment has been performed. Cross-app origins are local review defaults in `packages/product-config/src/index.ts`; configure final public origins before any deployment.

## Code and documentation

- Public features: `apps/marketing/src/features/`; thin Next.js routes: `apps/marketing/src/app/`.
- Customer/admin features: `apps/dashboard/src/features/`; route composition: `apps/dashboard/src/app/routes/`.
- Shared visual primitives, Geist and Lucide: `packages/ui/`.
- Illustrative plans and availability: `packages/product-config/`.
- Typed deterministic records, local persistence and public projection: `packages/demo-data/`.

[Implementation status](IMPLEMENTATION_STATUS.md) · [Verification](docs/ui-verification.md) · [Coverage](docs/requirements-coverage.md) · [Feature index](docs/feature-index.md) · [UI decisions](docs/ui-decisions.md) · [Backend integration plan](docs/integrations.md).

The original [requirements.md](requirements.md) is unchanged. Frontend implementation does not mark any product feature production-ready. Legal pages, prices, support/community links, provider capabilities and release schedules are explicitly draft or illustrative.
