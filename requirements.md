# NicheGen — Product and UI Requirements

Version: 1.0  
Date: 2026-09-06  
Implementation environment: Codex in VS Code  
Current deliverable: landing website, customer dashboard, and admin panel UI  
First live product milestone: viral-content inspiration library and authorized social publishing

## 1. Instructions to Codex

Read this entire file before implementation. Treat it as the product specification. Implement in the sequence in Section 17 and track completion by requirement ID. Do not silently remove later-product screens because their backend is deferred.

The immediate assignment is a complete, polished, responsive frontend prototype. All required routes must have purpose-built content and meaningful interactions. Build the landing website first, then the customer dashboard, then the admin panel. Core integrations come after those UI milestones.

During the UI phase:

- Use typed, deterministic fixture data and local state; the application must run without API keys, paid accounts, or a backend.
- Do not call paid generation, scraping, publishing, payment, email, or account-provisioning services.
- Do not describe a simulated payment, connection, scrape, generation, or publication as a real successful external action.
- Every major module must have a usable demo workflow, not merely a title and a Coming soon banner.
- Use a visible but unobtrusive Demo mode indicator. Buttons that simulate external actions must use labels such as Preview schedule or Simulate generation, or make their demo nature explicit in the enclosing panel.
- Keep a separate production availability map. Later modules can be previewable in demo while marked Planned or unavailable in a real customer release.
- Never require a production secret to preview UI. Never use localStorage as production authentication or authorization.
- Inspect the existing repository before choosing packages or overwriting files. Preserve existing useful work and do not migrate stacks without a concrete need.
- Build the requested screens in sensible batches. Complete each batch's checks and report the next batch; do not treat one attractive homepage as completion of the whole assignment.
- Do not buy services, provision paid resources, or publish publicly as part of UI implementation unless separately requested.

If local screenshot files are unavailable, use the reference observations in Section 5. Missing screenshots do not block implementation.

## 2. Product definition

NicheGen helps creators, marketers, app founders, e-commerce brands, and agencies discover relevant social-content patterns, organize their own content, and publish consistently. The long-term product includes brand-aware suggestions, editing, AI media creation, influencers, campaigns, analytics, managed accounts, and developer access.

The first real workflow is:

1. Create a workspace and choose niches.
2. Browse a shared collection of relevant public-content references.
3. Filter, inspect, bookmark, and organize inspiration.
4. Upload original or licensed images/videos and write a caption.
5. Connect an eligible social account and approve platform-specific publication settings.
6. Schedule, publish, and inspect post status.

Inspiration content and publishable assets are different records. A saved social reference does not automatically become a licensed asset or a repost. The initial product does not generate videos. Customers may upload their own videos for publishing.

### 2.1 Evidence and scope boundary

Feature coverage means all capabilities identified in the public Fastlane investigation and the supplied screenshots, plus the operational screens NicheGen needs. It does not mean access to Fastlane's private repository or a guarantee that every experimental route found in a bundle is a released feature.

- Screenshot-confirmed: workspace sidebar, trial/upgrade strip, listed customer navigation, warmed-account offer layout, account quantity control, help affordances.
- Publicly described or observed in delivered frontend: content suggestions, inspiration, formats/editors, campaigns, AI Studio, influencers, assets, analytics, settings, API/MCP, and admin families.
- NicheGen recommendations: exact routes, visual tokens, role model, backend schema, ingestion/ranking details, mock fixtures, and acceptance tests below.
- Unverified Fastlane internals: original scraper provider, text LLM, renderer, complete admin UX, provider contracts, and ranking formula.

Use original NicheGen branding, wording, and visual assets. Do not import competitor testimonials, business metrics, customer logos, trial deadlines, or service guarantees as NicheGen facts.

## 3. Delivery phases and availability

| Phase | Scope | Integration state |
|---|---|---|
| UI-A | Design system, public landing website, tool directory, pricing layout, authentication/onboarding screens | Fixture data only |
| UI-B | All customer dashboard modules in Section 8 | Interactive local demo |
| UI-C | All admin modules in Section 10 | Interactive local demo |
| Core-1 | Clerk identity, Convex authorization/data, Apify ingestion, shared inspiration, R2 uploads, direct Instagram publishing, calendar, basic billing/admin | Real integrations, only supported features live |
| Core-2 | TikTok and YouTube publishing, richer metrics, additional ingestion coverage, campaign scheduling of existing media | Platform permissions and reviews required |
| Expansion | Brand scan/AI suggestions, all content formats/editors, AI Studio, influencers, AI campaigns, managed accounts, affiliates, REST/MCP | Enabled incrementally after validation |

All expansion modules require full UI coverage now. Only their external computation/fulfillment is deferred. Do not use this staging as permission to omit their forms, details, empty states, or demo flows.

### 3.1 State taxonomy

Keep these meanings distinct:

- Demo: fixtures/local simulation, no real service side effects.
- Planned: NicheGen has not launched the capability.
- Available: live capability supported by the configured integration.
- Upgrade required: capability is live but not included in the current customer's plan.
- Connection required: capability is live but requires account authorization.
- Temporarily unavailable: released capability is affected by an outage or provider issue.

A lock icon must have an accessible explanation. Never send users to a paid upgrade to unlock a feature that has not actually launched.

## 4. Technology and implementation constraints

This file adopts the latest budget-conscious direction from the conversation. It supersedes earlier suggestions to pay for Vercel Pro, Convex Pro, Meilisearch, or Ayrshare at launch.

