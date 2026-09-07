# Identity, roles and workspace ownership

## 1. Purpose

Provide the common identity and authorization contract for workspace-scoped data and platform operations.

## 2. Requirements and source references

- **APP-23** — exact source heading: 8.2 Screen specifications; source lines 289. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-11-001** — exact source heading: 11. Roles and data ownership; source lines 381. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-11-002** — exact source heading: 11. Roles and data ownership; source lines 382. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-11-003** — exact source heading: 11. Roles and data ownership; source lines 383. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-11-004** — exact source heading: 11. Roles and data ownership; source lines 384. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-11-005** — exact source heading: 11. Roles and data ownership; source lines 385. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-11-006** — exact source heading: 11. Roles and data ownership; source lines 386. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-11-007** — exact source heading: 11. Roles and data ownership; source lines 388. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-11-008** — exact source heading: 11. Roles and data ownership; source lines 390. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace members according to their role; platform admin only for operational surfaces. Public demo identity switches are explicitly simulated.

## 4. Routes, screens, tabs and dialogs

Embedded/shared capability; no independent public route. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Resolve membership for the selected workspace; display role restrictions; distinguish billing account ownership from workspace membership; independently validate every live private operation later.

## 6. Fields, validation, filters and actions

Visitor, workspace owner, workspace admin, editor, viewer, platform admin. Owner controls billing ownership; editor scheduling requires owner grant; viewer cannot mutate, connect, bill or publish.

**APP-23 — source clauses**

> | APP-23 `/app/settings/members` | Owner/admin/editor/viewer list, invitation form, pending/revoked state, role editing and access explanations. | Roles as needed Core-1 |

## 7. States

Loading identity, absent membership, denied operation, expired session, demo identity and authorized state must remain distinct. Admin preview identity is not production access.

## 8. Proposed inputs and outputs

Inputs: User, Membership, Workspace, BillingAccount. Outputs: role/permission context and denial reasons; no localStorage authentication or client credential storage. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Plans and production availability](../../../../../packages/product-config/FEATURE.md)
- [Conceptual data contracts](../data-contracts/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 Clerk identity plus Convex membership/role checks on queries, mutations and actions. Any future support access requires explicit authorization, constrained access and audit. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [ ] Backend pending — Cross-workspace access cannot rely on routing.
- [x] UI implemented — Billing subscription is not duplicated per brand.
- [x] UI implemented — Platform admin is independent from owner/admin membership.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [access-contract.ts](access-contract.ts) | Future shared role and scope types and access-state descriptions; no authorization code. | Implemented frontend / shared contract |
| [identity-boundary.ts](identity-boundary.ts) | Future Clerk-to-Convex identity boundary, with server enforcement planned in convex/auth.ts. | Backend pending; documentation boundary |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Exact member-management delegation and support-access workflow need definition before activation. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. Verified through consuming routes / shared checks. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
