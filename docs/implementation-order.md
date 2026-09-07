# Implementation order

UI-A, UI-B and UI-C are implemented. UI-QA evidence is recorded in [verification](ui-verification.md). The latest build request authorized this work and superseded scaffold-only instructions. Core-1, Core-2 and Expansion integrations remain pending.

## UI-A1 — prerequisites for landing

Establish selected package-manager/config/route conventions, shared primitives, canonical fixtures, demo controls and responsive shells. Later gate: both builds run without keys, keyboard/mobile shell works. Foundation is implemented; see current verification results.

- [x] [Central demo record contract](../packages/demo-data/FEATURE.md) — UI-A1
- [x] [Shared design tokens and primitives](../packages/ui/FEATURE.md) — UI-A1
- [x] [Plans and production availability](../packages/product-config/FEATURE.md) — UI-A1
- [x] [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md) — UI-A1
- [x] [Identity, roles and workspace ownership](../apps/dashboard/src/shared/identity-access/FEATURE.md) — UI-A1
- [x] [Customer navigation and workspace shell](../apps/dashboard/src/shared/navigation/FEATURE.md) — UI-A1
- [x] [Future demo data and review controls](../apps/dashboard/src/shared/demo-environment/FEATURE.md) — UI-A1
- [x] [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md) — UI-A1

## UI-A2 — landing first, then public coverage and entry screens

Implement WEB-01 first after its foundation dependencies, then public templates, all nineteen tools/seven use cases, calculators, pricing and auth/onboarding. Gate: responsive original landing, meaningful detail pages, explicit demo entry, no broken CTAs/invented proof.

