# Plan upgrade previews

## 1. Purpose

Show current plan and release-aware upgrade options from the shared plan configuration.

## 2. Requirements and source references

- **APP-15** — exact source heading: 8.2 Screen specifications; source lines 281. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **WEB-16** — exact source heading: 7.4 Pricing configuration — WEB-16; source lines 247, 249. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Visitors to pricing are separate from this private route. Billing-account owner confirms any live purchase. Other workspace roles see only permitted plan/limit explanations and cannot change billing.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/upgrade`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Compare plans/limits; toggle interval; inspect optional credits/add-ons; preview order; open billing/portal affordance with demo explanation.

## 6. Fields, validation, filters and actions

Selected plan, currency, interval and annual total; only released capabilities may be upgraded; ownership required for billing-changing action.

**APP-15 — source clauses**

> | APP-15 `/app/upgrade` | Shared plan comparison, interval selection, current plan, limits, optional credits/add-ons, order preview and billing portal affordance. Demo payment never real. | Core-1 for released plans |

**WEB-16 — source clauses**

> NicheGen prices are not finalized. Put plans in one shared configuration consumed by the website, upgrade page, admin previews, and mock entitlement state. Use Free/Starter/Growth/Pro for layout coverage. If numbers are needed to build the prototype, use clearly labeled illustrative prices, never silently adopt Fastlane's terms as final NicheGen pricing.

> Include price, currency, billing interval, annual total where applicable, workspaces, connected accounts, saved content, posting allowance, storage, optional AI credits, and support. Keep available features separate from planned features. No checkout charge in UI phase. Do not display fake urgency or a trial for every visitor.

## 7. States

Current plan, free/paid/trial/expired/near limit, Planned versus Upgrade required, preview order success and unavailable checkout/portal.

## 8. Proposed inputs and outputs

Inputs: plan config, Subscription, Usage and billing-account role; outputs: demo order intent without entitlement changes from a URL. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Plans and production availability](../../../../../../packages/product-config/FEATURE.md)
- [Subscription, invoices and usage](../billing/FEATURE.md)
- [Identity, roles and workspace ownership](../../../shared/identity-access/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1 released plans; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 released plans: Core-1 authorized Lemon Squeezy checkout after final pricing; optional future products only after validation. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Current plan identifiable.
- [x] UI implemented — Website/admin numbers match.
- [x] UI implemented — Viewer cannot change billing.
- [x] UI implemented — Demo payment labeled.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future plan upgrade previews entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Final plan/credit/add-on prices and checkout product identifiers are absent. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
