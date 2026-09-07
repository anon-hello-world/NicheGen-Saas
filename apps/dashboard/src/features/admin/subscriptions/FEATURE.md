# Subscription operations

## 1. Purpose

Own subscription operations for authorized platform operators.

## 2. Requirements and source references

- **ADM-04** — exact source heading: 10. Admin panel requirements; source lines 351. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/admin/subscriptions`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Filter plan/status; open subscription detail and billing account; inspect renewal/cancel/payment failure; preview adjustment with reason and audit.

## 6. Fields, validation, filters and actions

Plan/status, dates and adjustment amount/currency/reason; never treat browser return state as payment truth.

**ADM-04 — source clauses**

> | ADM-04 `/admin/subscriptions` | Plan/status filters, subscription detail, renewal/cancellation/failed-payment states, linked billing account and adjustment preview. |

## 7. States

Trial/active/renewal, failed payment, canceled-but-paid-through, expired and adjustment validation previews.

Loading, populated, empty dataset, filter-no-results where filtering applies, error/retry and permission denial. Mutations have pending/validation/confirmation and labeled demo-success/failure; unavailable future providers stay Planned. Read-only diagnostics have no invented mutation success state.

## 8. Proposed inputs and outputs

Proposed planning contract: Subscription/Plan/BillingAccount/invoice projection → adjustment preview and audit intent. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Subscription, invoices and usage](../../customer/billing/FEATURE.md)
- [Plan upgrade previews](../../customer/upgrade/FEATURE.md)
- [Plans and production availability](../../../../../../packages/product-config/FEATURE.md)
- [Operator audit history](../audit/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C → Core-1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1: real persistence/providers and server-authorized audited actions only after UI milestones. Use the same domain operations and private-data boundaries as customer features; no route-visibility security or universal impersonation. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Canceled-but-active differs from expired.
- [x] UI implemented — Plan preview propagates to customer fixtures.
- [x] UI implemented — No live payment adjustment.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future subscription operations list/overview and detail/dialog composition. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Allowed operator adjustments/refund policy and final provider variant mapping unresolved. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
