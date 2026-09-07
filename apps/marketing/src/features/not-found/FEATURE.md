# Public not-found page

## 1. Purpose

Give unknown public destinations a useful route back to NicheGen.

## 2. Requirements and source references

- **WEB-14** — exact source heading: 7.2 Public route inventory; source lines 228. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Visitor; public content also readable by signed-in members.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `*`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Open unknown URL; read concise explanation; return home, browse tools or use browser back.

## 6. Fields, validation, filters and actions

Original heading/body and meaningful home/tools/back actions; no fake search results.

**WEB-14 — source clauses**

> | WEB-14 | Catch-all | Useful 404 page and return navigation |

## 7. States

Not-found is the primary state; loading/error/locked/success are not applicable to this static navigation page.

## 8. Proposed inputs and outputs

Inputs: unknown public URL. Outputs: valid navigation. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Landing page](../landing/FEATURE.md)
- [Public tool directory and detail frame](../tool-directory/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A2; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

No backend; hosting fallback must serve the correct public error page. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Unknown slugs do not render empty SEO templates.
- [x] UI implemented — Return controls reach real destinations.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Give unknown public destinations a useful route back to NicheGen. Own this feature screen and compose its required interactions. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Exact public hosting origin remains unset. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
