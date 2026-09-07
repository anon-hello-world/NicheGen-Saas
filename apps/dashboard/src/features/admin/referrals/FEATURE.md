# Referral and payout operations

## 1. Purpose

Own referral and payout operations for authorized platform operators.

## 2. Requirements and source references

- **ADM-20** — exact source heading: 10. Admin panel requirements; source lines 367. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/admin/referrals`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Inspect affiliate/referral records and conversions; filter pending/approved/reversed rewards; inspect payout status and history.

## 6. Fields, validation, filters and actions

Referrer/conversion/reward/payout identity, amount/currency/status; distinguish reward approval from paid payout.

**ADM-20 — source clauses**

> | ADM-20 `/admin/referrals` | Affiliate/referral records, conversions, pending/approved/reversed rewards and payout status. |

## 7. States

Pending/approved/reversed reward and independent pending/paid/failed payout previews; no conversions and unavailable program.

Loading, populated, empty dataset, filter-no-results where filtering applies, error/retry and permission denial. Mutations have pending/validation/confirmation and labeled demo-success/failure; unavailable future providers stay Planned. Read-only diagnostics have no invented mutation success state.

## 8. Proposed inputs and outputs

Proposed planning contract: Referral/Conversion/Reward/Payout projections → review state and customer reward summary. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Refer and earn](../../customer/referrals/FEATURE.md)
- [Affiliate information](../../../../../marketing/src/features/affiliates/FEATURE.md)
- [Operator audit history](../audit/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C → Expansion; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Expansion: real persistence/providers and server-authorized audited actions only after UI milestones. Use the same domain operations and private-data boundaries as customer features; no route-visibility security or universal impersonation. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Pending/approved/reversed and payout states distinct.
- [x] UI implemented — Totals match customer demo.
- [x] UI implemented — No live payout implied.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future referral and payout operations list/overview and detail/dialog composition. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Program eligibility, reversal conditions, payout provider and permissions not defined. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