| Concern | Decision |
|---|---|
| Language | TypeScript in frontend and backend integration code |
| Customer/admin frontend | React + Vite; one shared application with customer and admin layouts |
| Marketing frontend | Next.js static export for landing/SEO pages; keep dynamic business logic in the backend |
| Routing | Appropriate routing in each app; React Router is suitable for the Vite app |
| Styling | Shared CSS design tokens; Tailwind CSS if useful/existing; accessible component primitives |
| UI components | Reuse a small accessible set; shadcn/ui/Radix is an acceptable choice, not a required extra framework |
| Icons | One consistent outline icon family, such as Lucide |
| Charts | Small SVG/CSS charts or one chart library if needed; avoid a dependency for each chart |
| Hosting target | Cloudflare Pages for static builds; SPA route fallback must support direct dashboard URLs |
| Real backend/data | Convex, introduced in Core-1 |
| Real authentication | Clerk, introduced in Core-1; do not add Firebase Auth in parallel |
| Storage/delivery | R2 plus a minimal Worker where needed |
| Scraping/data acquisition | Apify API; source/provider configuration owned by admin |
| Initial search | Convex indexes/search; Meilisearch deferred until a measured need |
| Publishing | Direct official social APIs; no Ayrshare dependency |
| Payments | Lemon Squeezy; no Stripe or Clerk Billing implementation |
| Optional text AI | DeepSeek, only for future tagging/copy/suggestions; not a scraper or publisher |
| Later media AI | Evaluate the observed Higgsfield/fal.ai/PixVerse/BytePlus families; exact models configured when integration begins |
| Product analytics | PostHog when live; demo analytics remain synthetic |
| Version control | Git; readable commits per completed milestone |

A small package-manager workspace is sufficient: `apps/web` for marketing, `apps/app` for customer/admin, and a shared UI/token package only when actually consumed by both. Do not create empty microservices or generic plugin frameworks. Scaffold `convex` and media/integration services when their implementation phase begins.

If there is already a working frontend in the repository, adapt to it rather than doing a gratuitous rewrite. Document any concrete conflict with these decisions.

## 5. Visual direction from the screenshots

The screenshots show the same warmed-account screen with different sidebar scroll/hover positions. They do not show the actual Influencers or Content page bodies. Treat the browser URL and visible page body as the active destination; only one sidebar item may be active in NicheGen.

Observed reference characteristics:

- Light, understated application background with near-black headings and muted gray supporting text.
- Full-height left sidebar with workspace name/logo at the top, outline icons, readable labels, and softly rounded selected/hover states.
- Separate scrolling for a long sidebar; settings near the bottom, always reachable.
- Thin peach/orange trial strip at the top of the content area, with upgrade action on the right.
- Large centered title and restrained description on the warmed-account page.
- Centered purchase/quote card, thin multicolor border, account price at left and quantity field at right.
- Checklist of service capabilities; small contextual help and bottom-right support affordance.

Do not reproduce browser chrome, the macOS dock, Orbit Labbs identity, Fastlane logo, or accidental sidebar hover artifacts.

### 5.1 NicheGen design tokens

These are proposed NicheGen tokens, not measured Fastlane source values:

| Token | Value/direction |
|---|---|
| Page background | `#F8FAFC` |
| Surface | `#FFFFFF` |
| Primary text | `#0F172A` |
| Secondary text | `#64748B` |
| Border | `#E2E8F0` |
| Primary accent | Orange `#F97316`; use darker orange for small text on light backgrounds |
| Primary action | Near-black fill, white label |
| Accent surface | Pale orange `#FFF7ED` |
| Success/warning/error | Accessible green/amber/red with text/icon labels |
| Typeface | Geist or a comparable readable sans-serif; self-host/font fallback supported |
| Spacing | 4/8/12/16/24/32/48/64 px scale |
| Radius | 8–12 px controls, 12–16 px cards, rounded nav where appropriate |
| Sidebar | About 264 px expanded and 72 px collapsed on desktop |
| App headings | Generally 28–36 px; special marketing/offer title can be larger |
| Motion | Short 120–200 ms transitions; respect reduced-motion settings |

Use the gradient treatment sparingly on the warmed-account offer or one feature highlight. Avoid decorative gradients across ordinary dashboard cards. Financial/operational tables need compact, legible spacing; media discovery needs generous previews.

### 5.2 Responsive/accessibility requirements

- Verify at approximately 375, 768, 1024, and 1440 px widths.
- Desktop sidebar collapses; mobile uses an accessible drawer and compact top bar.
- Calendar defaults to an agenda view on narrow screens. Tables scroll inside their own region or use a meaningful card alternative.
- No horizontal page overflow, clipped dialogs, or hidden primary actions at mobile widths.
- Keyboard navigation, visible focus, semantic headings/forms, accessible labels, contrast, focus trapping/restoration, and Escape-to-close behavior are required.
- Tooltips must work on focus, not only hover. Do not communicate state only by color.
- Respect reduced motion. Do not autoplay audible media or load every video in a grid at once.

## 6. Shared UI and interaction rules

### 6.1 Required components

Build reusable Button, IconButton, Input, Textarea, Select, Checkbox, Tabs, Badge, Tooltip, Dialog, Drawer, Toast, Alert, EmptyState, Skeleton, Pagination, MediaCard, FileUpload, DataTable, StatCard, DateRange, WorkspaceSwitcher, and Plan/AvailabilityNotice components as actually needed.

Every data-driven page must support loading, populated, empty, filtered-no-results, and error/retry states. Add permission/plan/provider states where relevant. Use shared primitives without making every page look like the same table.

### 6.2 Mock behavior

- Use one central fixture dataset and predictable timestamps. A demo clock may anchor relative dates; never show a fictitious urgency countdown as a real customer deadline.
- Filters and sorting change displayed records. Search searches the fixture records. Pagination operates on actual filtered data.
- Create/edit/delete actions mutate local state and update related views. Destructive operations ask for confirmation.
- Persist only appropriate non-sensitive mock settings, drafts, and bookmarks locally. Provide Reset demo data.
- Use object URLs for temporary file previews; revoke them when no longer needed. Do not put uploaded media bytes, credentials, or tokens in localStorage.
- A completed demo scheduling action must appear in Calendar, Content, and Home consistently. Deleting an asset referenced by content requires an explicit warning/resolution.
- External unconfigured community/support links show a useful explanation; no `href="#"` dead buttons or redirects to Fastlane accounts.
- Fixture identity/status switches live in a developer demo control, not the customer production UI. Demo admin access is not a security model.

