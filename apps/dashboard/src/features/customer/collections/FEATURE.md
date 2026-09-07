# Collections, bookmarks and notes

## 1. Purpose

Organize workspace-private bookmarks and notes independently of shared trend records.

## 2. Requirements and source references

- **DISC-02** — exact source heading: 9.1 Inspiration library — DISC-01; source lines 322. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/inspiration?view=collections`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Create named collection; add/remove bookmarked trends; open collection; rename; edit note; confirm delete; return to saved view with updated counts.

## 6. Fields, validation, filters and actions

Collection title and optional private note. Non-empty trimmed title proposed; duplicate-name policy pending; deletion removes organization, not the shared trend or customer asset.

**DISC-02 — source clauses**

> DISC-02 Collections: create/rename/delete collection, add/remove bookmarks, counts, empty state, and persistence. Shared source records are separate from workspace-private bookmarks and notes.

## 7. States

No collections, empty collection, populated list, loading/error/retry, save/delete confirmation and viewer read-only.

## 8. Proposed inputs and outputs

Inputs: workspace/user and Trend IDs; outputs: Collection/Bookmark/Note mutations and derived counts. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Inspiration discovery](../inspiration/FEATURE.md)
- [Identity, roles and workspace ownership](../../../shared/identity-access/FEATURE.md)
- [Future demo data and review controls](../../../shared/demo-environment/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1: Core-1 scoped persistence and membership checks; no paid ingestion on collection changes. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Rename/delete/counts remain consistent.
- [x] UI implemented — Notes stay private.
- [x] UI implemented — Reset/persistence respects non-sensitive demo boundaries.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future collections, bookmarks and notes entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Workspace-shared versus per-user collection visibility is unresolved; proposed route is a view of Inspiration. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
