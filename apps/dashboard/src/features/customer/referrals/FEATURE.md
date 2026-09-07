# Refer and earn

## 1. Purpose

Preview referral links, conversion history and reward lifecycle transparently.

## 2. Requirements and source references

- **APP-16** — exact source heading: 8.2 Screen specifications; source lines 282. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace/billing-account owner is the proposed program participant; other member visibility needs program policy. No role receives payout authority from this demo.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/referrals`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Read planned program/terms; copy demo referral link; filter/read clicks/conversions and pending/paid rewards; inspect unavailable explanation.

## 6. Fields, validation, filters and actions

Demo link, conversion IDs/dates and rewards in minor currency units. Copy must handle clipboard failure; use a clearly non-live example URL.

**APP-16 — source clauses**

> | APP-16 `/app/referrals` | Referral-link demo, copy, clicks/conversions/pending/paid rewards, explanation and terms, unavailable states. | Expansion |

## 7. States

Empty activity, loading/error, pending/paid/reversed reward context, copy success/failure and unavailable program.

## 8. Proposed inputs and outputs

Inputs: synthetic Referral/Conversion/Reward projection; outputs: copy action and record navigation, no live affiliate claim. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Affiliate information](../../../../../marketing/src/features/affiliates/FEATURE.md)
- [Referral and payout operations](../../admin/referrals/FEATURE.md)
- [Subscription, invoices and usage](../billing/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B2 → Expansion; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Expansion: Expansion referral attribution, anti-abuse/reward approval and payout integration after terms/provider selection. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Demo link is labeled.
- [x] UI implemented — Empty state explains planned program.
- [x] UI implemented — Conversion and reward counts reconcile with admin.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future refer and earn entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Eligibility, attribution window, reward amounts and payout process remain unspecified. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