### 6.3 Fixtures

Create fictional NicheGen workspaces/brands and synthetic metrics. Seed at least 24 inspiration entries across three niches and two source platforms; 12 content records; 12 media assets; several campaigns, influencers, accounts, billing histories, feedback tickets, and failed jobs. Include long captions, missing metrics, unavailable previews, no-connection states, and near-limit usage. Use original/local placeholder artwork or permitted sample media, not competitor assets.

Search/filter results and detail screens must refer to the same records. Mark demo metrics clearly and handle missing measurements as unavailable rather than zero.

## 7. Public website requirements

### 7.1 Landing page — WEB-01 (`/`)

Build a complete, polished page with:

1. Responsive header: NicheGen mark, Product/Features, Tools, Pricing, Resources, Sign in, primary CTA.
2. Hero: original clear message focused on finding content inspiration and planning publication; primary Start/Explore action and secondary View demo.
3. Realistic dashboard/product preview built from NicheGen UI, with a coherent path into demo.
4. Core benefits: niche discovery, saved inspiration, calendar, connected accounts, publishing visibility.
5. How it works: discover → organize/upload → approve/schedule → measure.
6. Media examples by format, with synthetic/example labels where needed.
7. Full feature overview: discovery, suggestions, editors, automations, AI Studio, influencers, analytics, managed accounts. Show release availability honestly.
8. Integration section with separate available/planned states for Instagram, TikTok, and YouTube.
9. Managed-account and influencer previews, marked planned until operational.
10. Audience/use-case cards for creators, apps/SaaS, e-commerce, and agencies.
11. Pricing preview linked to the full plan page.
12. FAQ accordion covering sources, account connections, availability, scheduling, credits, cancellation, and content ownership.
13. Final CTA and complete footer: product, tools, resources, developer docs, company/support, privacy/terms.

A testimonial component may exist in the design system, but hide it until real approved testimonials exist; do not seed invented endorsements as customer proof. Do not claim guaranteed virality, guaranteed sales attribution, or immunity from account restrictions.

Acceptance: header/mobile menu, anchors, FAQ, tool navigation, demo entry, sign-in entry, and pricing switch all work; every visible CTA has a defined destination/state.

### 7.2 Public route inventory

| ID | Route | Requirement |
|---|---|---|
| WEB-02 | `/features` | All product modules, screenshots/previews, availability and relevant deep links |
| WEB-03 | `/pricing` | Free/Starter/Growth/Pro comparison layout, interval toggle, limits and FAQ |
| WEB-04 | `/tools` | Searchable/grouped directory for all tool families below |
| WEB-05 | `/use-cases/:slug` | Original pages/presets for mobile apps, SaaS, e-commerce, dropshipping, agencies, TikTok Shop, and UGC advertising |
| WEB-06 | `/resources` | Guides, comparisons, alternatives, reviews, pricing guides, and model explainers directory |
| WEB-07 | `/blog` and `/blog/:slug` | Article listing/detail template; original sample editorial content clearly identified |
| WEB-08 | `/compare/:slug`, `/alternatives/:slug`, `/reviews/:slug` | Shared editorial templates, dated/source-backed comparisons when published |
| WEB-09 | `/pricing-guides/:slug`, `/models/:slug` | Editorial templates; model explainer is not proof of a live integration |
| WEB-10 | `/docs` and `/docs/:slug` | Getting started, integration overview, API/MCP navigation and availability |
| WEB-11 | `/contact`, `/affiliates`, `/careers` | Working informational/form UI; no invented vacancies or live referral claims |
| WEB-12 | `/privacy`, `/terms`, `/data-deletion` | Structured NicheGen policy drafts; review needed before production collection |
| WEB-13 | `/changelog`, `/roadmap`, `/status` | Public release/system information UI sharing demo records with admin |
| WEB-14 | Catch-all | Useful 404 page and return navigation |

All public templates require distinct meaningful content. Avoid publishing hundreds of empty SEO routes. Lists must link only to implemented detail pages or clearly unavailable entries.

### 7.3 Tool directory coverage — WEB-15

All 19 identified reference entry points must have a NicheGen equivalent card and detail page using a shared template. Routes below are proposed NicheGen slugs.

| Group | `/tools/` suffixes | UI behavior |
|---|---|---|
| Calculators | `engagement-rate-calculator`, `tiktok-engagement-calculator`, `instagram-engagement-calculator`, `tiktok-earnings-calculator` | Inputs, explanation, result, reset, validation; browser-side arithmetic |
| AI/creation | `ai-influencer-generator`, `ai-ugc-video-generator`, `ugc-ads`, `tiktok-video-generator`, `slideshow-maker`, `meme-generator`, `hook-generator`, `faceless-video-generator`, `avatar-video-generator`, `instagram-reels-maker` | Format-specific preview/input UI linking to the relevant dashboard module; planned generation labeled |
| Publishing | `tiktok-scheduler`, `social-media-scheduler` | Scheduling explanation, account requirements, calendar preview/demo CTA |
| Accounts | `warmed-accounts`, `aged-accounts-guide`, `followers-guide` | Managed-service preview and educational alternatives; not a followers-sales checkout |

Calculator formulas must be explained. Engagement rate uses an explicitly selected denominator (views or followers) and cannot divide by zero. Earnings estimates use editable assumptions and must not be presented as guaranteed income. Do not invent benchmark statistics.

### 7.4 Pricing configuration — WEB-16

NicheGen prices are not finalized. Put plans in one shared configuration consumed by the website, upgrade page, admin previews, and mock entitlement state. Use Free/Starter/Growth/Pro for layout coverage. If numbers are needed to build the prototype, use clearly labeled illustrative prices, never silently adopt Fastlane's terms as final NicheGen pricing.

Include price, currency, billing interval, annual total where applicable, workspaces, connected accounts, saved content, posting allowance, storage, optional AI credits, and support. Keep available features separate from planned features. No checkout charge in UI phase. Do not display fake urgency or a trial for every visitor.

