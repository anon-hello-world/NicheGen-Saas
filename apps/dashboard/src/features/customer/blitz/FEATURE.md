# Blitz suggestions and angles

## 1. Purpose

Review brand-aware content ideas and turn a selected idea into a draft.

## 2. Requirements and source references

- **APP-04** — exact source heading: 8.2 Screen specifications; source lines 270. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/blitz`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Set format/niche preferences; browse previous/next or accessible list; open idea details; skip/save/edit; create content draft from selection.

## 6. Fields, validation, filters and actions

Idea copy, niche, format and brand-angle reference; preference choices must affect queue; manual edits retain saved/unsaved state.

**APP-04 — source clauses**

> | APP-04 `/app/blitz` | Brand-aware suggestion queue, format/niche preferences, idea detail, skip/save/edit, previous/next, list alternative to swiping; selecting an idea creates a demo content draft. | Expansion |

## 7. States

Loading suggestion preview, populated queue, exhausted/no-match queue, error/retry, saved draft confirmation and Planned live status.

## 8. Proposed inputs and outputs

Inputs: Brand facts/angles and future idea fixtures; outputs: saved idea or Content draft with source angle. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Brand settings and content angles](../brand/FEATURE.md)
- [Content inventory and details](../content/FEATURE.md)
- [Format selection and basic composer](../composer/FEATURE.md)
- [AI quotes, asynchronous jobs and credits](../../../shared/ai-jobs/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B2 → Expansion; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Expansion: Expansion brand-aware suggestions from supplied context; DeepSeek optional, never scraping or publishing. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — List alternative supports keyboard.
- [x] UI implemented — Selection creates the same draft visible in Content.
- [x] UI implemented — Planned suggestions are not an upgrade unlock.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future blitz suggestions and angles entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Ranking of angles and regeneration policy are not specified. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
