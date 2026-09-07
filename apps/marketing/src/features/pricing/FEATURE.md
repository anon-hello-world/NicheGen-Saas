# Public pricing

## 1. Purpose

Compare Free/Starter/Growth/Pro with transparent limits and release-aware feature availability.

## 2. Requirements and source references

- **WEB-03** — exact source heading: 7.2 Public route inventory; source lines 217. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **WEB-16** — exact source heading: 7.4 Pricing configuration — WEB-16; source lines 247, 249. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Visitor; public content also readable by signed-in members.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/pricing`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Switch interval; inspect annual total and limits; open billing FAQ; choose a plan to preview upgrade or enter signup.

## 6. Fields, validation, filters and actions

Currency/price/interval, annual total, workspaces, connections, saved content, posts, storage, optional AI credits, support and FAQ.

**WEB-03 — source clauses**

> | WEB-03 | `/pricing` | Free/Starter/Growth/Pro comparison layout, interval toggle, limits and FAQ |

**WEB-16 — source clauses**

> NicheGen prices are not finalized. Put plans in one shared configuration consumed by the website, upgrade page, admin previews, and mock entitlement state. Use Free/Starter/Growth/Pro for layout coverage. If numbers are needed to build the prototype, use clearly labeled illustrative prices, never silently adopt Fastlane's terms as final NicheGen pricing.

> Include price, currency, billing interval, annual total where applicable, workspaces, connected accounts, saved content, posting allowance, storage, optional AI credits, and support. Keep available features separate from planned features. No checkout charge in UI phase. Do not display fake urgency or a trial for every visitor.

## 7. States

Illustrative price label; current interval; planned feature notice; no fake urgency or universal trial; no checkout charge.

## 8. Proposed inputs and outputs

Inputs: one shared plan definition. Outputs: selected plan/interval intent, not subscription entitlement. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Plans and production availability](../../../../../packages/product-config/FEATURE.md)
- [Plan upgrade previews](../../../../dashboard/src/features/customer/upgrade/FEATURE.md)
- [Subscription, invoices and usage](../../../../dashboard/src/features/customer/billing/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A2; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 authorized checkout lives in billing; final owner-supplied prices are required before activation. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Annual total matches selected interval.
- [x] UI implemented — Four plan tiers shown.
- [x] UI implemented — Public/upgrade/admin use same definitions.
- [x] UI implemented — A return URL cannot unlock access.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Compare Free/Starter/Growth/Pro with transparent limits and release-aware feature availability. Own this feature screen and compose its required interactions. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Prices, currencies, allowances, credit/add-on products and annual grant policy need owner decisions. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
