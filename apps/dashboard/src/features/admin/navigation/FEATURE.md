# Admin navigation and operational shell

## 1. Purpose

Provide an explicitly labeled admin layout within the dashboard application.

## 2. Requirements and source references

- **DOC-10-001** — exact source heading: 10. Admin panel requirements; source lines 344. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **DOC-10-002** — exact source heading: 10. Admin panel requirements; source lines 373. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **DOC-10-003** — exact source heading: 10. Admin panel requirements; source lines 375. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Embedded/shared capability; no independent public route. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Enter only with platform-admin context; browse grouped operations; search where useful; identify current operator; open audit; return to selected workspace.

## 6. Fields, validation, filters and actions

Admin label, grouped module links, current operator, audit link and Back to workspace. Dense tables remain legible and scroll within their region.



## 7. States

Loading/denied operator context; no selected workspace; authorized demo admin; mobile drawer and active route; no customer impersonation.

## 8. Proposed inputs and outputs

Inputs: authorized operator, route groups and selected workspace. Outputs: navigation only; module owners control operations. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Application composition and delivery boundaries](../../../shared/application-composition/FEATURE.md)
- [Identity, roles and workspace ownership](../../../shared/identity-access/FEATURE.md)
- [Operator audit history](../audit/FEATURE.md)
- [Shared design tokens and primitives](../../../../../../packages/ui/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 server role enforcement and immutable audit for cross-workspace operations. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Customer/admin layouts are separate.
- [x] UI implemented — Current operator visible.
- [x] UI implemented — Audit and workspace return are always reachable.
- [x] UI implemented — Hiding a link never grants security.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [admin-shell.tsx](admin-shell.tsx) | Future operational shell and module navigation. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Exact navigation grouping is a NicheGen organizational proposal, not recovered competitor UX. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. Verified through consuming routes / shared checks. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
