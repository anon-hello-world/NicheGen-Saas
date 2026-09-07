# Operational overview

## 1. Purpose

Own operational overview for authorized platform operators.

## 2. Requirements and source references

- **ADM-01** — exact source heading: 10. Admin panel requirements; source lines 348. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/admin`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Inspect customers/workspaces, subscriptions, ingestion health, posting results, queue, spend and alerts; drill into the matching operational module.

## 6. Fields, validation, filters and actions

Aggregate time window/currency must be clear; synthetic metrics labeled; unknown provider costs remain unavailable.

**ADM-01 — source clauses**

> | ADM-01 `/admin` | Overview: customers/workspaces, active subscriptions, ingestion health, posting success/failures, job queue, spend and alerts. Synthetic data labeled. |

## 7. States

No workspaces/subscriptions, healthy ingestion, failed posting, pending queue, unknown cost and spend-alert examples; all aggregates labeled synthetic.

Loading, populated, empty dataset, filter-no-results where filtering applies, error/retry and permission denial. Mutations have pending/validation/confirmation and labeled demo-success/failure; unavailable future providers stay Planned. Read-only diagnostics have no invented mutation success state.

## 8. Proposed inputs and outputs

Proposed planning contract: Workspace/Subscription/IngestionRun/ScheduledPost/Job/Usage aggregates → linked operational summaries. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Shared ingestion operations](../ingestion/FEATURE.md)
- [Publishing queue and reconciliation](../publishing/FEATURE.md)
- [Async job operations](../jobs/FEATURE.md)
- [Subscription operations](../subscriptions/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C → Core-1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1: real persistence/providers and server-authorized audited actions only after UI milestones. Use the same domain operations and private-data boundaries as customer features; no route-visibility security or universal impersonation. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Overview counts reconcile with underlying records.
- [x] UI implemented — Alert links identify relevant run/post/job.
- [x] UI implemented — No synthetic number presented as live.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future operational overview list/overview and detail/dialog composition. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Exact metric windows, spend thresholds and aggregation definitions need agreement. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
