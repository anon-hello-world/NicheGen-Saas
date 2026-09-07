# Calendar and post management

## 1. Purpose

Inspect and adjust per-destination posts across month, week and agenda views.

## 2. Requirements and source references

- **APP-12** — exact source heading: 8.2 Screen specifications; source lines 278. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-02** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 332. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-03** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 334. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-04** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 336. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-05** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 338. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-06** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 340. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/calendar`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Select view/account/status/timezone; click date to compose; inspect post details/attempts; edit/reschedule/cancel through keyboard-friendly forms; observe simulated status changes from demo control.

## 6. Fields, validation, filters and actions

UTC instant with IANA timezone; reject invalid/past schedules; reveal DST ambiguous/nonexistent local times; selected account must be eligible. Drag is optional, never the sole method.

**APP-12 — source clauses**

> | APP-12 `/app/calendar` | Month/week/agenda modes, account/status filters, timezone, click-to-create, post detail, edit/reschedule/cancel, conflict/validation feedback; drag optional with keyboard/form alternative. | Core-1 |

**POST-02 — source clauses**

> POST-02 Demo path: upload/select fixture media → save draft → choose fixture account → approve → schedule locally → see item in Calendar/Home/Content → simulate status update from demo control. The actual Publish button is unavailable without a live integration.

**POST-03 — source clauses**

> POST-03 Real state model: draft → scheduled → validating → submitting → processing → published. Include canceled, retryable failure, reconnect required, and uncertain/manual review. A timeout after submission requires reconciliation, not immediate blind re-upload.

**POST-04 — source clauses**

> POST-04 Separate post per destination. One destination succeeding while another fails must be visible. Store external request/post IDs, attempt history and useful errors. Save the exact approved content revision and settings.

**POST-05 — source clauses**

> POST-05 Implement UTC storage with IANA timezone context, invalid/past time handling, reschedule/cancel, and refresh token/permission checks. Recurrence respects local calendar dates and daylight-saving changes.

**POST-06 — source clauses**

> POST-06 Instagram goes live first when eligible permissions are approved; TikTok/YouTube remain previewable until separately supported. TikTok user consent, preview/privacy/disclosure controls and audits must be implemented to current platform requirements. Do not promise silent publication solely because OAuth succeeded.

## 7. States

Loading, empty window, no filtered matches, error/retry, conflict, canceled/reconnect/retryable/uncertain and mixed destination results. Narrow-screen default is agenda.

## 8. Proposed inputs and outputs

Inputs: ScheduledPost, approved Content revision and Connections; outputs: reschedule/cancel intent and destination status views. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Publication review and destination status](../publishing/FEATURE.md)
- [Social account connections](../connections/FEATURE.md)
- [Customer home](../home/FEATURE.md)
- [Content inventory and details](../content/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1 Instagram; Core-2 other platforms; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 Instagram; Core-2 other platforms: Core-1 scheduling claims, status reconciliation and token/permission checks; Core-2 additional platform support and recurrence. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Rescheduling changes Home/Content consistently.
- [x] UI implemented — Uncertain submission does not trigger blind retry.
- [x] UI implemented — Keyboard/form alternative works.
- [x] UI implemented — Timezone visible.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future calendar and post management entry and feature-owned views. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future calendar and post management input/view contracts; reuse shared IDs and lifecycle records, exclude server secrets. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Conflict resolution and DST disambiguation policy require explicit choice; do not silently normalize ambiguous times. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
