# Format selection and basic composer

## 1. Purpose

Create an owned-media draft and select the appropriate format editor before explicit publishing review.

## 2. Requirements and source references

- **APP-10** — exact source heading: 8.2 Screen specifications; source lines 276. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-01** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 330. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-02** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 332. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/content/new`, `/app/content/:id/edit`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Choose format or existing draft; upload/select owned media; edit caption; preview and save draft; optionally open format-specific editor; hand off selected destinations and revision for review.

## 6. Fields, validation, filters and actions

Caption, selected assets and format; empty/missing assets explained. Platform eligibility/fields belong to publishing review; preserve inspiration reference without silently copying external media.

**APP-10 — source clauses**

> | APP-10 `/app/content/new`, `/app/content/:id/edit` | Format selection and editors defined below; content preview and scheduling handoff. | Basic composer Core-1; full editor Expansion |

**POST-01 — source clauses**

> The composer supports user media upload/selection, caption, destination(s), platform preview, account eligibility notices, time/timezone, draft save, and explicit review. Per-platform fields and validation differ; do not present one universal set of controls as valid everywhere.

**POST-02 — source clauses**

> POST-02 Demo path: upload/select fixture media → save draft → choose fixture account → approve → schedule locally → see item in Calendar/Home/Content → simulate status update from demo control. The actual Publish button is unavailable without a live integration.

## 7. States

New draft, unsaved/saved, loading/error, missing asset, unsupported format/provider, viewer read-only and scheduling-ready demo.

## 8. Proposed inputs and outputs

Inputs: Asset selection, Content revision and optional Trend reference. Outputs: Content draft and explicit scheduling intent. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Owned asset library](../library/FEATURE.md)
- [Publication review and destination status](../publishing/FEATURE.md)
- [Shared content editor controls](../editor-controls/FEATURE.md)
- [Content inventory and details](../content/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1 basic; Expansion full editors; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 basic; Expansion full editors: Core-1 authorized uploads/draft data; full rendering and generated media Expansion. Existing uploaded videos schedule without AI. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Draft save updates Content.
- [x] UI implemented — Unsaved changes are visible.
- [x] UI implemented — Upload-to-scheduling path requires no generated video.
- [x] UI implemented — Source media rights stay separate.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future format selection and basic composer entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Caption limits and format-specific media constraints require platform evidence during integration. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