## 8. Customer application requirements

### 8.1 Shell — APP-00

Use a workspace switcher, collapsible sidebar, contextual page header, optional trial/usage strip, global create/upload action where relevant, notification center, and user menu.

Preserve the reference's navigation coverage in this order: Home, Blitz, Inspiration Library, Automations, AI Studio, Influencers, Content, Library, Calendar, Analytics, Warmed Accounts, Upgrade, Refer & Earn, Brand, Guide, Feedback, Community, Settings. Community can have a Discord icon/link once configured. Settings includes Connections and Developers. An admin link is visible only to a real authorized admin in production, or within clearly labeled demo controls.

On small screens, keep all destinations reachable through the drawer. The active item follows the actual route. Trial/limit strips support trial, paid, free, expired, and near-limit demos without a fabricated live countdown.

### 8.2 Screen specifications

Each row is mandatory UI scope. Core timing indicates when real behavior is expected, not whether the screen is built now.

| ID / route | Required UI and interaction | Real functionality phase |
|---|---|---|
| APP-01 `/sign-in`, `/sign-up`, `/forgot-password` | Email/Google entry designs, validation, loading/error, terms links, demo entry. Local simulation must not claim real account creation. | Core-1 with Clerk |
| APP-02 `/onboarding` | Workspace name, niche, country/timezone, language, goal, website or manual brand info; step navigation, validation, progress, completion. Manual entry works first; website scan has preview/error/fallback states. | Manual Core-1; scan Expansion |
| APP-03 `/app` | Setup checklist, relevant inspiration, upcoming posts, recent content, connected accounts, usage, seven-day demo metrics, useful empty state. | Core-1 |
| APP-04 `/app/blitz` | Brand-aware suggestion queue, format/niche preferences, idea detail, skip/save/edit, previous/next, list alternative to swiping; selecting an idea creates a demo content draft. | Expansion |
| APP-05 `/app/inspiration` | Detailed specification in Section 9: search, filters, media grid, metrics, source, save/collections, detail view. | Core-1 |
| APP-06 `/app/automations` and `/:id` | Campaign list, status/budget/account filters, builder with date range/timezone/frequency/accounts/formats, content review, preview launch, pause/resume/cancel, timeline and failures. | Existing media Core-2; AI Expansion |
| APP-07 `/app/ai-studio` | Image/animation/edit tabs, prompt, optional references, model selector, settings, quote, job queue/history, before/after or output preview, save to Library. Simulate success/failure; never show fake real generation. | Expansion |
| APP-08 `/app/influencers` and `/:id` | Character gallery, search/filter, creation dialog with name/reference/appearance, variations, consistency references, preparation/ready/failed states, linked angles/content/accounts, archive. | Expansion |
| APP-09 `/app/content` and `/:id` | Grid/list of draft/approved/scheduled/published/failed items, format filters, search, detail, edit/duplicate/archive, create from upload/template, bulk selection with meaningful actions. | Uploads Core-1; generators Expansion |
| APP-10 `/app/content/new`, `/app/content/:id/edit` | Format selection and editors defined below; content preview and scheduling handoff. | Basic composer Core-1; full editor Expansion |
| APP-11 `/app/library` | Uploaded/generated/licensed asset tabs, grid/list, folders or tags, upload preview, media metadata, reference usage, rename/delete and pagination. Distinct from external Inspiration. | Uploads Core-1; shared AI/UGC Expansion |
| APP-12 `/app/calendar` | Month/week/agenda modes, account/status filters, timezone, click-to-create, post detail, edit/reschedule/cancel, conflict/validation feedback; drag optional with keyboard/form alternative. | Core-1 |
| APP-13 `/app/analytics` | Date/account/platform/content filters, metric cards/charts, top posts, format comparisons, zero/missing-data handling, export. Traffic comparison identified as correlation. | Basic Core-2; deeper Expansion |
| APP-14 `/app/warmed-accounts` | Quote/configuration card, platform/country/niche/quantity, service information, readiness/order list, detail/status and support; sample totals update correctly. | Expansion |
| APP-15 `/app/upgrade` | Shared plan comparison, interval selection, current plan, limits, optional credits/add-ons, order preview and billing portal affordance. Demo payment never real. | Core-1 for released plans |
| APP-16 `/app/referrals` | Referral-link demo, copy, clicks/conversions/pending/paid rewards, explanation and terms, unavailable states. | Expansion |
| APP-17 `/app/brand` | Brand facts, products/services, audience, tone, language, niches, colors/logo, goals, approved claims, exclusions, content angles; edit/save/revert. | Manual Core-1; AI extraction Expansion |
| APP-18 `/app/guide` and `/:slug` | Searchable quickstart/checklists/articles for connecting accounts, inspiration, uploading, scheduling, billing, planned features. | Core-1 |
| APP-19 `/app/feedback` | Bug/feature/other form, message, optional attachment preview, validation, mock ticket status/list and confirmation; no real external send in demo. | Core-1 |
| APP-20 `/app/settings` | Profile, workspace, membership, notifications, timezone/language, privacy/deletion, billing and usage navigation. | Core-1 |
| APP-21 `/app/settings/connections` | Instagram/TikTok/YouTube connection cards, eligible account info, connection/reconnect/revoke states, account details, scopes explanation, expiry. Distinguish planned integration from disconnected. | Instagram Core-1; others Core-2 |
| APP-22 `/app/settings/billing` | Current subscription, renewal/expiry, invoices, usage, cancellation/resume/portal preview, payment-failed and canceled-but-active states. | Core-1 |
| APP-23 `/app/settings/members` | Owner/admin/editor/viewer list, invitation form, pending/revoked state, role editing and access explanations. | Roles as needed Core-1 |
| APP-24 `/app/settings/developers` | API-key list, create/revoke mock, scope selection, masked values, REST/MCP connection snippets, docs links, usage, unavailable state. | Expansion |
| APP-25 `/app/notifications` | Job/post/account/billing notices, read/unread, relevant record links, empty state. May also be a header drawer. | Core-1 |
| APP-26 `/app/engagement` | Preview of comments/interactions and insights with filters/detail/reply draft; explicitly exploratory because release scope is unverified in the reference. | Backlog only |

