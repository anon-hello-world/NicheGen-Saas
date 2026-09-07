# Community and support links

## 1. Purpose

Own community/help destinations without dead buttons or competitor redirects.

## 2. Requirements and source references

- **APP-00** — exact source heading: 8.1 Shell — APP-00; source lines 255, 257, 259. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/community`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Activate sidebar Community or support affordance; open configured destination when available; otherwise show useful setup/unavailable explanation with Guide/Feedback actions.

## 6. Fields, validation, filters and actions

Configured community/support URLs only; optional Discord icon when configured; no href hash placeholder.

**APP-00 — source clauses**

> Use a workspace switcher, collapsible sidebar, contextual page header, optional trial/usage strip, global create/upload action where relevant, notification center, and user menu.

> Preserve the reference's navigation coverage in this order: Home, Blitz, Inspiration Library, Automations, AI Studio, Influencers, Content, Library, Calendar, Analytics, Warmed Accounts, Upgrade, Refer & Earn, Brand, Guide, Feedback, Community, Settings. Community can have a Discord icon/link once configured. Settings includes Connections and Developers. An admin link is visible only to a real authorized admin in production, or within clearly labeled demo controls.

> On small screens, keep all destinations reachable through the drawer. The active item follows the actual route. Trial/limit strips support trial, paid, free, expired, and near-limit demos without a fabricated live countdown.

## 7. States

Unconfigured explanation, configured external link and accessible focus state; no transactional success or paid lock.

## 8. Proposed inputs and outputs

Inputs: approved public destinations. Outputs: external navigation or local help navigation, never a sent message. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Customer guides and checklists](../guide/FEATURE.md)
- [Feedback and ticket status](../feedback/FEATURE.md)
- [Customer navigation and workspace shell](../../../shared/navigation/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Configuration-dependent; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Configuration-dependent: Owner supplies destination configuration; no Discord/support provider is contacted during scaffold or mock UI. Explanatory destination page is the proposed fallback; all sidebar/help entries remain usable in demo. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Unconfigured link explains state.
- [x] UI implemented — Configured links are NicheGen-owned/approved.
- [x] UI implemented — Guide and Feedback remain available.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future community and support links entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

/app/community is a proposed fallback route; source allows a direct external sidebar link when configured. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
