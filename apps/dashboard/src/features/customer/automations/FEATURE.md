# Campaign automations

## 1. Purpose

Build, review and manage campaigns across selected accounts and time windows.

## 2. Requirements and source references

- **APP-06** — exact source heading: 8.2 Screen specifications; source lines 272. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-05** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 338. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/automations`, `/app/automations/:id`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Filter campaign list; open/create builder; set date/timezone/frequency/accounts/formats/budget; select existing content or planned generation; review slots; preview launch; pause/resume/cancel; inspect timeline/failures.

## 6. Fields, validation, filters and actions

Start/end ordered; IANA timezone; valid frequency/slots, eligible accounts and non-negative budget. Limits and recurrence conflicts explained; consent requires reviewed content.

**APP-06 — source clauses**

> | APP-06 `/app/automations` and `/:id` | Campaign list, status/budget/account filters, builder with date range/timezone/frequency/accounts/formats, content review, preview launch, pause/resume/cancel, timeline and failures. | Existing media Core-2; AI Expansion |

**POST-05 — source clauses**

> POST-05 Implement UTC storage with IANA timezone context, invalid/past time handling, reschedule/cancel, and refresh token/permission checks. Recurrence respects local calendar dates and daylight-saving changes.

## 7. States

No campaigns, no filtered matches, loading/error, draft/review/running/paused/canceled/failed preview, budget exhaustion and connection-required/planned AI.

## 8. Proposed inputs and outputs

Inputs: Campaign, Content selections, Connections, dates/slots, quote/approval; outputs: per-destination proposed scheduled posts and campaign history. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Content inventory and details](../content/FEATURE.md)
- [Publication review and destination status](../publishing/FEATURE.md)
- [Calendar and post management](../calendar/FEATURE.md)
- [AI quotes, asynchronous jobs and credits](../../../shared/ai-jobs/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B2 → Core-2 existing media; Expansion AI; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-2 existing media; Expansion AI: Core-2 campaign scheduling of existing media; Expansion AI campaigns. Recurrence follows local dates across DST with server claims and bounded budgets. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Review precedes launch preview.
- [x] UI implemented — Paused/canceled slots are reflected in timeline.
- [x] UI implemented — Keyboard editing works.
- [x] UI implemented — Existing media path needs no AI.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future campaign automations entry and feature-owned views. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future campaign automations input/view contracts; reuse shared IDs and lifecycle records, exclude server secrets. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Frequency constraints, collision policy and recurrence DST ambiguity handling are not finalized. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