### 8.3 Content editors — EDIT-01 through EDIT-05

All editors must expose editable copy, preview, saved/unsaved state, undo/revert where practical, asset selection, draft save, and scheduling handoff. UI previews may compose text/images in browser; full rendering stays deferred.

- EDIT-01 Slideshow: add/remove/reorder slides; edit title/body; choose image/crop/theme/text position; slide navigation; caption; export preview.
- EDIT-02 Wall of text / meme: background asset, text overlay, typography/alignment/position, crop and duration where relevant.
- EDIT-03 Video hook + demo: choose hook, upload/select demo footage, scene order, captions/CTA, simple timeline and duration readout.
- EDIT-04 Green-screen: foreground and background selectors, crop/position/scale, text/audio controls, preview placeholder with accurate missing-asset state.
- EDIT-05 UGC/avatar/faceless: script, character/reference, voice/language when supported, scene list, model/settings, cost preview, simulated preparation/build states.

An inspiration-derived draft retains the source reference but must not silently import third-party media into publishable assets. Existing customer-uploaded content can be scheduled without an AI editor.

### 8.4 Warmed-account screen — OFFER-01

Use the supplied screenshot's visual hierarchy: centered title/description, distinct bordered offer card, unit price/configuration at top, quantity minimum 1, checklist, contextual help and quote summary. Include platform, country and niche selection; monthly service and per-upload charges must be separate. Use configurable illustrative amounts in demo, visibly identified as such. Do not hardcode the screenshot's $100 as NicheGen's actual price.

Add an order list with requested/preparing/ready/paused/failed/canceled examples and a detail panel for lead time/allowance/support. In live Core-1 this feature is Planned, not purchasable. Do not repeat an anti-ban guarantee from the screenshot.

## 9. First core feature: inspiration and publishing UI

### 9.1 Inspiration library — DISC-01

The default view shows a useful media grid, not a blank query box. Support keyword search, platform, niche, format, date/age range, available view range, sort, active filter chips, clear filters, pagination/load more, and saved-only mode.

Each card includes permitted thumbnail/preview, format/platform, concise caption, creator, available metrics, publication age, and a bookmark action. Clicking opens a drawer/detail page with source link, metadata, metric observation time, snapshots if available, collection action, notes, and Create draft inspired by this.

No preview available must show a clean fallback and original link. All counters distinguish unknown from zero. Optional virality labels must explain the heuristic; they are not predictions or guarantees.

DISC-02 Collections: create/rename/delete collection, add/remove bookmarks, counts, empty state, and persistence. Shared source records are separate from workspace-private bookmarks and notes.

DISC-03 Ranking: begin with relevance, popularity, freshness, and engagement where supplied. View velocity requires at least two dated snapshots. Filter/sort calculations must handle absent counters, old posts, and zero denominators.

DISC-04 Cost behavior: browsing/searching the library never initiates a paid scrape per customer. Admin-configured jobs collect shared data; user requests can be queued/limited later. Do not download every referenced video into R2.

### 9.2 Composer and scheduling — POST-01

The composer supports user media upload/selection, caption, destination(s), platform preview, account eligibility notices, time/timezone, draft save, and explicit review. Per-platform fields and validation differ; do not present one universal set of controls as valid everywhere.

POST-02 Demo path: upload/select fixture media → save draft → choose fixture account → approve → schedule locally → see item in Calendar/Home/Content → simulate status update from demo control. The actual Publish button is unavailable without a live integration.

POST-03 Real state model: draft → scheduled → validating → submitting → processing → published. Include canceled, retryable failure, reconnect required, and uncertain/manual review. A timeout after submission requires reconciliation, not immediate blind re-upload.

POST-04 Separate post per destination. One destination succeeding while another fails must be visible. Store external request/post IDs, attempt history and useful errors. Save the exact approved content revision and settings.

POST-05 Implement UTC storage with IANA timezone context, invalid/past time handling, reschedule/cancel, and refresh token/permission checks. Recurrence respects local calendar dates and daylight-saving changes.

POST-06 Instagram goes live first when eligible permissions are approved; TikTok/YouTube remain previewable until separately supported. TikTok user consent, preview/privacy/disclosure controls and audits must be implemented to current platform requirements. Do not promise silent publication solely because OAuth succeeded.

## 10. Admin panel requirements

Admin is a separate layout under `/admin`, sharing design tokens but using denser operational tables. Include a clear Admin label, grouped navigation, search where useful, current operator, audit access, and Back to workspace. The following screens are NicheGen operational requirements based on the public module inventory; they are not a claim that Fastlane's private admin looks identical.

