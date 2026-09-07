# Public product and developer documentation

## 1. Purpose

Getting started, integrations and REST/MCP availability navigation.

## 2. Requirements and source references

- **WEB-10** — exact source heading: 7.2 Public route inventory; source lines 224. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Visitor; public content also readable by signed-in members.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/docs`, `/docs/:slug`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Choose quickstart or integration/API/MCP topic, read steps and availability, enter the matching dashboard screen.

## 6. Fields, validation, filters and actions

Topic, prerequisites, supported/planned status, related route and snippet explanation; no real keys.

**WEB-10 — source clauses**

> | WEB-10 | `/docs` and `/docs/:slug` | Getting started, integration overview, API/MCP navigation and availability |

## 7. States

Directory empty/no-results where listing exists; unavailable detail gets a useful 404. Static article success is readable content, not a service action; no role lock. Sample content is labeled.

## 8. Proposed inputs and outputs

Inputs: original structured editorial records and finite approved slugs. Outputs: static listing/detail pages and valid related links. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Shared editorial presentation](../editorial-frame/FEATURE.md)
- [Public not-found page](../not-found/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A2; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Publication workflow and any admin content source are later; current citations must be checked when articles are actually authored for publication. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Every listed article exists or is visibly unavailable.
- [x] UI implemented — Claims carry dates/sources when published.
- [x] UI implemented — Sample material is labeled.
- [x] UI implemented — No hundreds of empty routes.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Getting started, integrations and REST/MCP availability navigation. Own this feature screen and compose its required interactions. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Exact initial article slugs, final content and publication approval are unspecified. External reference URLs in requirements were not re-investigated in this scaffold. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
