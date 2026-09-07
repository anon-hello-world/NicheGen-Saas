# Shared trend curation

## 1. Purpose

Own shared trend curation for authorized platform operators.

## 2. Requirements and source references

- **ADM-07** — exact source heading: 10. Admin panel requirements; source lines 354. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/admin/trending-content`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Search/filter source table/grid; open metadata; edit niches/tags; inspect observation times, duplicate/correction flags; preview publish/hide/remove with reason.

## 6. Fields, validation, filters and actions

Source URL/platform/post ID, provenance, metadata/tags, nullable measurements and visibility. Corrections must retain traceable source history.

**ADM-07 — source clauses**

> | ADM-07 `/admin/trending-content` | Source record table/grid, metadata edit, niches/tags, metric timestamps, duplicate/correction flags, publish/hide/remove from library. |

## 7. States

Visible/hidden/removed source, duplicate/correction flag, missing permitted preview and unavailable metric observation.

Loading, populated, empty dataset, filter-no-results where filtering applies, error/retry and permission denial. Mutations have pending/validation/confirmation and labeled demo-success/failure; unavailable future providers stay Planned. Read-only diagnostics have no invented mutation success state.

## 8. Proposed inputs and outputs

Proposed planning contract: Trend/TrendMetricSnapshot/Source → curated visibility/metadata preview and audit event. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Inspiration discovery](../../customer/inspiration/FEATURE.md)
- [Collections, bookmarks and notes](../../customer/collections/FEATURE.md)
- [Shared ingestion operations](../ingestion/FEATURE.md)
- [Operator audit history](../audit/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C → Core-1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1: real persistence/providers and server-authorized audited actions only after UI milestones. Use the same domain operations and private-data boundaries as customer features; no route-visibility security or universal impersonation. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Hiding removes trend from customer discovery without converting it to a deleted licensed Asset.
- [x] UI implemented — Missing metrics remain unavailable.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future shared trend curation list/overview and detail/dialog composition. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Customer saved-reference behavior after hide/remove needs explicit policy; preserve source/removal explanation provisionally. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
