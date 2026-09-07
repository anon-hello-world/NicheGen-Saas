# Profile and workspace settings

## 1. Purpose

Group related profile/workspace/preferences/privacy controls and link to specialized settings.

## 2. Requirements and source references

- **APP-20** — exact source heading: 8.2 Screen specifications; source lines 286. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace members manage their own permitted profile/preferences; workspace owner/admin manage operational workspace settings. Billing ownership and deletion authority require explicit owner policy; viewer cannot mutate workspace data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/settings`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Switch profile/workspace/notification/preferences/privacy sections; edit permitted values; save/revert; review deletion intent; open billing/usage/members/connections/developers.

## 6. Fields, validation, filters and actions

Profile display fields, workspace basics, notification preferences, timezone/language and privacy/deletion. IANA timezone; non-empty display/workspace names proposed; destructive requests confirmed.

**APP-20 — source clauses**

> | APP-20 `/app/settings` | Profile, workspace, membership, notifications, timezone/language, privacy/deletion, billing and usage navigation. | Core-1 |

## 7. States

Loading/error, saved/unsaved, validation, read-only/denied settings, deletion preview and preference success.

## 8. Proposed inputs and outputs

Inputs: User, Workspace and preference records; outputs: allowed setting changes or deletion intent, not completed live deletion. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Workspace membership settings](../members/FEATURE.md)
- [Social account connections](../connections/FEATURE.md)
- [Subscription, invoices and usage](../billing/FEATURE.md)
- [REST and MCP developer access](../developers/FEATURE.md)
- [Notification center](../notifications/FEATURE.md)
- [Identity, roles and workspace ownership](../../../shared/identity-access/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1: Core-1 authorized settings storage and reviewed deletion/retention workflow; do not delete used media blindly. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Profile preferences do not change another workspace.
- [x] UI implemented — Owner-only actions constrained.
- [x] UI implemented — All specialized settings links resolve.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future profile and workspace settings entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Deletion scope, retention timing and notification delivery options need owner policy. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