- [x] [Landing page](../apps/marketing/src/features/landing/FEATURE.md) — UI-A2
- [x] [Product feature overview](../apps/marketing/src/features/features/FEATURE.md) — UI-A2
- [x] [Public pricing](../apps/marketing/src/features/pricing/FEATURE.md) — UI-A2
- [x] [Public tool directory and detail frame](../apps/marketing/src/features/tool-directory/FEATURE.md) — UI-A2
- [x] [Resource directory](../apps/marketing/src/features/resources/FEATURE.md) — UI-A2
- [x] [Blog articles](../apps/marketing/src/features/blog/FEATURE.md) — UI-A2
- [x] [Product comparisons](../apps/marketing/src/features/comparisons/FEATURE.md) — UI-A2
- [x] [Alternatives guides](../apps/marketing/src/features/alternatives/FEATURE.md) — UI-A2
- [x] [Product reviews](../apps/marketing/src/features/reviews/FEATURE.md) — UI-A2
- [x] [Pricing guides](../apps/marketing/src/features/pricing-guides/FEATURE.md) — UI-A2
- [x] [Model explainers](../apps/marketing/src/features/model-explainers/FEATURE.md) — UI-A2
- [x] [Public product and developer documentation](../apps/marketing/src/features/documentation/FEATURE.md) — UI-A2
- [x] [Shared editorial presentation](../apps/marketing/src/features/editorial-frame/FEATURE.md) — UI-A2
- [x] [Contact](../apps/marketing/src/features/contact/FEATURE.md) — UI-A2
- [x] [Affiliate information](../apps/marketing/src/features/affiliates/FEATURE.md) — UI-A2
- [x] [Careers](../apps/marketing/src/features/careers/FEATURE.md) — UI-A2
- [x] [Privacy draft](../apps/marketing/src/features/legal-privacy/FEATURE.md) — UI-A2
- [x] [Terms draft](../apps/marketing/src/features/legal-terms/FEATURE.md) — UI-A2
- [x] [Data deletion draft](../apps/marketing/src/features/legal-data-deletion/FEATURE.md) — UI-A2
- [x] [Public changelog](../apps/marketing/src/features/changelog/FEATURE.md) — UI-A2
- [x] [Public roadmap](../apps/marketing/src/features/roadmap/FEATURE.md) — UI-A2
- [x] [Public system status](../apps/marketing/src/features/system-status/FEATURE.md) — UI-A2
- [x] [Public not-found page](../apps/marketing/src/features/not-found/FEATURE.md) — UI-A2
- [x] [Mobile apps use case](../apps/marketing/src/features/use-case-mobile-apps/FEATURE.md) — UI-A2
- [x] [SaaS use case](../apps/marketing/src/features/use-case-saas/FEATURE.md) — UI-A2
- [x] [E-commerce use case](../apps/marketing/src/features/use-case-e-commerce/FEATURE.md) — UI-A2
- [x] [Dropshipping use case](../apps/marketing/src/features/use-case-dropshipping/FEATURE.md) — UI-A2
- [x] [Agencies use case](../apps/marketing/src/features/use-case-agencies/FEATURE.md) — UI-A2
- [x] [TikTok Shop use case](../apps/marketing/src/features/use-case-tiktok-shop/FEATURE.md) — UI-A2
- [x] [UGC advertising use case](../apps/marketing/src/features/use-case-ugc-advertising/FEATURE.md) — UI-A2
- [x] [Engagement rate calculator](../apps/marketing/src/features/tool-engagement-rate-calculator/FEATURE.md) — UI-A2
- [x] [TikTok engagement calculator](../apps/marketing/src/features/tool-tiktok-engagement-calculator/FEATURE.md) — UI-A2
- [x] [Instagram engagement calculator](../apps/marketing/src/features/tool-instagram-engagement-calculator/FEATURE.md) — UI-A2
- [x] [TikTok earnings estimate](../apps/marketing/src/features/tool-tiktok-earnings-calculator/FEATURE.md) — UI-A2
- [x] [AI influencer generator preview](../apps/marketing/src/features/tool-ai-influencer-generator/FEATURE.md) — UI-A2
- [x] [AI UGC video preview](../apps/marketing/src/features/tool-ai-ugc-video-generator/FEATURE.md) — UI-A2
- [x] [UGC advertising preview](../apps/marketing/src/features/tool-ugc-ads/FEATURE.md) — UI-A2
- [x] [TikTok video preview](../apps/marketing/src/features/tool-tiktok-video-generator/FEATURE.md) — UI-A2
- [x] [Slideshow maker preview](../apps/marketing/src/features/tool-slideshow-maker/FEATURE.md) — UI-A2
- [x] [Meme and wall-of-text preview](../apps/marketing/src/features/tool-meme-generator/FEATURE.md) — UI-A2
- [x] [Hook generator preview](../apps/marketing/src/features/tool-hook-generator/FEATURE.md) — UI-A2
- [x] [Faceless video preview](../apps/marketing/src/features/tool-faceless-video-generator/FEATURE.md) — UI-A2
- [x] [Avatar video preview](../apps/marketing/src/features/tool-avatar-video-generator/FEATURE.md) — UI-A2
- [x] [Instagram Reels preview](../apps/marketing/src/features/tool-instagram-reels-maker/FEATURE.md) — UI-A2
- [x] [TikTok scheduling guide](../apps/marketing/src/features/tool-tiktok-scheduler/FEATURE.md) — UI-A2
- [x] [Social scheduling guide](../apps/marketing/src/features/tool-social-media-scheduler/FEATURE.md) — UI-A2
- [x] [Managed accounts preview](../apps/marketing/src/features/tool-warmed-accounts/FEATURE.md) — UI-A2
- [x] [Aged accounts guide](../apps/marketing/src/features/tool-aged-accounts-guide/FEATURE.md) — UI-A2
- [x] [Followers education guide](../apps/marketing/src/features/tool-followers-guide/FEATURE.md) — UI-A2
- [x] [Authentication entry](../apps/dashboard/src/features/customer/authentication/FEATURE.md) — UI-A2 → Core-1
- [x] [Workspace and brand onboarding](../apps/dashboard/src/features/customer/onboarding/FEATURE.md) — UI-A2 → Core-1; scan Expansion

## UI-B1 — first-product customer flow

Home → Inspiration/Collections → Library/Content/basic composer → Connections → explicit review/Calendar → Brand/Upgrade/Billing/Settings/Members/Guide/Feedback/Community. Gate: consistent local browse → save → upload/draft → approve/schedule → inspect status; no live external action.

