# Landing page

## 1. Purpose

Introduce NicheGen through the discover → organize/upload → approve/schedule → measure workflow and a credible path into the future demo.

## 2. Requirements and source references

- **WEB-01** — exact source heading: 7.1 Landing page — WEB-01 (`/`); source lines 192, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 208, 210. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Visitor; public content also readable by signed-in members.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Navigate responsive header; explore product preview and benefits; follow how-it-works and format examples; review features/integrations, audiences and pricing; expand FAQ; choose Start/Explore, View demo or sign in.

## 6. Fields, validation, filters and actions

All 13 sections in WEB-01 are required. FAQ covers sources, connections, availability, scheduling, credits, cancellation and ownership. Every CTA needs a route, anchor or explicit unavailable state.

**WEB-01 — source clauses**

> Build a complete, polished page with:

> 1. Responsive header: NicheGen mark, Product/Features, Tools, Pricing, Resources, Sign in, primary CTA.

> 2. Hero: original clear message focused on finding content inspiration and planning publication; primary Start/Explore action and secondary View demo.

> 3. Realistic dashboard/product preview built from NicheGen UI, with a coherent path into demo.

> 4. Core benefits: niche discovery, saved inspiration, calendar, connected accounts, publishing visibility.

> 5. How it works: discover → organize/upload → approve/schedule → measure.

> 6. Media examples by format, with synthetic/example labels where needed.

> 7. Full feature overview: discovery, suggestions, editors, automations, AI Studio, influencers, analytics, managed accounts. Show release availability honestly.

> 8. Integration section with separate available/planned states for Instagram, TikTok, and YouTube.

> 9. Managed-account and influencer previews, marked planned until operational.

> 10. Audience/use-case cards for creators, apps/SaaS, e-commerce, and agencies.

> 11. Pricing preview linked to the full plan page.

> 12. FAQ accordion covering sources, account connections, availability, scheduling, credits, cancellation, and content ownership.

> 13. Final CTA and complete footer: product, tools, resources, developer docs, company/support, privacy/terms.

> A testimonial component may exist in the design system, but hide it until real approved testimonials exist; do not seed invented endorsements as customer proof. Do not claim guaranteed virality, guaranteed sales attribution, or immunity from account restrictions.

> Acceptance: header/mobile menu, anchors, FAQ, tool navigation, demo entry, sign-in entry, and pricing switch all work; every visible CTA has a defined destination/state.

## 7. States

Header drawer open/closed; FAQ disclosure; monthly/annual preview; planned managed accounts/influencers; unavailable external support; demo product metrics labeled. No live trial countdown or invented testimonials.

## 8. Proposed inputs and outputs

Inputs: original NicheGen copy, future UI-derived product preview and shared plan/release definitions. Outputs: navigation into public pages, onboarding/sign-in or explicit demo. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Product feature overview](../features/FEATURE.md)
- [Public pricing](../pricing/FEATURE.md)
- [Public tool directory and detail frame](../tool-directory/FEATURE.md)
- [Customer navigation and workspace shell](../../../../dashboard/src/shared/navigation/FEATURE.md)
- [Plans and production availability](../../../../../packages/product-config/FEATURE.md)
- [Shared design tokens and primitives](../../../../../packages/ui/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A2; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

No landing-specific backend. Core-1 claims may change only after supported integrations are live; testimonials require approved evidence. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — All 13 content sections exist.
- [x] UI implemented — Mobile menu/anchors/FAQ/pricing interval work.
- [x] UI implemented — All CTAs have defined destinations.
- [x] UI implemented — No guaranteed virality, sales or account immunity claims.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future complete landing composition and section ordering. | Implemented frontend / shared contract |
| [product-preview.tsx](product-preview.tsx) | Future original NicheGen product illustration using shared primitives; not a screenshot of competitor UI. | Implemented frontend / shared contract |
| [faq-section.tsx](faq-section.tsx) | Future accessible FAQ with the eight required topics. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Final headline, original visual assets and cross-app URL configuration are not supplied. No source screenshot files exist locally. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
