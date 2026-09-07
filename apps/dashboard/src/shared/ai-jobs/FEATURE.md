# AI quotes, asynchronous jobs and credits

## 1. Purpose

Own the common future AI job boundary used by Studio, editors, brand scan, suggestions and influencers.

## 2. Requirements and source references

- **CORE-05** — exact source heading: CORE-05: AI expansion; source lines 441. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace members according to their role; platform admin only for operational surfaces. Public demo identity switches are explicitly simulated.

## 4. Routes, screens, tabs and dialogs

Embedded/shared capability; no independent public route. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Collect explicit settings; obtain quote; reserve allowance; enqueue job; inspect progress/cancel/recover; validate output; settle or release credit reservation exactly once; retain provider cost even on refund.

## 6. Fields, validation, filters and actions

Job kind, model/settings, permitted references, quote/cost, provider request ID, attempts, limit and error. Exact models/provider settings and credit conversion are deferred.

**CORE-05 — source clauses**

> DeepSeek may classify supplied metadata or draft copy; it does not retrieve real social metrics or publish by itself. Later image/video providers use explicit settings, quotes, async jobs and output validation. Reserve/settle/release credits exactly once; track provider cost even on a customer refund. Stop at configured limits and expose cancellation/recovery states.

## 7. States

Quoted, preparing/building, succeeded, failed, canceled, recovering, quota-exhausted and provider-unavailable; all UI results are simulations until Expansion.

## 8. Proposed inputs and outputs

Inputs: workspace, supplied metadata or owned references, settings, budget. Outputs: Job and validated Asset/Content proposal plus Usage ledger events. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [AI Studio](../../features/customer/ai-studio/FEATURE.md)
- [Subscription, invoices and usage](../../features/customer/billing/FEATURE.md)
- [Provider and model configuration previews](../../features/admin/providers/FEATURE.md)
- [Async job operations](../../features/admin/jobs/FEATURE.md)
- [Usage and credit ledger](../../features/admin/credits/FEATURE.md)
- [Conceptual data contracts](../data-contracts/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B2 → Expansion; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Expansion: optional DeepSeek classifies supplied metadata/drafts copy only; evaluate Higgsfield/fal.ai/PixVerse/BytePlus media families. Bounded async jobs and output validation share billing reservations. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — No simulated generation is called a real result.
- [x] UI implemented — Cancellation has a recovery state.
- [x] UI implemented — Credit settlement is idempotent.
- [x] UI implemented — Configured limits stop submissions.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [job-contract.ts](job-contract.ts) | Future common AI request/quote/job lifecycle and usage contract. | Implemented frontend / shared contract |
| [service-boundary.ts](service-boundary.ts) | Future adapter boundary only; actual provider implementations are planned under convex/ai/ during Expansion. | Backend pending; documentation boundary |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Provider/model choice, costs, cancellation guarantees and permitted reference rules need current evidence at integration time. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. Verified through consuming routes / shared checks. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
