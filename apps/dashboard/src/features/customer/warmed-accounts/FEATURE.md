# Warmed account quotes and orders

## 1. Purpose

Preview managed-account configuration and fulfillment status with the reference offer hierarchy.

## 2. Requirements and source references

- **APP-14** — exact source heading: 8.2 Screen specifications; source lines 280. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **OFFER-01** — exact source heading: 8.4 Warmed-account screen — OFFER-01; source lines 308, 310. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner reviews purchase/order intents; any admin purchase delegation requires definition. Other members see only permitted service status. No real purchase is available in Core-1.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/warmed-accounts`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Read centered heading; configure platform/country/niche/quantity; inspect unit price, monthly service and per-upload charges separately; review quote; inspect order list/detail/allowance/support.

## 6. Fields, validation, filters and actions

Quantity integer minimum 1; valid configured platform/country/niche; illustrative unit/monthly/upload amounts. Never adopt screenshot $100 as real price.

**APP-14 — source clauses**

> | APP-14 `/app/warmed-accounts` | Quote/configuration card, platform/country/niche/quantity, service information, readiness/order list, detail/status and support; sample totals update correctly. | Expansion |

**OFFER-01 — source clauses**

> Use the supplied screenshot's visual hierarchy: centered title/description, distinct bordered offer card, unit price/configuration at top, quantity minimum 1, checklist, contextual help and quote summary. Include platform, country and niche selection; monthly service and per-upload charges must be separate. Use configurable illustrative amounts in demo, visibly identified as such. Do not hardcode the screenshot's $100 as NicheGen's actual price.

> Add an order list with requested/preparing/ready/paused/failed/canceled examples and a detail panel for lead time/allowance/support. In live Core-1 this feature is Planned, not purchasable. Do not repeat an anti-ban guarantee from the screenshot.

## 7. States

Quote updated, invalid quantity, empty orders, requested/preparing/ready/paused/failed/canceled, loading/error, support unavailable and Planned/not purchasable in Core-1.

## 8. Proposed inputs and outputs

Inputs: illustrative offer configuration and ManagedAccountOrder; outputs: demo quote/order intent, not a purchase or provisioned account. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Managed-account order operations](../../admin/warmed-accounts/FEATURE.md)
- [Subscription, invoices and usage](../billing/FEATURE.md)
- [Plans and production availability](../../../../../../packages/product-config/FEATURE.md)
- [Community and support links](../community/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B2 → Expansion; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Expansion: Expansion verified fulfillment provider, service terms, geography/allowance and order lifecycle; no provisioning or payment in UI. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Bordered card/unit controls/checklist/help follow section 5/8.4.
- [x] UI implemented — Totals respond to quantity.
- [x] UI implemented — Charge types separate.
- [x] UI implemented — No anti-ban guarantee.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future warmed account quotes and orders entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Provider, prices, lead times, upload allowances, cancellation/refund and readiness evidence unknown. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
