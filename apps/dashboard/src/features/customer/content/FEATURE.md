# Content inventory and details

## 1. Purpose

Manage owned content independently from reference inspiration and per-destination publication outcomes.

## 2. Requirements and source references

- **APP-09** — exact source heading: 8.2 Screen specifications; source lines 275. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-02** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 332. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-04** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 336. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/content`, `/app/content/:id`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Switch grid/list; search/filter status/format; open detail; edit/duplicate/archive; create from upload/template; select multiple items for explicitly permitted bulk actions.

## 6. Fields, validation, filters and actions

Caption, format, assets, revision, approval and destination status; proposed bulk archive with confirmation rather than unspecified bulk publishing. Preserve the approved revision.

**APP-09 — source clauses**

> | APP-09 `/app/content` and `/:id` | Grid/list of draft/approved/scheduled/published/failed items, format filters, search, detail, edit/duplicate/archive, create from upload/template, bulk selection with meaningful actions. | Uploads Core-1; generators Expansion |

**POST-02 — source clauses**

> POST-02 Demo path: upload/select fixture media → save draft → choose fixture account → approve → schedule locally → see item in Calendar/Home/Content → simulate status update from demo control. The actual Publish button is unavailable without a live integration.

**POST-04 — source clauses**

> POST-04 Separate post per destination. One destination succeeding while another fails must be visible. Store external request/post IDs, attempt history and useful errors. Save the exact approved content revision and settings.

## 7. States

Loading, empty, no matches, error/retry, draft/approved/scheduled/published/failed and mixed destination result; viewer cannot edit.

## 8. Proposed inputs and outputs

Inputs: Content revisions, Asset links and ScheduledPost states. Outputs: drafts/duplicates/archive and editor/scheduling navigation. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Format selection and basic composer](../composer/FEATURE.md)
- [Owned asset library](../library/FEATURE.md)
- [Publication review and destination status](../publishing/FEATURE.md)
- [Calendar and post management](../calendar/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1 uploads; Expansion generators; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 uploads; Expansion generators: Core-1 private persistence and real posting states; Expansion generators/rendering. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Scheduled record agrees with Home/Calendar.
- [x] UI implemented — Per-destination failures visible.
- [x] UI implemented — Duplicating content does not duplicate published posts.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future content inventory and details entry and feature-owned views. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future content inventory and details input/view contracts; reuse shared IDs and lifecycle records, exclude server secrets. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Exact allowed bulk actions and archive retention require confirmation during implementation. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
