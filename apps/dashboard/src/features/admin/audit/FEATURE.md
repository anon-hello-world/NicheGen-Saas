# Operator audit history

## 1. Purpose

Own operator audit history for authorized platform operators.

## 2. Requirements and source references

- **ADM-23** — exact source heading: 10. Admin panel requirements; source lines 370. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/admin/audit`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Filter actor/action/target/time/result; open record to inspect reason and outcome; follow authorized target detail.

## 6. Fields, validation, filters and actions

Actor/action/target/time/reason/result; valid ordered date range. No edit/delete control on production audit records.

**ADM-23 — source clauses**

> | ADM-23 `/admin/audit` | Actor/action/target/time/reason/result records, filters and detail; immutable in production. |

## 7. States

No audit records, filtered-no-results, permitted target link and deleted/inaccessible target explanation; read-only history.

Loading, populated, empty dataset, filter-no-results where filtering applies, error/retry and permission denial. Mutations have pending/validation/confirmation and labeled demo-success/failure; unavailable future providers stay Planned. Read-only diagnostics have no invented mutation success state.

## 8. Proposed inputs and outputs

Proposed planning contract: Audit events emitted by privileged operations → immutable-history view and target navigation. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Identity, roles and workspace ownership](../../../shared/identity-access/FEATURE.md)
- [Admin navigation and operational shell](../navigation/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C → Core-1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1: real persistence/providers and server-authorized audited actions only after UI milestones. Use the same domain operations and private-data boundaries as customer features; no route-visibility security or universal impersonation. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Privileged demo actions emit matching reason/result records.
- [x] UI implemented — History read-only.
- [ ] Backend pending — Target access checked independently.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future operator audit history list/overview and detail/dialog composition. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future safe operator audit history data and action-intent contracts; shared record identity reused. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Retention, tamper evidence and export requirements are not specified. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
