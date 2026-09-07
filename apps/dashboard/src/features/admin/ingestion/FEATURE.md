# Shared ingestion operations

## 1. Purpose

Own shared ingestion operations for authorized platform operators.

## 2. Requirements and source references

- **ADM-06** — exact source heading: 10. Admin panel requirements; source lines 353. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **CORE-01** — exact source heading: CORE-01: Shared ingestion; source lines 425. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **DISC-04** — exact source heading: 9.1 Inspiration library — DISC-01; source lines 326. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/admin/ingestion`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Inspect source list; configure allowed niche/creator/hashtag inputs, schedule and limits; preview run-now; pause/enable; inspect run history/dataset/validation failures.

## 6. Fields, validation, filters and actions

Provider/source, allowed inputs, schedule/budget/limits and run ID/count/cost/errors. Reject invalid/negative limits; collection budget accounts for refreshes, duplicates, filters and optional events.

**ADM-06 — source clauses**

> | ADM-06 `/admin/ingestion` | Source list/configuration, niche/creator/hashtag inputs, schedule/limits, run-now simulation, enabled/paused state, run history and dataset/validation errors. |

**CORE-01 — source clauses**

> Apify runs are triggered by admin-configured schedules/limits. Persist run IDs; process completion through authenticated/validated callbacks or server-side verification; normalize and deduplicate records transactionally. Browsing does not trigger scraping. Collection budgets account for refreshes, duplicates, filters and optional events. Store source provenance and removal state; avoid copying complete external media without the required rights.

**DISC-04 — source clauses**

> DISC-04 Cost behavior: browsing/searching the library never initiates a paid scrape per customer. Admin-configured jobs collect shared data; user requests can be queued/limited later. Do not download every referenced video into R2.

## 7. States

Enabled/paused sources; scheduled/running/completed/failed run previews; missing dataset, malformed record, budget limit and validation errors.

Loading, populated, empty dataset, filter-no-results where filtering applies, error/retry and permission denial. Mutations have pending/validation/confirmation and labeled demo-success/failure; unavailable future providers stay Planned. Read-only diagnostics have no invented mutation success state.

## 8. Proposed inputs and outputs

Proposed planning contract: IngestionSource/Run/Trend/provenance → simulated run and normalized shared-source preview; no per-customer paid browse scrape. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Shared trend curation](../trending-content/FEATURE.md)
- [Provider and model configuration previews](../providers/FEATURE.md)
- [Async job operations](../jobs/FEATURE.md)
- [Inspiration discovery](../../customer/inspiration/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C → Core-1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1: real persistence/providers and server-authorized audited actions only after UI milestones. Persist Apify run IDs, authenticate/validate completion callbacks or verify server-side, normalize/deduplicate transactionally, preserve provenance/removal state and respect rights/budgets. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Run-now is simulation.
- [x] UI implemented — Browsing cannot trigger ingestion.
- [x] UI implemented — Run IDs/errors visible.
- [x] UI implemented — Hide/removal provenance retained.
- [x] UI implemented — Budgets bounded.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future shared ingestion operations list/overview and detail/dialog composition. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future safe shared ingestion operations data and action-intent contracts; shared record identity reused. | Implemented frontend / shared contract |
| [service-boundary.ts](service-boundary.ts) | Future admin-configured Apify run boundary; real adapters/normalization planned under convex/ingestion/ in Core-1. | Backend pending; documentation boundary |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Apify actor/input schema, schedules, budget allocation, dataset licensing and optional request queue limits unresolved. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
