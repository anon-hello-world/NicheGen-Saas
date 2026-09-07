# Shared content editor controls

## 1. Purpose

Share asset picking, copy editing, saved/unsaved feedback and scheduling handoff across the required editors.

## 2. Requirements and source references

- **APP-10** — exact source heading: 8.2 Screen specifications; source lines 276. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **EDIT-01** — exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05; source lines 298. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **EDIT-02** — exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05; source lines 299. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **EDIT-03** — exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05; source lines 300. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **EDIT-04** — exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05; source lines 301. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **EDIT-05** — exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05; source lines 302. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **DOC-8-3-001** — exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05; source lines 296. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **DOC-8-3-002** — exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05; source lines 304. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Embedded/shared capability; no independent public route. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Choose owned/licensed asset; edit copy/format manifest; inspect preview; undo/revert where practical; save draft; pass approved revision to scheduling review.

## 6. Fields, validation, filters and actions

Content ID/revision, asset references, caption and editor manifest. Preserve source inspiration URL without importing unlicensed media. History capacity/undo granularity are not finalized.

**APP-10 — source clauses**

> | APP-10 `/app/content/new`, `/app/content/:id/edit` | Format selection and editors defined below; content preview and scheduling handoff. | Basic composer Core-1; full editor Expansion |

**EDIT-01 — source clauses**

> - EDIT-01 Slideshow: add/remove/reorder slides; edit title/body; choose image/crop/theme/text position; slide navigation; caption; export preview.

**EDIT-02 — source clauses**

> - EDIT-02 Wall of text / meme: background asset, text overlay, typography/alignment/position, crop and duration where relevant.

**EDIT-03 — source clauses**

> - EDIT-03 Video hook + demo: choose hook, upload/select demo footage, scene order, captions/CTA, simple timeline and duration readout.

**EDIT-04 — source clauses**

> - EDIT-04 Green-screen: foreground and background selectors, crop/position/scale, text/audio controls, preview placeholder with accurate missing-asset state.

**EDIT-05 — source clauses**

> - EDIT-05 UGC/avatar/faceless: script, character/reference, voice/language when supported, scene list, model/settings, cost preview, simulated preparation/build states.

## 7. States

Unsaved/saved, missing asset, loading existing draft, validation/error, revert confirmation and permission/provider limitation; full rendering remains deferred.

## 8. Proposed inputs and outputs

Inputs: shared Content/Asset contracts and editor-specific manifest. Outputs: common draft-save intent and publication review handoff. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Owned asset library](../library/FEATURE.md)
- [Format selection and basic composer](../composer/FEATURE.md)
- [Publication review and destination status](../publishing/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B2 → Expansion; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 basic draft persistence; Expansion full rendering, media composition and generated outputs. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Every editor exposes copy, preview, save/unsaved state, asset selection and scheduling handoff.
- [x] UI implemented — Shared controls do not erase format-specific behavior.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [editor-toolbar.tsx](editor-toolbar.tsx) | Future shared save/revert/undo and scheduling handoff controls. | Implemented frontend / shared contract |
| [asset-picker.tsx](asset-picker.tsx) | Future shared owned/licensed asset selection, never implicit trend-media import. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

No rendering engine selected; undo/revert supported where practical per source. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. Verified through consuming routes / shared checks. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
