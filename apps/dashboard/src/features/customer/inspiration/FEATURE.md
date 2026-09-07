# Inspiration discovery

## 1. Purpose

Browse shared public-content references and retain source/provenance without converting them into licensed assets.

## 2. Requirements and source references

- **APP-05** — exact source heading: 8.2 Screen specifications; source lines 271. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **DISC-01** — exact source heading: 9.1 Inspiration library — DISC-01; source lines 316, 318, 320. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **DISC-03** — exact source heading: 9.1 Inspiration library — DISC-01; source lines 324. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **DISC-04** — exact source heading: 9.1 Inspiration library — DISC-01; source lines 326. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/inspiration`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Start with populated grid; search/filter/sort/chips/reset/paginate or saved-only; open detail drawer; inspect source/snapshots; bookmark/note/collect; create inspired draft.

## 6. Fields, validation, filters and actions

Keyword, platform, niche, format, age/date, available view range and sort. Popularity/relevance/freshness/engagement use supplied data; velocity requires two dated snapshots; zero denominators and absent counters remain safe.

**APP-05 — source clauses**

> | APP-05 `/app/inspiration` | Detailed specification in Section 9: search, filters, media grid, metrics, source, save/collections, detail view. | Core-1 |

**DISC-01 — source clauses**

> The default view shows a useful media grid, not a blank query box. Support keyword search, platform, niche, format, date/age range, available view range, sort, active filter chips, clear filters, pagination/load more, and saved-only mode.

> Each card includes permitted thumbnail/preview, format/platform, concise caption, creator, available metrics, publication age, and a bookmark action. Clicking opens a drawer/detail page with source link, metadata, metric observation time, snapshots if available, collection action, notes, and Create draft inspired by this.

> No preview available must show a clean fallback and original link. All counters distinguish unknown from zero. Optional virality labels must explain the heuristic; they are not predictions or guarantees.

**DISC-03 — source clauses**

> DISC-03 Ranking: begin with relevance, popularity, freshness, and engagement where supplied. View velocity requires at least two dated snapshots. Filter/sort calculations must handle absent counters, old posts, and zero denominators.

**DISC-04 — source clauses**

> DISC-04 Cost behavior: browsing/searching the library never initiates a paid scrape per customer. Admin-configured jobs collect shared data; user requests can be queued/limited later. Do not download every referenced video into R2.

## 7. States

Loading, grid, empty dataset, filtered-no-results, source preview unavailable, error/retry, bookmark success, read-only/permission and labeled heuristic if any.

## 8. Proposed inputs and outputs

Inputs: Trend, TrendMetricSnapshot, private Bookmark/Collection/Note; outputs: saved references and source-linked drafts, never imported third-party media. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Collections, bookmarks and notes](../collections/FEATURE.md)
- [Format selection and basic composer](../composer/FEATURE.md)
- [Shared ingestion operations](../../admin/ingestion/FEATURE.md)
- [Shared trend curation](../../admin/trending-content/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1: Core-1 Convex shared indexes/search plus admin-budgeted Apify ingestion. Browsing never triggers a scrape or downloads every referenced video to R2. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Unknown counters differ from zero.
- [x] UI implemented — Source link works with missing preview.
- [x] UI implemented — Saved-only/counts follow changes.
- [x] UI implemented — Draft keeps provenance without granting rights.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future inspiration discovery entry and feature-owned views. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future inspiration discovery input/view contracts; reuse shared IDs and lifecycle records, exclude server secrets. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Ranking weights/heuristic and rights for preview hosting need explicit decisions; velocity unavailable without two observations. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