- [x] [Customer home](../apps/dashboard/src/features/customer/home/FEATURE.md) — UI-B1 → Core-1
- [x] [Inspiration discovery](../apps/dashboard/src/features/customer/inspiration/FEATURE.md) — UI-B1 → Core-1
- [x] [Collections, bookmarks and notes](../apps/dashboard/src/features/customer/collections/FEATURE.md) — UI-B1 → Core-1
- [x] [Content inventory and details](../apps/dashboard/src/features/customer/content/FEATURE.md) — UI-B1 → Core-1 uploads; Expansion generators
- [x] [Format selection and basic composer](../apps/dashboard/src/features/customer/composer/FEATURE.md) — UI-B1 → Core-1 basic; Expansion full editors
- [x] [Owned asset library](../apps/dashboard/src/features/customer/library/FEATURE.md) — UI-B1 → Core-1 uploads; Expansion AI/UGC
- [x] [Calendar and post management](../apps/dashboard/src/features/customer/calendar/FEATURE.md) — UI-B1 → Core-1 Instagram; Core-2 other platforms
- [x] [Plan upgrade previews](../apps/dashboard/src/features/customer/upgrade/FEATURE.md) — UI-B1 → Core-1 released plans
- [x] [Brand settings and content angles](../apps/dashboard/src/features/customer/brand/FEATURE.md) — UI-B1 → Core-1 manual; Expansion extraction
- [x] [Customer guides and checklists](../apps/dashboard/src/features/customer/guide/FEATURE.md) — UI-B1 → Core-1
- [x] [Feedback and ticket status](../apps/dashboard/src/features/customer/feedback/FEATURE.md) — UI-B1 → Core-1
- [x] [Community and support links](../apps/dashboard/src/features/customer/community/FEATURE.md) — UI-B1 → Configuration-dependent
- [x] [Profile and workspace settings](../apps/dashboard/src/features/customer/settings/FEATURE.md) — UI-B1 → Core-1
- [x] [Social account connections](../apps/dashboard/src/features/customer/connections/FEATURE.md) — UI-B1 → Core-1 Instagram; Core-2 TikTok/YouTube
- [x] [Subscription, invoices and usage](../apps/dashboard/src/features/customer/billing/FEATURE.md) — UI-B1 → Core-1
- [x] [Workspace membership settings](../apps/dashboard/src/features/customer/members/FEATURE.md) — UI-B1 → Core-1 as needed
- [x] [Publication review and destination status](../apps/dashboard/src/features/customer/publishing/FEATURE.md) — UI-B1 → Core-1 / Core-2

## UI-B2 — remaining customer coverage

Blitz, all editor variants, Automations, Studio, Influencers, Analytics, Warmed Accounts, Referrals, Developers, Notifications and exploratory Engagement. Gate: purpose-built forms/details/simulations, full state coverage and honest Planned availability.

- [x] [Blitz suggestions and angles](../apps/dashboard/src/features/customer/blitz/FEATURE.md) — UI-B2 → Expansion
- [x] [Campaign automations](../apps/dashboard/src/features/customer/automations/FEATURE.md) — UI-B2 → Core-2 existing media; Expansion AI
- [x] [AI Studio](../apps/dashboard/src/features/customer/ai-studio/FEATURE.md) — UI-B2 → Expansion
- [x] [Persistent influencers](../apps/dashboard/src/features/customer/influencers/FEATURE.md) — UI-B2 → Expansion
- [x] [Social and traffic analytics](../apps/dashboard/src/features/customer/analytics/FEATURE.md) — UI-B2 → Core-2 basic; Expansion deeper
- [x] [Warmed account quotes and orders](../apps/dashboard/src/features/customer/warmed-accounts/FEATURE.md) — UI-B2 → Expansion
- [x] [Refer and earn](../apps/dashboard/src/features/customer/referrals/FEATURE.md) — UI-B2 → Expansion
- [x] [REST and MCP developer access](../apps/dashboard/src/features/customer/developers/FEATURE.md) — UI-B2 → Expansion
- [x] [Notification center](../apps/dashboard/src/features/customer/notifications/FEATURE.md) — UI-B2 → Core-1
- [x] [Exploratory engagement preview](../apps/dashboard/src/features/customer/engagement/FEATURE.md) — UI-B2 → Backlog only
- [x] [Shared content editor controls](../apps/dashboard/src/features/customer/editor-controls/FEATURE.md) — UI-B2 → Expansion
- [x] [Slideshow editor](../apps/dashboard/src/features/customer/editor-slideshow/FEATURE.md) — UI-B2 → Expansion
- [x] [Wall of text / meme editor](../apps/dashboard/src/features/customer/editor-wall-text/FEATURE.md) — UI-B2 → Expansion
- [x] [Video hook + demo editor](../apps/dashboard/src/features/customer/editor-hook-demo/FEATURE.md) — UI-B2 → Expansion
- [x] [Green-screen editor](../apps/dashboard/src/features/customer/editor-green-screen/FEATURE.md) — UI-B2 → Expansion
- [x] [UGC preset editor](../apps/dashboard/src/features/customer/editor-ugc/FEATURE.md) — UI-B2 → Expansion
- [x] [Avatar preset editor](../apps/dashboard/src/features/customer/editor-avatar/FEATURE.md) — UI-B2 → Expansion
- [x] [Faceless preset editor](../apps/dashboard/src/features/customer/editor-faceless/FEATURE.md) — UI-B2 → Expansion
- [x] [AI quotes, asynchronous jobs and credits](../apps/dashboard/src/shared/ai-jobs/FEATURE.md) — UI-B2 → Expansion

