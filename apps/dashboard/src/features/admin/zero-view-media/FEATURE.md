# Zero-view diagnostics

## 1. Purpose

Own zero-view diagnostics for authorized platform operators.

## 2. Requirements and source references

- **ADM-11** — exact source heading: 10. Admin panel requirements; source lines 358. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/admin/zero-view-media`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Filter age/source; list posts/assets with measured zero views; inspect measurement time/source and linked publication/content.

## 6. Fields, validation, filters and actions

Only available zero-view measurements qualify; null counters excluded. Age/source filters use documented timestamps.

**ADM-11 — source clauses**

> | ADM-11 `/admin/zero-view-media` | Posts/assets with available zero-view measurements, age/source filters, drilldown; unavailable data excluded from zero counts. |

## 7. States

Known zero, known positive and unknown measurements remain distinct; null observations excluded from zero results.

Loading, populated, empty dataset, filter-no-results where filtering applies, error/retry and permission denial. Mutations have pending/validation/confirmation and labeled demo-success/failure; unavailable future providers stay Planned. Read-only diagnostics have no invented mutation success state.

## 8. Proposed inputs and outputs

Proposed planning contract: ScheduledPost/Asset/MetricSnapshot → zero-view diagnostic rows and drilldown. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Social and traffic analytics](../../customer/analytics/FEATURE.md)
- [Publishing queue and reconciliation](../publishing/FEATURE.md)
- [Shared media administration](../media/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C → Core-2; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-2: real persistence/providers and server-authorized audited actions only after UI milestones. Use the same domain operations and private-data boundaries as customer features; no route-visibility security or universal impersonation. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Null/missing views never counted as zero.
- [x] UI implemented — Observation date shown.
- [x] UI implemented — No unsupported quality/causality claim.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future zero-view diagnostics list/overview and detail/dialog composition. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Minimum age and refresh cadence not specified; diagnostics are observations, not proof of failed content. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
