# Notification center

## 1. Purpose

Link job, post, account and billing notices to the relevant workspace record.

## 2. Requirements and source references

- **APP-25** — exact source heading: 8.2 Screen specifications; source lines 291. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Each workspace member sees their own permitted notices; read/unread changes are scoped to that user. Following a notice never bypasses target-resource permissions.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/notifications`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Open page or header drawer; filter read/unread if offered; inspect notice; mark read/unread; follow its record link.

## 6. Fields, validation, filters and actions

Type, message, related resource, state and timestamps; unavailable/deleted resource gets explanation instead of a broken primary link.

**APP-25 — source clauses**

> | APP-25 `/app/notifications` | Job/post/account/billing notices, read/unread, relevant record links, empty state. May also be a header drawer. | Core-1 |

## 7. States

Loading, empty inbox, no unread, error/retry, read state changed and permission-limited related record.

## 8. Proposed inputs and outputs

Inputs: Notification and linked Job/ScheduledPost/Connection/Subscription; outputs: read-state mutation and navigation. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Customer navigation and workspace shell](../../../shared/navigation/FEATURE.md)
- [Publication review and destination status](../publishing/FEATURE.md)
- [Social account connections](../connections/FEATURE.md)
- [Subscription, invoices and usage](../billing/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B2 → Core-1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1: Core-1 authorized notice storage/events; delivery channels/preferences depend on settings policy. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Read count agrees with header.
- [x] UI implemented — Links target matching records.
- [x] UI implemented — No cross-workspace notice disclosure.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future notification center entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Drawer plus page is proposed; retention and push/email channels not specified. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
