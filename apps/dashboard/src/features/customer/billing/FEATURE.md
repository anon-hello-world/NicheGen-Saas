# Subscription, invoices and usage

## 1. Purpose

Explain the billing account subscription, renewal/expiry, invoices, allowances and cancellation lifecycle.

## 2. Requirements and source references

- **APP-22** — exact source heading: 8.2 Screen specifications; source lines 288. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **CORE-03** — exact source heading: CORE-03: Billing; source lines 433. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Billing-account owner authorizes subscription/cancellation/portal changes. Workspace admin has operational access only; no billing ownership changes. Editor/viewer have no billing-management permission. Read access policy remains to be finalized.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/settings/billing`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Inspect current plan and usage; open invoice detail; preview portal/cancellation/resume; explain failed payment and paid-through canceled state; navigate upgrade.

## 6. Fields, validation, filters and actions

Billing account, interval/status/dates, invoices, limits/usage and optional credits. Money uses minor units; annual allowance behavior explicit. Owner authorization required for billing changes.

**APP-22 — source clauses**

> | APP-22 `/app/settings/billing` | Current subscription, renewal/expiry, invoices, usage, cancellation/resume/portal preview, payment-failed and canceled-but-active states. | Core-1 |

**CORE-03 — source clauses**

> Lemon Squeezy checkout is created server-side with authorized billing-account linkage. Verify raw-body webhook signatures, record receipts, deduplicate and handle out-of-order events. Do not unlock entitlements from a return URL. Support paid-through cancellation, failed payment, expiry, renewals, refunds, and explicit annual allowance behavior. Production plans require owner-supplied final pricing before activation; UI can use illustrative fixtures.

## 7. States

Loading/error, no subscription/invoices, active/trial/expired, failed payment, canceled-but-active, renewal and demo portal unavailable.

## 8. Proposed inputs and outputs

Inputs: Subscription/Plan, Invoice projections and Usage ledger for one billing account across workspaces; outputs: authorized billing intent only in demo. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Plan upgrade previews](../upgrade/FEATURE.md)
- [Plans and production availability](../../../../../../packages/product-config/FEATURE.md)
- [Subscription operations](../../admin/subscriptions/FEATURE.md)
- [Usage and credit ledger](../../admin/credits/FEATURE.md)
- [Identity, roles and workspace ownership](../../../shared/identity-access/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1: Core-1 server Lemon Squeezy checkout linkage, raw-body signature validation, receipt deduplication/out-of-order handling, authoritative entitlements, refund/cancel/renewal/expiry handling. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Return URL never unlocks plan.
- [x] UI implemented — Billing account not duplicated per workspace.
- [x] UI implemented — Cancellation shows paid-through date.
- [x] UI implemented — No charge in UI.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future subscription, invoices and usage entry and feature-owned views. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future subscription, invoices and usage input/view contracts; reuse shared IDs and lifecycle records, exclude server secrets. | Implemented frontend / shared contract |
| [service-boundary.ts](service-boundary.ts) | Future subscription, invoices and usage integration handoff; actual server/provider modules are planned only for Core-1. | Backend pending; documentation boundary |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Final pricing/variant IDs, tax presentation, invoice source and annual credit grant rules require decisions. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
