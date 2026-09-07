# Customer navigation and workspace shell

## 1. Purpose

Keep every customer module reachable while showing the current workspace, plan/usage context and account controls.

## 2. Requirements and source references

- **APP-00** — exact source heading: 8.1 Shell — APP-00; source lines 255, 257, 259. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-8-2-001** — exact source heading: 8.2 Screen specifications; source lines 263. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace members according to their role; platform admin only for operational surfaces. Public demo identity switches are explicitly simulated.

## 4. Routes, screens, tabs and dialogs

Embedded/shared capability; no independent public route. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Switch workspace; collapse sidebar or open mobile drawer; navigate in source order; use global create/upload where relevant; open notices or user menu; retain access to bottom settings.

## 6. Fields, validation, filters and actions

Home, Blitz, Inspiration Library, Automations, AI Studio, Influencers, Content, Library, Calendar, Analytics, Warmed Accounts, Upgrade, Refer & Earn, Brand, Guide, Feedback, Community, Settings. Settings exposes Connections and Developers.

**APP-00 — source clauses**

> Use a workspace switcher, collapsible sidebar, contextual page header, optional trial/usage strip, global create/upload action where relevant, notification center, and user menu.

> Preserve the reference's navigation coverage in this order: Home, Blitz, Inspiration Library, Automations, AI Studio, Influencers, Content, Library, Calendar, Analytics, Warmed Accounts, Upgrade, Refer & Earn, Brand, Guide, Feedback, Community, Settings. Community can have a Discord icon/link once configured. Settings includes Connections and Developers. An admin link is visible only to a real authorized admin in production, or within clearly labeled demo controls.

> On small screens, keep all destinations reachable through the drawer. The active item follows the actual route. Trial/limit strips support trial, paid, free, expired, and near-limit demos without a fabricated live countdown.

## 7. States

Trial, paid, free, expired and near-limit strips have explicit demo examples; no fictitious live countdown. Missing community/support URL opens an explanatory state. One active item follows the route.

## 8. Proposed inputs and outputs

Inputs: selected workspace, role, usage, plan/release and notifications. Outputs: navigation and workspace selection; each feature owns its records. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Community and support links](../../features/customer/community/FEATURE.md)
- [Notification center](../../features/customer/notifications/FEATURE.md)
- [Profile and workspace settings](../../features/customer/settings/FEATURE.md)
- [Identity, roles and workspace ownership](../identity-access/FEATURE.md)
- [Plans and production availability](../../../../../packages/product-config/FEATURE.md)
- [Shared design tokens and primitives](../../../../../packages/ui/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Resolve live memberships and usage in Core-1; community link becomes external only after an owner configures its destination. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Navigation order matches APP-00.
- [x] UI implemented — Long sidebar scrolls independently.
- [x] UI implemented — Only one destination is active.
- [x] UI implemented — All routes reachable at narrow widths.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [customer-shell.tsx](customer-shell.tsx) | Future shell composition, trial strip and responsive navigation. | Implemented frontend / shared contract |
| [workspace-switcher.tsx](workspace-switcher.tsx) | Future dashboard-specific workspace selection; not a cross-app ui primitive. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

No live Discord/support destination or trial policy is supplied. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. Verified through consuming routes / shared checks. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