| ID / route | Required UI/actions |
|---|---|
| ADM-01 `/admin` | Overview: customers/workspaces, active subscriptions, ingestion health, posting success/failures, job queue, spend and alerts. Synthetic data labeled. |
| ADM-02 `/admin/users`, `/:id` | Search/filter users, profile, memberships, account state, activity, mock suspend/reactivate with reason and audit event. |
| ADM-03 `/admin/workspaces`, `/:id` | Workspace owner/plan, content/accounts/storage/usage, status, detail tabs and operational history. |
| ADM-04 `/admin/subscriptions` | Plan/status filters, subscription detail, renewal/cancellation/failed-payment states, linked billing account and adjustment preview. |
| ADM-05 `/admin/credits` | Grant/reservation/settlement/release ledger, workspace filters, signed adjustments requiring reason, balance/history. Later AI allowance supported in UI. |
| ADM-06 `/admin/ingestion` | Source list/configuration, niche/creator/hashtag inputs, schedule/limits, run-now simulation, enabled/paused state, run history and dataset/validation errors. |
| ADM-07 `/admin/trending-content` | Source record table/grid, metadata edit, niches/tags, metric timestamps, duplicate/correction flags, publish/hide/remove from library. |
| ADM-08 `/admin/templates` | Format/layout configuration, visual description, preview, matching asset references, tags, visibility and versions. |
| ADM-09 `/admin/media` | UGC/background/video/image/audio/green-screen categories, provenance/license, upload metadata, review, usage and safe deletion. |
| ADM-10 `/admin/media-usage` | Most-used/unused assets, reuse counts, linked content, quality flags. |
| ADM-11 `/admin/zero-view-media` | Posts/assets with available zero-view measurements, age/source filters, drilldown; unavailable data excluded from zero counts. |
| ADM-12 `/admin/jobs` | Ingestion/generation/render/publishing job tabs, state filters, attempts, costs, timings, input/output references, retry/cancel simulation. |
| ADM-13 `/admin/publishing` | Destination queue, failed/uncertain posts, expired connections, per-account errors, reconciliation action, pause controls. |
| ADM-14 `/admin/providers` | Provider/model configuration previews, enabled/disabled flags, capability/credit quote fields, errors/concurrency/spend. Show secret-configured status; no secret display. |
| ADM-15 `/admin/base-characters` | Curated character gallery, metadata, permitted references, preview, visibility and related influencers. |
| ADM-16 `/admin/knowledge` | Retrieval/RAG entries, draft/published state, edit/version, mock indexing status, brand/company context audit. |
| ADM-17 `/admin/copilot` | Demo conversation thread list/detail, workspace filters, feedback; real support access must later be restricted/audited. |
| ADM-18 `/admin/warmed-accounts` | Orders, requested geography/niche, provider reference, provisioning/readiness, upload allowance, incidents and cancellation preview. |
| ADM-19 `/admin/feedback` | Ticket inbox, severity/category/status, detail, assignment and response draft; no external sends in mock mode. |
| ADM-20 `/admin/referrals` | Affiliate/referral records, conversions, pending/approved/reversed rewards and payout status. |
| ADM-21 `/admin/content-ops` | Roadmap, changelog, status incidents, guides and notices editor with preview/publish simulation. |
| ADM-22 `/admin/release-ops` | Release activity and playbook/doctrine proposals with owner/status/history; reference parity backlog, not required operational complexity for Core-1. |
| ADM-23 `/admin/audit` | Actor/action/target/time/reason/result records, filters and detail; immutable in production. |
| ADM-24 `/admin/settings` | Plan/availability previews, quotas, application notices, operator roles, integration configuration status and maintenance controls. |

All list pages need realistic populated/empty/error/filter states and working row-to-detail navigation. Mock modifications should update corresponding customer fixtures where meaningful, such as hiding inspiration or changing a plan preview.

Privileged production actions must never rely on route visibility. Do not implement a universal customer impersonation shortcut. If later justified, support access needs explicit authorization, constrained permissions and an audit trail.

## 11. Roles and data ownership

| Role | Scope |
|---|---|
| Visitor | Public website and explicit public demo only |
| Workspace owner | Brand/workspace management, billing, members, connections, content and posting |
| Workspace admin | Operational workspace settings/content; billing ownership changes reserved for owner |
| Editor | Draft/edit content, save inspiration, schedule where owner grants publishing permission |
| Viewer | Read permitted workspace data; no edits, billing, connections, or publishing |
| Platform admin | Authorized cross-workspace operations with audit records |

Implement UI permission states now and server checks in Core-1. Every private query/mutation/action must independently enforce role and workspace membership. Global trend sources can be shared; customer content, connections, billing, notes and media stay private.

A billing account may own multiple workspaces. A subscription is not duplicated per workspace merely because a plan allows several brands. Keep plan membership, feature release state, and user permission checks separate.

## 12. Minimum data contracts

Define only the typed records required to drive current screens. Use stable IDs, ISO timestamps or consistently documented epoch values, integer money in minor units, and explicit enums. The table is a conceptual model, not an instruction to create a separate database table for every label immediately.

| Entity | Minimum conceptual fields |
|---|---|
| User / membership | ID, display name, avatar, auth subject later, workspace/billing account, role |
| Workspace / brand | ID, owner/billing account, name, niche, timezone, language, manual brand facts/assets |
| Trend | ID, platform/post ID, source URL, caption, creator, niches, format, timestamps, preview, provenance, visibility |
| TrendMetricSnapshot | Trend ID, observed time, nullable counters, source/run |
| Collection / bookmark | Workspace/user, title, trend IDs, private note |
| Asset | Workspace, kind, object/preview reference, MIME, bytes, dimensions/duration, license/provenance, lifecycle |
| Content | Workspace, format, caption, assets, scene/slide manifest, revision, status, inspiration reference |
| Connection | Workspace, platform/account ID, display data, status, scopes, expiry; encrypted credentials server-side only |
| ScheduledPost | Workspace, destination, approved revision, UTC time/timezone, platform fields, state, external IDs, attempts |
| Campaign | Workspace, date range, accounts, slots, existing-content selection or generation settings, budget, approval, state |
| Job | Kind, workspace where applicable, status, idempotency key, provider request ID, attempts, quote/cost, error |
| Subscription / plan | Billing account, variant IDs later, status/dates, interval, release-aware entitlement limits |
| Usage / credits | Billing account, unit, grant/reservation/settlement/adjustment, source/reason, period, job |
| Influencer | Workspace, references, appearance metadata, status, related content/accounts |
| ManagedAccountOrder | Workspace, provider, platform/country/niche, quantity, price breakdown, state, allowance |
| Feedback / notification | Workspace/user, type, text, related resource, state/timestamps |
| IngestionSource / run | Provider, allowed inputs, schedule, budget/limits, run ID/state/counts/cost/errors |
| API key / audit | Key hash and scope later; actor/action/target/reason/result/time |

Use separate lifecycle fields where content creation, generation, approval, scheduling, and external publication would otherwise conflict. Mock records must demonstrate these distinctions.

## 13. Backend implementation requirements for later phases

These requirements guide the transition after UI is complete. They are not permission to integrate providers during UI-A/B/C.

