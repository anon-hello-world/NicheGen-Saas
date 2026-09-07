# Green-screen editor

## 1. Purpose

Provide the green-screen format-specific editing workflow.

## 2. Requirements and source references

- **EDIT-04** — exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05; source lines 301. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **EDVAR-04** — exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05; source lines 301. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/content/new?format=green-screen`, `/app/content/:id/edit?format=green-screen`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Select foreground/background; adjust crop/position/scale; add text/audio controls; inspect layered preview placeholder; save draft. Use common copy/asset/save/revert controls and hand off to publication review.

## 6. Fields, validation, filters and actions

Owned foreground/background, valid crop/scale/position, text and permitted audio; accurately identify each missing layer.

**EDIT-04 — source clauses**

> - EDIT-04 Green-screen: foreground and background selectors, crop/position/scale, text/audio controls, preview placeholder with accurate missing-asset state.

## 7. States

New draft, existing draft loading, unsaved/saved, missing assets or invalid field, preview unavailable, save error/retry, read-only role. UGC/avatar/faceless additionally expose quoted/preparing/building/failed/simulated-ready and Planned provider states.

## 8. Proposed inputs and outputs

Inputs: Layer manifest with foreground/background/audio Asset references and transforms. Outputs: versioned Content draft and scheduling intent; actual renderer output deferred. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Shared content editor controls](../editor-controls/FEATURE.md)
- [Format selection and basic composer](../composer/FEATURE.md)
- [Owned asset library](../library/FEATURE.md)
- [Publication review and destination status](../publishing/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B2 → Expansion; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Expansion full rendering/provider generation and output validation; ordinary uploaded media can already schedule in Core-1. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Missing foreground versus background distinguished.
- [x] UI implemented — Controls editable locally.
- [x] UI implemented — Placeholder does not claim rendered compositing. Save produces Content revision.
- [x] UI implemented — Source reference never grants asset rights.
- [x] UI implemented — Scheduling requires explicit separate approval.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future green-screen editor body and format controls. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future green-screen manifest only; reuse shared Content and Asset identities. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Query format slug is a proposed view state, not a new mandatory route; final renderer/model settings and practical undo behavior remain unresolved. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
