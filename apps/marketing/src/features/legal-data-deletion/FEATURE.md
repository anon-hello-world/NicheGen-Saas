# Data deletion draft

## 1. Purpose

Provide a structured NicheGen policy draft covering request process, identity verification, deletion/retention, linked media references and social account revocation.

## 2. Requirements and source references

- **WEB-12** — exact source heading: 7.2 Public route inventory; source lines 226. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Visitor; public content also readable by signed-in members.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/data-deletion`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Read draft notice and section navigation; identify the relevant policy procedure; follow configured contact/help instructions.

## 6. Fields, validation, filters and actions

Version/date, clear draft/review-needed label and structured policy sections. Do not invent jurisdiction, entity address, retention periods or guaranteed deletion times.

**WEB-12 — source clauses**

> | WEB-12 | `/privacy`, `/terms`, `/data-deletion` | Structured NicheGen policy drafts; review needed before production collection |

## 7. States

Static readable draft; unavailable contact/process is explained. No simulated legally effective consent or completed deletion; no plan lock.

## 8. Proposed inputs and outputs

Inputs: owner/legal-reviewed policy decisions later. Outputs: reviewable draft content and valid related links. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Contact](../contact/FEATURE.md)
- [Profile and workspace settings](../../../../dashboard/src/features/customer/settings/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A2; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 collection/deletion/retention requires reviewed policy and implemented authorized process. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Page explicitly says draft.
- [x] UI implemented — Unknown legal specifics remain questions.
- [x] UI implemented — Privacy/terms/data-deletion link to each other.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Provide a structured NicheGen policy draft covering request process, identity verification, deletion/retention, linked media references and social account revocation. Own this feature screen and compose its required interactions. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Legal entity, jurisdiction, retention, subprocessors, contact channel and review owner remain unresolved. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
