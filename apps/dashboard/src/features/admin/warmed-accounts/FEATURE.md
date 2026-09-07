# Managed-account order operations

## 1. Purpose

Own managed-account order operations for authorized platform operators.

## 2. Requirements and source references

- **ADM-18** — exact source heading: 10. Admin panel requirements; source lines 365. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/admin/warmed-accounts`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

List/open orders; inspect requested geography/niche/platform/provider reference; preview provisioning/readiness/allowance changes; inspect incidents and cancellation.

## 6. Fields, validation, filters and actions

Quantity, geography/niche, provider reference, state, allowance and incident/cancellation reason; lead times/charges illustrative only.

**ADM-18 — source clauses**

> | ADM-18 `/admin/warmed-accounts` | Orders, requested geography/niche, provider reference, provisioning/readiness, upload allowance, incidents and cancellation preview. |

## 7. States

Requested/preparing/ready/paused/failed/canceled orders, allowance exhausted, provider incident and cancellation preview.

Loading, populated, empty dataset, filter-no-results where filtering applies, error/retry and permission denial. Mutations have pending/validation/confirmation and labeled demo-success/failure; unavailable future providers stay Planned. Read-only diagnostics have no invented mutation success state.

## 8. Proposed inputs and outputs

Proposed planning contract: ManagedAccountOrder and proposed fulfillment events → demo state projection and audit. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Warmed account quotes and orders](../../customer/warmed-accounts/FEATURE.md)
- [Subscription operations](../subscriptions/FEATURE.md)
- [Operator audit history](../audit/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C → Expansion; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Expansion: real persistence/providers and server-authorized audited actions only after UI milestones. Use the same domain operations and private-data boundaries as customer features; no route-visibility security or universal impersonation. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Customer and admin order states agree.
- [ ] Backend pending — Readiness is not claimed without provider evidence in live plan.
- [x] UI implemented — No provisioning in UI.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future managed-account order operations list/overview and detail/dialog composition. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Fulfillment provider, SLA, incidents/refunds and cancellation obligations unknown. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
