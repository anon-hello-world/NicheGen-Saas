# Authentication entry

## 1. Purpose

Offer email/Google entry, password recovery design and an explicit demo path.

## 2. Requirements and source references

- **APP-01** — exact source heading: 8.2 Screen specifications; source lines 267. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Visitor using entry screens or explicitly public demo; signed-in members continue to their authorized workspace.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/sign-in`, `/sign-up`, `/forgot-password`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Choose sign-in/sign-up/recovery; fill labeled fields; validate; simulate pending/error or demo entry; follow terms. Never claim a real account was created.

## 6. Fields, validation, filters and actions

Validate email and required fields locally. Password policy and Clerk flow details remain undecided; no client-side credential persistence.

**APP-01 — source clauses**

> | APP-01 `/sign-in`, `/sign-up`, `/forgot-password` | Email/Google entry designs, validation, loading/error, terms links, demo entry. Local simulation must not claim real account creation. | Core-1 with Clerk |

## 7. States

Entry, invalid fields, loading, failure/retry, simulated success and existing-session route intent; no payment lock.

## 8. Proposed inputs and outputs

Inputs: local entry intent and email/form fields; outputs: demo identity/navigation only, not a credential or real session. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Workspace and brand onboarding](../onboarding/FEATURE.md)
- [Identity, roles and workspace ownership](../../../shared/identity-access/FEATURE.md)
- [Terms draft](../../../../../marketing/src/features/legal-terms/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A2 → Core-1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1: Clerk supplies real identity, recovery and Google authorization in Core-1; Convex enforces membership. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Terms and demo links work.
- [x] UI implemented — Invalid email is announced.
- [x] UI implemented — Simulated account entry cannot be mistaken for real signup.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future authentication entry entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Clerk routes/redirects and sign-in policy require configuration at implementation time. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
