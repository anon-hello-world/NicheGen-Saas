# Public and help content operations

## 1. Purpose

Own public and help content operations for authorized platform operators.

## 2. Requirements and source references

- **ADM-21** — exact source heading: 10. Admin panel requirements; source lines 368. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **WEB-13** — exact source heading: 7.2 Public route inventory; source lines 227. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/admin/content-ops`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Switch roadmap/changelog/status incidents/guides/notices; edit content; preview; simulate publish/unpublish with audit and inspect public-safe projection.

## 6. Fields, validation, filters and actions

Record kind/title/body, state/date, related feature/service and audience; require title/body proposal and explicit public/private boundary.

**ADM-21 — source clauses**

> | ADM-21 `/admin/content-ops` | Roadmap, changelog, status incidents, guides and notices editor with preview/publish simulation. |

**WEB-13 — source clauses**

> | WEB-13 | `/changelog`, `/roadmap`, `/status` | Public release/system information UI sharing demo records with admin |

## 7. States

Draft/published/unpublished content; active/resolved incident preview; missing title/body and unpublished public projection.

Loading, populated, empty dataset, filter-no-results where filtering applies, error/retry and permission denial. Mutations have pending/validation/confirmation and labeled demo-success/failure; unavailable future providers stay Planned. Read-only diagnostics have no invented mutation success state.

## 8. Proposed inputs and outputs

Proposed planning contract: Proposed RoadmapItem/ReleaseNote/StatusIncident/Guide/Notice → versioned public or customer projection. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Public changelog](../../../../../marketing/src/features/changelog/FEATURE.md)
- [Public roadmap](../../../../../marketing/src/features/roadmap/FEATURE.md)
- [Public system status](../../../../../marketing/src/features/system-status/FEATURE.md)
- [Customer guides and checklists](../../customer/guide/FEATURE.md)
- [Future demo data and review controls](../../../shared/demo-environment/FEATURE.md)
- [Operator audit history](../audit/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C → Core-1 basic; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 basic: real persistence/providers and server-authorized audited actions only after UI milestones. Use the same domain operations and private-data boundaries as customer features; no route-visibility security or universal impersonation. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — All five content kinds have edit/preview flow.
- [x] UI implemented — Published state matches consumer snapshot.
- [x] UI implemented — Private operator metadata excluded.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future public and help content operations list/overview and detail/dialog composition. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future safe public and help content operations data and action-intent contracts; shared record identity reused. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Static marketing updates require rebuild/snapshot strategy; no live shared backend exists in UI phase. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
