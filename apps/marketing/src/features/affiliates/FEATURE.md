# Affiliate information

## 1. Purpose

Explain the planned referral/affiliate offer.

## 2. Requirements and source references

- **WEB-11** — exact source heading: 7.2 Public route inventory; source lines 225. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Visitor; public content also readable by signed-in members.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/affiliates`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Read availability and terms, inspect a program-interest form or unavailable explanation, open referral demo.

## 6. Fields, validation, filters and actions

Program explanation and planned status; proposed interest email/message; no live reward or payout claims.

**WEB-11 — source clauses**

> | WEB-11 | `/contact`, `/affiliates`, `/careers` | Working informational/form UI; no invented vacancies or live referral claims |

## 7. States

Loading/submission-error/retry and demo acknowledgement where a form exists; no openings/program unavailable states; no paid lock.

## 8. Proposed inputs and outputs

Inputs: owner-approved company information and local inquiry fields. Outputs: demo form result or navigation, never a transmitted message. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Privacy draft](../legal-privacy/FEATURE.md)
- [Refer and earn](../../../../dashboard/src/features/customer/referrals/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A2; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Contact delivery and affiliate fulfillment await explicit provider/process decisions; careers receives only genuine published openings. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — No fabricated vacancies, live referral claims or external sends.
- [x] UI implemented — Invalid input has inline feedback.
- [x] UI implemented — Unavailable contacts explain next steps.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Explain the planned referral/affiliate offer. Own this feature screen and compose its required interactions. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Affiliate terms, qualification, reward rates and payout provider are undecided. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
