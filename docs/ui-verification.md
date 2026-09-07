# Frontend verification

Verified September 7, 2026. The marketing website, customer dashboard and admin panel are implemented as local frontends. No known required UI route remains unimplemented. All real backend integrations remain pending.

Follow-up: the subsequently running Vite dashboard had missing optimized dependency files and displayed blank pages despite the successful static-output checks below. The server cache was regenerated without changing saved data. See [actual diagnosis and the dedicated development regression checks](dashboard-blank-page-fix.md). Production-build verification alone does not establish that a running development server renders correctly.

## Checks and results

| Check | Result | Evidence / scope |
|---|---|---|
| `npm run typecheck` | Passed | Both applications and their imported shared TypeScript contracts. |
| `npm run lint` | Passed | Application, package, test and script sources. |
| `npm test` | 7 passed | [Data workflow tests](../tests/demo.test.ts). |
| `npm run build` | Passed | Next.js static export in `apps/marketing/out`; Vite production output in `apps/dashboard/dist`. |
| `npm run test:browser` | 15 passed | Installed Google Chrome, against both production outputs served by `npm run preview`; [browser suite](../tests/frontend.spec.ts). |
| Responsive review | Passed within the scope below | 32 screenshots across eight principal screens at 375, 768, 1024 and 1440 pixels. |

The browser route checks directly load all finite public pages in the inventory, customer navigation destinations, authentication/onboarding, six guide articles, all eight editor format variants, representative content/campaign/influencer details, every admin navigation destination and user/workspace details. They assert successful responses, visible headings, no page exceptions and no document-level horizontal overflow. Tables scroll inside their containers where needed.

## Workflow coverage

- Create and edit an owned draft, preserve its approved revision, schedule a destination, reschedule it, cancel it and inspect the persisted result. Data tests reject past dates, conflicting slots, missing consent, ineligible connections and incorrect workspace/role access; independently published destinations cannot regress.
- Convert local calendar times with IANA timezone rules; reject skipped and ambiguous daylight-saving times. Configure a three-day campaign, create reviewed local slots and retain cancellation history.
- Moderate inspiration, change a subscription and reply to feedback in admin; verify the corresponding customer data changes. Private bookmarks and collections remain scoped, and referenced assets cannot be deleted.
- Exercise AI quote reservation, success/cancellation/failure accounting and saving a real bundled image to the Library. Credits settle or release once; failed provider-cost fixtures remain recorded.
- Upload a local image, retain metadata across refresh and show that its temporary preview expired. The persisted record contains neither media bytes nor a blob URL. Corrupt or incompatible storage restores deterministic fixtures.
- Edit public content in admin and observe it on marketing through the localhost iframe handshake. The public projection excludes drafts, workspace records, private fields and operator history.
- Validate calculator arithmetic and zero-denominator errors, switch annual pricing and reset simulated tool output.
- Preview a viewer role and error state, recover the populated view, confirm a demo reset and verify persistence. Keyboard checks cover the skip link, dialog focus and Escape dismissal; mobile navigation opens and reaches Calendar.

These checks cover routes and representative meaningful interactions. They do not assert that every individual control or every possible state combination was tested, and they are not a full accessibility certification. Visual inspection covered principal public, customer and admin layouts for hierarchy, readable labels, focus styling, imagery and responsive containment.

## Screenshots

| Screen | 375 px | 768 px | 1024 px | 1440 px |
|---|---|---|---|---|
| Landing page | [View](screenshots/marketing-375.png) | [View](screenshots/marketing-768.png) | [View](screenshots/marketing-1024.png) | [View](screenshots/marketing-1440.png) |
| Customer home | [View](screenshots/home-375.png) | [View](screenshots/home-768.png) | [View](screenshots/home-1024.png) | [View](screenshots/home-1440.png) |
| Inspiration | [View](screenshots/inspiration-375.png) | [View](screenshots/inspiration-768.png) | [View](screenshots/inspiration-1024.png) | [View](screenshots/inspiration-1440.png) |
| Content editor | [View](screenshots/editor-375.png) | [View](screenshots/editor-768.png) | [View](screenshots/editor-1024.png) | [View](screenshots/editor-1440.png) |
| Calendar | [View](screenshots/calendar-375.png) | [View](screenshots/calendar-768.png) | [View](screenshots/calendar-1024.png) | [View](screenshots/calendar-1440.png) |
| Warmed accounts | [View](screenshots/warmed-accounts-375.png) | [View](screenshots/warmed-accounts-768.png) | [View](screenshots/warmed-accounts-1024.png) | [View](screenshots/warmed-accounts-1440.png) |
| Admin users | [View](screenshots/admin-375.png) | [View](screenshots/admin-768.png) | [View](screenshots/admin-1024.png) | [View](screenshots/admin-1440.png) |
| Admin ingestion | [View](screenshots/ingestion-375.png) | [View](screenshots/ingestion-768.png) | [View](screenshots/ingestion-1024.png) | [View](screenshots/ingestion-1440.png) |

## Local review and remaining boundaries

Follow [README setup](../README.md). Both apps must run on their documented localhost origins for the public content bridge. Use **Demo controls** to select review states and **Reset demo data** to restore the baseline. The demo clock is fixed at September 6, 2026, 12:00 UTC.

There are no known unimplemented required UI screens. External behavior is intentionally simulated: authentication, authorization, database persistence, scraping, OAuth, scheduled workers, publishing, payments, live AI, email and account provisioning are pending. Video fixtures are identified posters, not rendered downloads; local uploads have session-only previews. Legal copy, pricing, release timing and editorial examples are draft or illustrative. No deployment occurred.

[Implementation status](../IMPLEMENTATION_STATUS.md), [requirements coverage](requirements-coverage.md) and feature acceptance checklists distinguish implemented UI from backend obligations. The original `requirements.md` was preserved with SHA-256 `846848889e2b0f2dc12defd5d37d3ad8eab693ba351c36c5a4f5edeee25e0a96`.