### CORE-01: Shared ingestion

Apify runs are triggered by admin-configured schedules/limits. Persist run IDs; process completion through authenticated/validated callbacks or server-side verification; normalize and deduplicate records transactionally. Browsing does not trigger scraping. Collection budgets account for refreshes, duplicates, filters and optional events. Store source provenance and removal state; avoid copying complete external media without the required rights.

### CORE-02: Reliable publishing

Use official APIs with OAuth state binding, required permissions, token encryption/refresh/revocation, media validation, server-side membership/plan checks, transactional job claims, bounded retries, and status reconciliation. Late/duplicate callbacks cannot move a terminal published record backward. Platform-specific fields must follow current docs at implementation time. No success state without external confirmation sufficient for that platform.

### CORE-03: Billing

Lemon Squeezy checkout is created server-side with authorized billing-account linkage. Verify raw-body webhook signatures, record receipts, deduplicate and handle out-of-order events. Do not unlock entitlements from a return URL. Support paid-through cancellation, failed payment, expiry, renewals, refunds, and explicit annual allowance behavior. Production plans require owner-supplied final pricing before activation; UI can use illustrative fixtures.

### CORE-04: Uploads and retention

Authorize each upload, bound size/type, allocate a workspace key, issue limited upload access, verify object metadata and finalize. Customer-private media is not globally public. Publishing delivery URLs must remain usable for platform processing, with appropriate access and expiration. Define deletion/retention policies and resolve references before deleting used assets.

### CORE-05: AI expansion

DeepSeek may classify supplied metadata or draft copy; it does not retrieve real social metrics or publish by itself. Later image/video providers use explicit settings, quotes, async jobs and output validation. Reserve/settle/release credits exactly once; track provider cost even on a customer refund. Stop at configured limits and expose cancellation/recovery states.

### CORE-06: API/MCP expansion

REST and MCP call the same authorized operations as the UI. Use hashed/revocable scoped API keys, pagination, rate limits and idempotency. Long operations return job IDs. Neither interface bypasses publication consent, account eligibility, credits, or workspace restrictions.

## 14. Cost and scope constraints

UI-A/B/C must incur no required paid-service usage. Fonts/icons/fixtures and builds must work locally. No paid AI assets or scraping needed to create the prototype.

For Core-1, target the previously discussed small-pilot envelope of approximately $25–$50/month, not a guaranteed maximum. Use free tiers where appropriate, bounded ingestion, customer media limits and spend alerts. Recheck current provider pricing before enabling billing. Do not hardcode vendor prices from this document into production.

Defer Meilisearch, Ayrshare, generation providers, paid affiliate services, global real-time scraping, and managed-account operations until justified. Their UI remains covered as specified. Preserve one shared inspiration dataset; private customer work remains separately scoped.

No AI foundation-model training, Kubernetes, event-bus platform, custom auth, custom payment processor, or browser-based password automation is required.

## 15. Quality and validation

### 15.1 Required UI acceptance

- Every listed route resolves on direct navigation/refresh and has a useful back/404 path.
- Header/sidebar active state is correct and singular; collapsed and mobile navigation work.
- No dead primary buttons or generic placeholder-only major modules.
- All fixtures and mutations are consistent across related screens.
- Demo actions cannot contact live providers or send real messages.
- Search/filter/sort/reset, create/edit/delete, dialogs, upload previews, plan toggle, calendar reschedule, and workspace switch work.
- Loading, empty, error, unavailable, permission, and limit states are reviewable through demo controls.
- Keyboard and mobile flows work; media grids load responsibly; no unhandled console errors.
- Marketing copy and prices do not misrepresent planned features, sample metrics, trial status, or live integrations.

### 15.2 Verification strategy

Use TypeScript checking, linting if configured, and production builds for both frontends. Maintain a short route/requirement checklist and take screenshots at key widths for Landing, Inspiration, Calendar, Warmed Accounts, and Admin Ingestion.

Use a small number of meaningful interaction checks, preferably with an existing browser test tool: bookmark/filter persistence; draft-to-calendar state; admin hide-to-library visibility; direct route refresh; and mobile navigation/dialog keyboard behavior. Do not add exhaustive tests for decorative styling or tests that merely restate the implementation.

Before Core-1 production, add focused tests for cross-workspace access, forged OAuth state, duplicate/out-of-order billing events, concurrent quota reservations, invalid uploads, ambiguous posting timeouts, token revocation, timezone transitions, and budget enforcement. Trial/demo guards must not be used as production access control.

## 16. Feature coverage checklist

Use this matrix during review. A check means the UI requirements and applicable interaction states are implemented, not that future integrations are live.

| Reference feature family | Required NicheGen coverage |
|---|---|
| Landing/acquisition | WEB-01 through WEB-16; homepage, pricing, 19 tools, use cases, editorial/docs/company routes |
| Signup and brand setup | APP-01/02/17 |
| Workspace/trial/upgrade shell | APP-00/15/20/22/23 |
| Blitz and angles | APP-04/17 |
| Inspiration search/remix references | APP-05; DISC-01 through DISC-04 |
| Campaign automation | APP-06; POST-01 through POST-06 |
| AI Studio generation/editing/animation | APP-07; CORE-05 |
| Persistent influencers and base characters | APP-08; ADM-15 |
| Four base content formats and UGC/avatar presets | APP-09/10; EDIT-01 through EDIT-05 |
| Uploaded/shared media, audio and UGC library | APP-11; ADM-09/10 |
| Calendar and direct publishing | APP-12/21; POST-01 through POST-06 |
| Social analytics and traffic comparison | APP-13; ADM-01/11 |
| Warmed accounts | APP-14; OFFER-01; ADM-18 |
| Plans/allowances/credits/billing | WEB-03/16; APP-15/22; ADM-04/05 |
| Referral/affiliate | WEB-11; APP-16; ADM-20 |
| Guide/feedback/community | APP-18/19; APP-00 community; ADM-19/21 |
| REST API/MCP/developer access | WEB-10; APP-24; CORE-06 |
| Notifications and account health | APP-25; ADM-12/13 |
| Users/companies/operations | ADM-02/03/06/07/08/12/13/14/24 |
| Copilot/RAG/knowledge | ADM-16/17 |
| Media quality/zero-view diagnostics | ADM-10/11 |
| Roadmap/status/changelog/release playbooks | WEB-13; ADM-21/22 |
| Experimental engagement references | APP-26 as exploratory preview; not marketed as confirmed parity |

