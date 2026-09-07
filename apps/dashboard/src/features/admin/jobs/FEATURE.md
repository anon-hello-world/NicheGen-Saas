# Async job operations

## 1. Purpose

Own async job operations for authorized platform operators.

## 2. Requirements and source references

- **ADM-12** — exact source heading: 10. Admin panel requirements; source lines 359. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/admin/jobs`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Switch ingestion/generation/render/publishing tabs; filter state; open attempts/cost/timing/input/output references; preview retry/cancel with confirmation and reason.

## 6. Fields, validation, filters and actions

Kind, status, workspace, idempotency/provider request IDs, attempt/quote/cost/error and timings. Uncertain publishing jobs route to reconciliation before retry.

**ADM-12 — source clauses**

> | ADM-12 `/admin/jobs` | Ingestion/generation/render/publishing job tabs, state filters, attempts, costs, timings, input/output references, retry/cancel simulation. |

## 7. States

Queued/running/succeeded/failed/canceled across ingestion/generation/render/publishing; uncertain submission requires reconciliation; costs survive failures.

Loading, populated, empty dataset, filter-no-results where filtering applies, error/retry and permission denial. Mutations have pending/validation/confirmation and labeled demo-success/failure; unavailable future providers stay Planned. Read-only diagnostics have no invented mutation success state.

## 8. Proposed inputs and outputs

Proposed planning contract: Job/attempts/Usage → simulated retry/cancel and audit event with preserved history. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Shared ingestion operations](../ingestion/FEATURE.md)
- [Publishing queue and reconciliation](../publishing/FEATURE.md)
- [Provider and model configuration previews](../providers/FEATURE.md)
- [AI quotes, asynchronous jobs and credits](../../../shared/ai-jobs/FEATURE.md)
- [Operator audit history](../audit/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C → Core-1; generation/render Expansion; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1; generation/render Expansion: real persistence/providers and server-authorized audited actions only after UI milestones. Use the same domain operations and private-data boundaries as customer features; no route-visibility security or universal impersonation. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Four job tabs meaningful.
- [x] UI implemented — Costs remain recorded after failures.
- [ ] Backend pending — Retry bounded in live plan.
- [x] UI implemented — Cancel has appropriate outcome/limits.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future async job operations list/overview and detail/dialog composition. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future safe async job operations data and action-intent contracts; shared record identity reused. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Provider cancellation guarantees and exact job retry limits are deferred. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
