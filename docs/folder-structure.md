# Actual scaffold structure

> Historical organization/reference record. The complete frontend is now implemented; [current status](../IMPLEMENTATION_STATUS.md), [UI decisions](ui-decisions.md) and [verification](ui-verification.md) supersede scaffold-only statements below. Production integrations remain pending.

All listed feature/source paths exist and are documentation or comment-only placeholders. Planned/absent configurations, schemas and provider code are listed separately in [integrations](integrations.md). For every file responsibility open the linked FEATURE.md; the [feature index](feature-index.md) includes all features.

```text
NicheGen Saas/
├── apps/
│   ├── dashboard/
│   │   └── src/
│   │       ├── app/
│   │       │   ├── layouts/
│   │       │   │   ├── admin-layout.tsx
│   │       │   │   └── customer-layout.tsx
│   │       │   ├── routes/
│   │       │   │   ├── admin-routes.tsx
│   │       │   │   ├── auth-routes.tsx
│   │       │   │   └── customer-routes.tsx
│   │       │   ├── application.tsx
│   │       │   └── not-found.tsx
│   │       ├── features/
│   │       │   ├── admin/
│   │       │   │   ├── audit/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   ├── screen.tsx
│   │       │   │   │   └── types.ts
│   │       │   │   ├── base-characters/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   ├── content-ops/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   ├── screen.tsx
│   │       │   │   │   └── types.ts
│   │       │   │   ├── copilot/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   ├── credits/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   ├── screen.tsx
│   │       │   │   │   └── types.ts
│   │       │   │   ├── feedback/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   ├── ingestion/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   ├── screen.tsx
│   │       │   │   │   ├── service-boundary.ts
│   │       │   │   │   └── types.ts
│   │       │   │   ├── jobs/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   ├── screen.tsx
│   │       │   │   │   └── types.ts
│   │       │   │   ├── knowledge/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   ├── media/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   ├── media-usage/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   ├── navigation/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── admin-shell.tsx
│   │       │   │   ├── overview/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   ├── providers/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   ├── screen.tsx
│   │       │   │   │   └── types.ts
│   │       │   │   ├── publishing/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   ├── screen.tsx
│   │       │   │   │   └── types.ts
│   │       │   │   ├── referrals/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   ├── release-ops/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   ├── settings/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   ├── subscriptions/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   ├── templates/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   ├── trending-content/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   ├── users/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   ├── warmed-accounts/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   ├── workspaces/
│   │       │   │   │   ├── FEATURE.md
│   │       │   │   │   └── screen.tsx
│   │       │   │   └── zero-view-media/
│   │       │   │       ├── FEATURE.md
│   │       │   │       └── screen.tsx
│   │       │   └── customer/
│   │       │       ├── ai-studio/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       ├── analytics/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       ├── authentication/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       ├── automations/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   └── types.ts
│   │       │       ├── billing/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   ├── service-boundary.ts
│   │       │       │   └── types.ts
│   │       │       ├── blitz/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       ├── brand/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   └── types.ts
│   │       │       ├── calendar/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   └── types.ts
│   │       │       ├── collections/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       ├── community/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       ├── composer/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       ├── connections/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   ├── service-boundary.ts
│   │       │       │   └── types.ts
│   │       │       ├── content/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   └── types.ts
│   │       │       ├── developers/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   ├── service-boundary.ts
│   │       │       │   └── types.ts
│   │       │       ├── editor-avatar/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   └── types.ts
│   │       │       ├── editor-controls/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── asset-picker.tsx
│   │       │       │   └── editor-toolbar.tsx
│   │       │       ├── editor-faceless/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   └── types.ts
│   │       │       ├── editor-green-screen/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   └── types.ts
│   │       │       ├── editor-hook-demo/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   └── types.ts
│   │       │       ├── editor-slideshow/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   └── types.ts
│   │       │       ├── editor-ugc/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   └── types.ts
│   │       │       ├── editor-wall-text/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   └── types.ts
│   │       │       ├── engagement/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       ├── feedback/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       ├── guide/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       ├── home/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       ├── influencers/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   └── types.ts
│   │       │       ├── inspiration/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   └── types.ts
│   │       │       ├── library/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   ├── service-boundary.ts
│   │       │       │   └── types.ts
│   │       │       ├── members/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       ├── notifications/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       ├── onboarding/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── screen.tsx
│   │       │       │   └── types.ts
│   │       │       ├── publishing/
│   │       │       │   ├── FEATURE.md
│   │       │       │   ├── destination-status.tsx
│   │       │       │   ├── review-dialog.tsx
│   │       │       │   ├── service-boundary.ts
│   │       │       │   └── types.ts
│   │       │       ├── referrals/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       ├── settings/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       ├── upgrade/
│   │       │       │   ├── FEATURE.md
│   │       │       │   └── screen.tsx
│   │       │       └── warmed-accounts/
│   │       │           ├── FEATURE.md
│   │       │           └── screen.tsx
│   │       └── shared/
│   │           ├── ai-jobs/
│   │           │   ├── FEATURE.md
│   │           │   ├── job-contract.ts
│   │           │   └── service-boundary.ts
│   │           ├── application-composition/
│   │           │   ├── FEATURE.md
│   │           │   └── composition.ts
│   │           ├── data-contracts/
│   │           │   ├── FEATURE.md
│   │           │   └── contracts.ts
│   │           ├── demo-environment/
│   │           │   ├── FEATURE.md
│   │           │   ├── demo-contract.ts
│   │           │   └── demo-controls.tsx
│   │           ├── identity-access/
│   │           │   ├── FEATURE.md
│   │           │   ├── access-contract.ts
│   │           │   └── identity-boundary.ts
│   │           └── navigation/
│   │               ├── FEATURE.md
│   │               ├── customer-shell.tsx
│   │               └── workspace-switcher.tsx
│   └── marketing/
│       └── src/
│           ├── app/
│           │   ├── affiliates/
│           │   │   └── page.tsx
│           │   ├── alternatives/
│           │   │   └── [slug]/
│           │   │       └── page.tsx
│           │   ├── blog/
│           │   │   ├── [slug]/
│           │   │   │   └── page.tsx
│           │   │   └── page.tsx
│           │   ├── careers/
│           │   │   └── page.tsx
│           │   ├── changelog/
│           │   │   └── page.tsx
│           │   ├── compare/
│           │   │   └── [slug]/
│           │   │       └── page.tsx
│           │   ├── contact/
│           │   │   └── page.tsx
│           │   ├── data-deletion/
│           │   │   └── page.tsx
│           │   ├── docs/
│           │   │   ├── [slug]/
│           │   │   │   └── page.tsx
│           │   │   └── page.tsx
│           │   ├── features/
│           │   │   └── page.tsx
│           │   ├── models/
│           │   │   └── [slug]/
│           │   │       └── page.tsx
│           │   ├── pricing/
│           │   │   └── page.tsx
│           │   ├── pricing-guides/
│           │   │   └── [slug]/
│           │   │       └── page.tsx
│           │   ├── privacy/
│           │   │   └── page.tsx
│           │   ├── resources/
│           │   │   └── page.tsx
│           │   ├── reviews/
│           │   │   └── [slug]/
│           │   │       └── page.tsx
│           │   ├── roadmap/
│           │   │   └── page.tsx
│           │   ├── status/
│           │   │   └── page.tsx
│           │   ├── terms/
│           │   │   └── page.tsx
│           │   ├── tools/
│           │   │   ├── [slug]/
│           │   │   │   └── page.tsx
│           │   │   └── page.tsx
│           │   ├── use-cases/
│           │   │   └── [slug]/
│           │   │       └── page.tsx
│           │   ├── layout.tsx
│           │   ├── not-found.tsx
│           │   └── page.tsx
│           └── features/
│               ├── affiliates/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── alternatives/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── blog/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── careers/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── changelog/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── comparisons/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── contact/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── documentation/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── editorial-frame/
│               │   ├── FEATURE.md
│               │   └── article-frame.tsx
│               ├── features/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── landing/
│               │   ├── FEATURE.md
│               │   ├── faq-section.tsx
│               │   ├── product-preview.tsx
│               │   └── screen.tsx
│               ├── legal-data-deletion/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── legal-privacy/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── legal-terms/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── model-explainers/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── not-found/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── pricing/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── pricing-guides/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── resources/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── reviews/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── roadmap/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── system-status/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-aged-accounts-guide/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-ai-influencer-generator/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-ai-ugc-video-generator/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-avatar-video-generator/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-directory/
│               │   ├── FEATURE.md
│               │   ├── calculator-fields.tsx
│               │   ├── screen.tsx
│               │   └── tool-detail-frame.tsx
│               ├── tool-engagement-rate-calculator/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-faceless-video-generator/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-followers-guide/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-hook-generator/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-instagram-engagement-calculator/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-instagram-reels-maker/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-meme-generator/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-slideshow-maker/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-social-media-scheduler/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-tiktok-earnings-calculator/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-tiktok-engagement-calculator/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-tiktok-scheduler/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-tiktok-video-generator/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-ugc-ads/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── tool-warmed-accounts/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── use-case-agencies/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── use-case-dropshipping/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── use-case-e-commerce/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── use-case-mobile-apps/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── use-case-saas/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               ├── use-case-tiktok-shop/
│               │   ├── FEATURE.md
│               │   └── screen.tsx
│               └── use-case-ugc-advertising/
│                   ├── FEATURE.md
│                   └── screen.tsx
├── docs/
│   ├── architecture.md
│   ├── data-model.md
│   ├── decisions-and-questions.md
│   ├── feature-index.md
│   ├── folder-structure.md
│   ├── implementation-order.md
│   ├── integrations.md
│   ├── requirements-coverage.md
│   ├── routes.md
│   ├── scaffold-verification.md
│   ├── shared-components.md
│   └── source-register.md
├── packages/
│   ├── demo-data/
│   │   ├── src/
│   │   │   ├── fixture-contract.ts
│   │   │   └── public-projection.ts
│   │   └── FEATURE.md
│   ├── product-config/
│   │   ├── src/
│   │   │   ├── availability.ts
│   │   │   └── plans.ts
│   │   └── FEATURE.md
│   └── ui/
│       ├── src/
│       │   ├── primitives.tsx
│       │   └── tokens.css
│       └── FEATURE.md
├── IMPLEMENTATION_STATUS.md
├── README.md
└── requirements.md
```

The tree was enumerated from the final filesystem, including this document and scaffold-verification.md.

| Directory | Explanation |
|---|---|
| apps/marketing/src/app | Thin Next.js static route/layout/not-found placeholders; dynamic slugs share adapters. |
| apps/marketing/src/features | Independently specified public pages, tools, use cases and marketing-local shared frames. |
| apps/dashboard/src/app | Thin Vite/React route and layout composition placeholders; no application entry implementation. |
| apps/dashboard/src/features/customer | Customer modules, collections, review and all editor variants. |
| apps/dashboard/src/features/admin | Separate platform-admin modules, including operations and later parity backlog. |
| apps/dashboard/src/shared | Application-wide navigation, identity, data contracts, demo controls and AI job boundary. |
| packages/ui | Cross-app visual primitives/token contract only. |
| packages/product-config | Cross-app shared plan and release definitions. |
| packages/demo-data | Future canonical synthetic baseline and public projection contracts, with no records. |
| docs | Architecture, source register, requirements coverage, route/feature index, data/integration/implementation plans and verification. |