## UI-C — admin operations and full admin inventory

Implement overview and Core-1 operations first, then remaining admin families. Gate: row-to-detail/edit flows, confirmations/reasons and demo audit; meaningful mutations propagate to customer state. Release-playbook UI remains represented without adding Core-1 operational complexity.

- [x] [Admin navigation and operational shell](../apps/dashboard/src/features/admin/navigation/FEATURE.md) — UI-C
- [x] [Operational overview](../apps/dashboard/src/features/admin/overview/FEATURE.md) — UI-C → Core-1
- [x] [User operations](../apps/dashboard/src/features/admin/users/FEATURE.md) — UI-C → Core-1
- [x] [Workspace operations](../apps/dashboard/src/features/admin/workspaces/FEATURE.md) — UI-C → Core-1
- [x] [Subscription operations](../apps/dashboard/src/features/admin/subscriptions/FEATURE.md) — UI-C → Core-1
- [x] [Usage and credit ledger](../apps/dashboard/src/features/admin/credits/FEATURE.md) — UI-C → Core-1; AI Expansion
- [x] [Shared ingestion operations](../apps/dashboard/src/features/admin/ingestion/FEATURE.md) — UI-C → Core-1
- [x] [Shared trend curation](../apps/dashboard/src/features/admin/trending-content/FEATURE.md) — UI-C → Core-1
- [x] [Shared media administration](../apps/dashboard/src/features/admin/media/FEATURE.md) — UI-C → Core-1 basic; Expansion shared AI/UGC
- [x] [Async job operations](../apps/dashboard/src/features/admin/jobs/FEATURE.md) — UI-C → Core-1; generation/render Expansion
- [x] [Publishing queue and reconciliation](../apps/dashboard/src/features/admin/publishing/FEATURE.md) — UI-C → Core-1; more platforms Core-2
- [x] [Provider and model configuration previews](../apps/dashboard/src/features/admin/providers/FEATURE.md) — UI-C → Core-1 acquisition; Expansion media AI
- [x] [Feedback triage](../apps/dashboard/src/features/admin/feedback/FEATURE.md) — UI-C → Core-1
- [x] [Public and help content operations](../apps/dashboard/src/features/admin/content-ops/FEATURE.md) — UI-C → Core-1 basic
- [x] [Operator audit history](../apps/dashboard/src/features/admin/audit/FEATURE.md) — UI-C → Core-1
- [x] [Platform configuration and maintenance](../apps/dashboard/src/features/admin/settings/FEATURE.md) — UI-C → Core-1
- [x] [Content template operations](../apps/dashboard/src/features/admin/templates/FEATURE.md) — UI-C → Expansion
- [x] [Media reuse and quality](../apps/dashboard/src/features/admin/media-usage/FEATURE.md) — UI-C → Expansion
- [x] [Zero-view diagnostics](../apps/dashboard/src/features/admin/zero-view-media/FEATURE.md) — UI-C → Core-2
- [x] [Curated base characters](../apps/dashboard/src/features/admin/base-characters/FEATURE.md) — UI-C → Expansion
- [x] [Knowledge and RAG entries](../apps/dashboard/src/features/admin/knowledge/FEATURE.md) — UI-C → Expansion
- [x] [Copilot conversation review](../apps/dashboard/src/features/admin/copilot/FEATURE.md) — UI-C → Expansion
- [x] [Managed-account order operations](../apps/dashboard/src/features/admin/warmed-accounts/FEATURE.md) — UI-C → Expansion
- [x] [Referral and payout operations](../apps/dashboard/src/features/admin/referrals/FEATURE.md) — UI-C → Expansion
- [x] [Release playbooks and proposals](../apps/dashboard/src/features/admin/release-ops/FEATURE.md) — UI-C → Backlog / Expansion evaluation

