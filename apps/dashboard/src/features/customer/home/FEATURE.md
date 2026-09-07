# Customer home

## 1. Purpose

Summarize workspace setup, inspiration, recent content, upcoming posts, connections and usage.

## 2. Requirements and source references

- **APP-03** — exact source heading: 8.2 Screen specifications; source lines 269. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Open selected workspace; complete relevant setup actions; inspect inspiration or upcoming post; follow detail links; inspect seven-day synthetic metrics.

## 6. Fields, validation, filters and actions

Checklist links reflect actual local state; seven-day window anchored to demo clock; missing metrics display unavailable. No invented live totals.

**APP-03 — source clauses**

> | APP-03 `/app` | Setup checklist, relevant inspiration, upcoming posts, recent content, connected accounts, usage, seven-day demo metrics, useful empty state. | Core-1 |

## 7. States

First workspace empty, populated overview, loading/error/retry, no connections, near-limit usage and labeled demo metrics.

## 8. Proposed inputs and outputs

Inputs: Workspace, Trend/Bookmark, Content, ScheduledPost, Connection, Usage and synthetic seven-day measures; outputs: feature navigation. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Inspiration discovery](../inspiration/FEATURE.md)
- [Content inventory and details](../content/FEATURE.md)
- [Calendar and post management](../calendar/FEATURE.md)
- [Social account connections](../connections/FEATURE.md)
- [Subscription, invoices and usage](../billing/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1: Core-1 authorized workspace aggregates and real post/account status; richer metrics remain Core-2. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Scheduled demo item appears here and Calendar/Content.
- [x] UI implemented — Setup links are useful.
- [x] UI implemented — Unknown values are not zero.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future customer home entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Exact seven-day metric definitions and timezone aggregation rules need UI-contract decisions. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
