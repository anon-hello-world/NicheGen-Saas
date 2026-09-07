# Product feature overview

## 1. Purpose

Explain every product module with availability and relevant deep links.

## 2. Requirements and source references

- **WEB-02** — exact source heading: 7.2 Public route inventory; source lines 216. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Visitor; public content also readable by signed-in members.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/features`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Browse discovery, suggestions, editors, automations, Studio, influencers, assets, publishing, analytics and managed accounts; inspect a preview; enter its relevant demo.

## 6. Fields, validation, filters and actions

Module title, purpose, preview, availability label and destination; descriptions must distinguish Core-1, Core-2 and Expansion.

**WEB-02 — source clauses**

> | WEB-02 | `/features` | All product modules, screenshots/previews, availability and relevant deep links |

## 7. States

Planned modules remain explained; unavailable preview has meaningful copy; no paid upgrade for unreleased capability.

## 8. Proposed inputs and outputs

Inputs: public module descriptions and release map. Outputs: module-specific navigation. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Plans and production availability](../../../../../packages/product-config/FEATURE.md)
- [Landing page](../landing/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A2; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

No generation/publishing on this page; update live status from authoritative release configuration later. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Every major family in section 16 is discoverable.
- [x] UI implemented — Deep links enter the matching feature.
- [x] UI implemented — Previews never imply live integrations.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Explain every product module with availability and relevant deep links. Own this feature screen and compose its required interactions. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Preview artwork and final marketing copy remain original UI-phase work. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