## UI-QA — reviewable frontend handoff

- [x] Verify every required route on direct navigation/refresh, useful back/404 paths, singular active state and no dead primary actions.
- [x] Verify linked fixture mutations, filtered/sorted/paginated data, bookmark persistence, upload object-URL cleanup, reset and safe local persistence.
- [x] Review loading/empty/error/permission/plan/limit/provider states through developer demo controls; no real messages or live provider actions.
- [x] Check TypeScript, configured lint and both production builds against the implemented UI; see the verification report.
- [x] Review keyboard/focus/contrast/reduced-motion/media loading and widths approximately 375/768/1024/1440 px.
- [x] Capture QA screenshots for Landing, Inspiration, Calendar, Warmed Accounts and Admin Ingestion.
- [x] Add only meaningful interaction checks: bookmark/filter persistence, draft-to-calendar, admin hide-to-library, route refresh and mobile navigation/dialog behavior.
- [x] Publish accurate local commands/URLs/environment-name documentation after verification; separate UI demo completion from live integration status.

## Core-1 — after complete UI milestone

- [ ] Clerk identity and Convex workspace/billing-account membership/role checks; disable production demo shortcuts.
- [ ] Admin-configured Apify ingestion, transactional deduplication/provenance, bounded cost and shared search/private bookmarks.
- [ ] Authorized private R2 media upload/finalize/delivery, retention and reference-aware deletion.
- [ ] One approved direct Instagram connection/publication path with revision consent, UTC/IANA time, transactional claims, retries and reconciliation.
- [ ] Lemon Squeezy checkout/webhooks/receipts/entitlements after owner-supplied pricing; paid-through cancellation/failure/expiry/refund and explicit annual allowances.
- [ ] Basic operational admin/audit, account health/notices and budget enforcement.
- [ ] Focused checks for cross-workspace access, forged OAuth state, duplicate/out-of-order billing events, concurrent reservations, invalid uploads, ambiguous timeouts, revocation, DST and budgets.

## Core-2

- [ ] Approved TikTok and YouTube publishing with current platform-specific consent/eligibility/privacy/disclosure/audit controls.
- [ ] Richer social metrics and zero-view diagnostics with missing measurements distinct from zero.
- [ ] Additional bounded ingestion coverage and campaigns scheduling existing approved media with local-date recurrence.

## Expansion and backlog

- [ ] Brand scanning/AI suggestions, complete renderers and format editors, Studio, influencers/base characters and AI campaigns with quotes/jobs/credit settlement.
- [ ] Managed-account fulfillment, referral rewards/payouts and their validated providers/terms.
- [ ] Shared media/template/quality operations, knowledge/RAG and constrained audited support conversation access.
- [ ] Authorized REST/MCP with scoped hashed/revocable keys, limits/idempotency and job IDs.
- [ ] Evaluate release playbooks, exploratory engagement and unverified LinkedIn/Reddit references before any release promise; no Core-1 requirement to activate them.

Final prices, credentials, platform approvals and fulfillment details are activation decisions. They do not justify omitting future UI coverage. The complete frontend milestone is delivered. Begin backend work only under a separate request. Checked feature entries above refer to UI delivery, not the later integration phases.
