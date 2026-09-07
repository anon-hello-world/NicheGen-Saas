# Workspace and brand onboarding

## 1. Purpose

Collect workspace/niche preferences and allow manual brand setup before any website scanning.

## 2. Requirements and source references

- **APP-02** — exact source heading: 8.2 Screen specifications; source lines 268. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Visitor using entry screens or explicitly public demo; signed-in members continue to their authorized workspace.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/onboarding`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Enter workspace name/niche → select country/timezone/language/goal → provide website or manual facts → review → complete demo setup; back/next preserve entries.

## 6. Fields, validation, filters and actions

Required workspace/niche; valid IANA timezone; valid URL when website supplied. Manual brand fallback must remain usable after scan preview/error. Country/language option sets pending.

**APP-02 — source clauses**

> | APP-02 `/onboarding` | Workspace name, niche, country/timezone, language, goal, website or manual brand info; step navigation, validation, progress, completion. Manual entry works first; website scan has preview/error/fallback states. | Manual Core-1; scan Expansion |

## 7. States

Step progress, invalid field, scan preview/loading/error/fallback, completion and previously configured workspace; no live scan.

## 8. Proposed inputs and outputs

Inputs: workspace, niche, country/timezone, language, goal, website/manual facts; outputs: draft Workspace/Brand and setup completion context. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Brand settings and content angles](../brand/FEATURE.md)
- [Customer home](../home/FEATURE.md)
- [Customer navigation and workspace shell](../../../shared/navigation/FEATURE.md)
- [Identity, roles and workspace ownership](../../../shared/identity-access/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A2 → Core-1; scan Expansion; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1; scan Expansion: Manual workspace creation and authorization Core-1; website extraction/AI Expansion. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Manual completion works without URL/secret.
- [x] UI implemented — Back preserves data.
- [x] UI implemented — Completed workspace appears in home/switcher.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future workspace and brand onboarding entry and feature-owned views. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future workspace and brand onboarding input/view contracts; reuse shared IDs and lifecycle records, exclude server secrets. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Requiredness beyond name/niche and supported country/language list are proposed, not specified. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
