# Customer guides and checklists

## 1. Purpose

Teach connection, inspiration, upload, scheduling, billing and planned-feature workflows.

## 2. Requirements and source references

- **APP-18** — exact source heading: 8.2 Screen specifications; source lines 284. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/guide`, `/app/guide/:slug`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Search quickstarts; open article; follow checklist/deep links; return to results; preserve checklist progress where appropriate.

## 6. Fields, validation, filters and actions

Original title/body/category and finite slug; distinguish supported versus planned steps; checklist steps link to matching workspace feature.

**APP-18 — source clauses**

> | APP-18 `/app/guide` and `/:slug` | Searchable quickstart/checklists/articles for connecting accounts, inspiration, uploading, scheduling, billing, planned features. | Core-1 |

## 7. States

Loading/empty/no search results/read error, missing article, checklist completion and unavailable external support.

## 8. Proposed inputs and outputs

Inputs: customer-safe guide records and optional local checklist state; outputs: navigation and progress. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Public and help content operations](../../admin/content-ops/FEATURE.md)
- [Social account connections](../connections/FEATURE.md)
- [Inspiration discovery](../inspiration/FEATURE.md)
- [Publication review and destination status](../publishing/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1: Core-1 guide publication source and scoped progress if needed; no live support sends from demo. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — All six required topics have meaningful articles/checklists.
- [x] UI implemented — Search returns actual records.
- [x] UI implemented — No links to unimplemented empty articles.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future customer guides and checklists entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Initial article slugs and checklist persistence policy are not finalized. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
