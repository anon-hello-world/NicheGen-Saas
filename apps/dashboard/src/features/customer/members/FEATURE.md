# Workspace membership settings

## 1. Purpose

Manage owner/admin/editor/viewer memberships with explicit access explanations.

## 2. Requirements and source references

- **APP-23** — exact source heading: 8.2 Screen specifications; source lines 289. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner manages membership; delegated admin capabilities must be explicitly defined. Editor/viewer cannot invite, revoke or change roles. No implicit owner transfer/removal.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/settings/members`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

List members; invite by email/role; inspect pending status; edit a permitted role; revoke pending invitation with confirmation; see updated access explanation.

## 6. Fields, validation, filters and actions

Email, role and invitation status; validate email and allowed target role. Last-owner/ownership-transfer policy unresolved; do not silently permit removing final owner.

**APP-23 — source clauses**

> | APP-23 `/app/settings/members` | Owner/admin/editor/viewer list, invitation form, pending/revoked state, role editing and access explanations. | Roles as needed Core-1 |

## 7. States

Loading/error, empty additional members, pending/revoked invitation, successful demo mutation and denied management.

## 8. Proposed inputs and outputs

Inputs: Membership and proposed Invitation metadata; outputs: local invitation/role changes, never a real email. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Identity, roles and workspace ownership](../../../shared/identity-access/FEATURE.md)
- [Profile and workspace settings](../settings/FEATURE.md)
- [User operations](../../admin/users/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1 as needed; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 as needed: Core-1 server role/membership checks and authorized invitation workflow with provider selection. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Viewer cannot manage members.
- [x] UI implemented — Owner privileges explained.
- [x] UI implemented — Demo invite sends no email.
- [x] UI implemented — Role change updates permission previews.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future workspace membership settings entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Which member operations admins can perform, invitation expiration and ownership transfer need definition. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
