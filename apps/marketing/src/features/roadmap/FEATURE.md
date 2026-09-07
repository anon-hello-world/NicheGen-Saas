# Public roadmap

## 1. Purpose

Present public roadmap from the same planned public records administered in content operations.

## 2. Requirements and source references

- **WEB-13** — exact source heading: 7.2 Public route inventory; source lines 227. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Visitor; public content also readable by signed-in members.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/roadmap`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Filter/read planned and released initiatives and follow related feature previews.

## 6. Fields, validation, filters and actions

Initiative title/description, state and availability; no invented delivery guarantees.

**WEB-13 — source clauses**

> | WEB-13 | `/changelog`, `/roadmap`, `/status` | Public release/system information UI sharing demo records with admin |

## 7. States

Populated history, empty history, filters with no match where offered, loading/read error for later data, and explicit demo/sample labels; no customer lock.

## 8. Proposed inputs and outputs

Inputs: public projection of content-ops records. Outputs: readable static public information; private admin fields never included. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Public and help content operations](../../../../dashboard/src/features/admin/content-ops/FEATURE.md)
- [Future demo data and review controls](../../../../dashboard/src/shared/demo-environment/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A2; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 publication workflow and rebuild/update mechanism must be chosen for static export. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Public and admin record identities/content agree at the same snapshot.
- [x] UI implemented — Unpublished/private records never leak.
- [x] UI implemented — Incident states include text labels.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Present public roadmap from the same planned public records administered in content operations. Own this feature screen and compose its required interactions. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Cross-app live demo synchronization is not specified; static snapshot is the proposed boundary. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
