# Social and traffic analytics

## 1. Purpose

Explore content/account performance with honest missing-data and correlation handling.

## 2. Requirements and source references

- **APP-13** — exact source heading: 8.2 Screen specifications; source lines 279. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/analytics`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Filter date/account/platform/content; inspect metric cards/charts and top posts; compare formats; inspect traffic comparison; export the selected view.

## 6. Fields, validation, filters and actions

Date range order, permitted account/content filters and metric availability. Missing measurements excluded from zero counts; traffic comparison labeled correlation, not attribution.

**APP-13 — source clauses**

> | APP-13 `/app/analytics` | Date/account/platform/content filters, metric cards/charts, top posts, format comparisons, zero/missing-data handling, export. Traffic comparison identified as correlation. | Basic Core-2; deeper Expansion |

## 7. States

Loading, no accounts, no observations, no filtered results, error/retry, known zero, unavailable metrics, export success and synthetic-data label.

## 8. Proposed inputs and outputs

Inputs: observed/synthetic metric snapshots and content/account references; outputs: filtered aggregations and proposed local CSV export. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Social account connections](../connections/FEATURE.md)
- [Content inventory and details](../content/FEATURE.md)
- [Zero-view diagnostics](../../admin/zero-view-media/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B2 → Core-2 basic; Expansion deeper; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-2 basic; Expansion deeper: Core-2 authorized richer social measurements; Expansion deeper comparisons. PostHog product analytics is separate from social metrics. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Filters change all relevant panels.
- [x] UI implemented — Missing differs from zero.
- [x] UI implemented — Exported columns match shown metrics.
- [x] UI implemented — No sales-attribution guarantee.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future social and traffic analytics entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Metric definitions, export format and traffic data source need decision; CSV is a proposal. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