LinkedIn/Reddit callback references and newer experimental surfaces were found in the original investigation but not verified as released offerings. Keep these in a documented backlog; do not advertise them as working integrations. Unknown private features cannot be specified as recovered facts.

## 17. Implementation sequence and completion gates

### UI-A1: Foundation and design system

Inspect repository; establish route/config conventions; implement tokens, shared primitives, demo fixtures and responsive shell. Gate: app and marketing builds run, no required external keys, sidebar/mobile interactions work.

### UI-A2: Landing website

Implement WEB-01 first, then public templates/directory, calculators, pricing, auth/onboarding entry screens. Gate: complete responsive landing page, meaningful tool/detail routes, no invented proof or broken CTAs.

### UI-B1: First-product dashboard

Implement Home, Inspiration/Collections, Content/basic composer, Library, Connections, Calendar, Brand, Upgrade/Billing, Settings, Guide/Feedback. Gate: a coherent local browse → save → upload/draft → approve/schedule → inspect calendar flow with all relevant states.

### UI-B2: Remaining customer coverage

Implement Blitz, full content editor previews, Automations, AI Studio, Influencers, Analytics, Warmed Accounts, Referrals, Developers, Notifications, exploratory Engagement. Gate: every module has purpose-built forms/detail views and meaningful simulation; future actions are labeled.

### UI-C: Admin panel

Implement overview and Core-1 operations first, then all remaining admin families. Gate: list/detail/edit flows work; fixture changes propagate; privileged operations require mock confirmations/reasons and produce demo audit entries.

### UI-QA: Reviewable frontend handoff

Complete route/coverage matrix, responsive checks, accessibility fixes, fixtures, demo reset, README and environment example documentation. Report what is demo and what remains unimplemented. Gate: user can review the complete website, customer UI and admin UI without credentials.

### Core-1 and beyond

After the UI milestone, implement real auth/data, ingestion, media, one approved posting route, billing and operational checks in that order. Disable live production demo shortcuts. Final vendor credentials, prices, platform approvals and service fulfillment details are resolved when those integrations are being activated; they must not block frontend progress.

## 18. Expected repository deliverables from Codex

- Complete marketing/customer/admin UI source with the route coverage above.
- Shared design tokens and reusable primitives; no duplicate inconsistent plan/availability definitions.
- Typed fixture data, connected local interactions and a reset mechanism.
- README with verified install/dev/build/check commands and exact local entry URLs.
- `.env.example` containing names/descriptions only for actually required configuration; no secrets or invented credentials.
- A short `IMPLEMENTATION_STATUS.md` tracking requirement IDs, demo completion, live integration status and genuine blockers.
- Focused checks and representative responsive screenshots from UI QA.
- Clear final handoff stating which milestones passed and which core features remain simulated.

Do not claim that core integrations are finished because their mock UI works. Do not leave the whole product as screenshots or a single static HTML mockup.

## 19. First prompt to use with Codex

> Read requirements.md completely, inspect this repository, and implement UI-A1 and UI-A2 for NicheGen. Build a polished responsive landing website and the shared design system, using the stated budget-conscious stack and original NicheGen branding. Use local fixture data and no live external services. Establish the customer/admin route shells without pretending those modules are complete. Follow the screenshot-derived visual direction, implement real local interactions for the public pages, and verify builds plus mobile/desktop behavior. Update IMPLEMENTATION_STATUS.md by requirement ID. Do not begin backend integrations yet. After this batch, report completed routes/checks and proceed to the customer-dashboard UI when instructed.

Then request UI-B1, UI-B2 and UI-C in order. The full UI milestone is only complete after the coverage matrix and UI-QA gates pass.

## 20. Reference material

References inform feature coverage and implementation constraints; they are not runtime dependencies. This file is self-contained and does not require another report to be present in VS Code.

- User-supplied screenshots dated 6 September 2026: warmed-account page and complete customer navigation. Geometry and interaction interpretation are documented in Section 5.
- [Fastlane homepage](https://www.usefastlane.ai/) and [tool directory](https://www.usefastlane.ai/tools): public feature/acquisition inventory, checked 6 September 2026.
- [Fastlane developer documentation](https://developers.usefastlane.ai/): content, scheduling, campaign and developer concepts from the earlier investigation.
- [Fastlane application](https://app.usefastlane.ai/): public delivered frontend examined in the earlier technical teardown; private backend unavailable.
- [Cloudflare React deployment](https://developers.cloudflare.com/pages/framework-guides/deploy-a-react-site/) and [static Next.js deployment](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/).
- [Convex with Clerk](https://docs.convex.dev/auth/clerk) and [scheduler guarantees](https://docs.convex.dev/api/interfaces/server.Scheduler).
- [Apify webhooks](https://docs.apify.com/integrations/webhooks), [TikTok scraper](https://apify.com/clockworks/tiktok-scraper), [Instagram scraper](https://apify.com/apify/instagram-scraper).
- [Instagram publishing](https://developers.facebook.com/documentation/instagram-platform/content-publishing), [TikTok sharing requirements](https://developers.tiktok.com/docs/en/content-sharing-guidelines), [YouTube uploads](https://developers.google.com/youtube/v3/docs/videos/insert).
- [Lemon Squeezy signatures](https://docs.lemonsqueezy.com/help/webhooks/signing-requests) and [event types](https://docs.lemonsqueezy.com/help/webhooks/event-types).
- [DeepSeek API](https://api-docs.deepseek.com/): optional future text functionality.

