# Feedback and ticket status

## 1. Purpose

Collect a bug/feature/other report and let the customer inspect ticket status.

## 2. Requirements and source references

- **APP-19** — exact source heading: 8.2 Screen specifications; source lines 285. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/feedback`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Choose category; enter message; optionally preview attachment; validate; simulate submit; view ticket list/detail and status.

## 6. Fields, validation, filters and actions

Category and non-empty message; attachment type/size follows future upload policy; no sensitive files placed in localStorage.

**APP-19 — source clauses**

> | APP-19 `/app/feedback` | Bug/feature/other form, message, optional attachment preview, validation, mock ticket status/list and confirmation; no real external send in demo. | Core-1 |

## 7. States

Blank/invalid, attachment preview/error, submitting, simulated confirmation, empty ticket list, loading/error and existing ticket statuses.

## 8. Proposed inputs and outputs

Inputs: category/message/optional Asset reference and workspace/user; outputs: local Feedback ticket consumed by admin inbox. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Feedback triage](../../admin/feedback/FEATURE.md)
- [Owned asset library](../library/FEATURE.md)
- [Notification center](../notifications/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1: Core-1 authorized ticket storage; external support delivery/attachments require selected process and authorization. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Demo submit creates corresponding local ticket.
- [x] UI implemented — Validation is accessible.
- [x] UI implemented — No email/support message actually sent.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future feedback and ticket status entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Message length, allowed attachments and live support delivery provider unspecified. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
