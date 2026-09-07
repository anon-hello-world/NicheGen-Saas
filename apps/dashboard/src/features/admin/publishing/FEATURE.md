# Publishing queue and reconciliation

## 1. Purpose

Own publishing queue and reconciliation for authorized platform operators.

## 2. Requirements and source references

- **ADM-13** — exact source heading: 10. Admin panel requirements; source lines 360. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **CORE-02** — exact source heading: CORE-02: Reliable publishing; source lines 429. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/admin/publishing`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Inspect per-destination queue; filter failed/uncertain/expired-connection states; drill into account errors/attempts; preview reconciliation or pause controls.

## 6. Fields, validation, filters and actions

Destination, approved revision, external IDs, status/error, account expiry and pause reason; reconcile ambiguous submissions instead of blind re-upload.

**ADM-13 — source clauses**

> | ADM-13 `/admin/publishing` | Destination queue, failed/uncertain posts, expired connections, per-account errors, reconciliation action, pause controls. |

**CORE-02 — source clauses**

> Use official APIs with OAuth state binding, required permissions, token encryption/refresh/revocation, media validation, server-side membership/plan checks, transactional job claims, bounded retries, and status reconciliation. Late/duplicate callbacks cannot move a terminal published record backward. Platform-specific fields must follow current docs at implementation time. No success state without external confirmation sufficient for that platform.

## 7. States

Failed/uncertain/processing/published destinations, expired connection, paused queue and mixed outcomes across destinations.

Loading, populated, empty dataset, filter-no-results where filtering applies, error/retry and permission denial. Mutations have pending/validation/confirmation and labeled demo-success/failure; unavailable future providers stay Planned. Read-only diagnostics have no invented mutation success state.

## 8. Proposed inputs and outputs

Proposed planning contract: ScheduledPost/Connection/Job → audit-backed reconciliation/pause intent and customer status projection. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Publication review and destination status](../../customer/publishing/FEATURE.md)
- [Calendar and post management](../../customer/calendar/FEATURE.md)
- [Social account connections](../../customer/connections/FEATURE.md)
- [Async job operations](../jobs/FEATURE.md)
- [Operator audit history](../audit/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C → Core-1; more platforms Core-2; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1; more platforms Core-2: real persistence/providers and server-authorized audited actions only after UI milestones. Use the same domain operations and private-data boundaries as customer features; no route-visibility security or universal impersonation. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Mixed destination outcomes persist.
- [x] UI implemented — Late callback cannot regress published.
- [x] UI implemented — Reconnect required distinct from provider outage.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future publishing queue and reconciliation list/overview and detail/dialog composition. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future safe publishing queue and reconciliation data and action-intent contracts; shared record identity reused. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Pause scope, reconciliation evidence and operator retry policy must be defined with each platform. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
