# AI Studio

## 1. Purpose

Preview image generation, animation and image editing with explicit settings, quotes and job history.

## 2. Requirements and source references

- **APP-07** — exact source heading: 8.2 Screen specifications; source lines 273. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **CORE-05** — exact source heading: CORE-05: AI expansion; source lines 441. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/ai-studio`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Choose image/animation/edit tab; enter prompt and optional permitted references; select model/settings; inspect quote; simulate job; inspect before/after/output; save simulated result reference to Library.

## 6. Fields, validation, filters and actions

Prompt, optional reference assets, supported model settings and quote. Required inputs vary by tab; references validated for kind/rights; no models falsely marked live.

**APP-07 — source clauses**

> | APP-07 `/app/ai-studio` | Image/animation/edit tabs, prompt, optional references, model selector, settings, quote, job queue/history, before/after or output preview, save to Library. Simulate success/failure; never show fake real generation. | Expansion |

**CORE-05 — source clauses**

> DeepSeek may classify supplied metadata or draft copy; it does not retrieve real social metrics or publish by itself. Later image/video providers use explicit settings, quotes, async jobs and output validation. Reserve/settle/release credits exactly once; track provider cost even on a customer refund. Stop at configured limits and expose cancellation/recovery states.

## 7. States

Empty history, loading/queued/running, simulated success/failure/canceled, missing reference, limit and provider-unavailable; live Planned.

## 8. Proposed inputs and outputs

Inputs: prompts, references and settings; outputs: simulated Job/Asset references and local history, not newly generated images. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [AI quotes, asynchronous jobs and credits](../../../shared/ai-jobs/FEATURE.md)
- [Owned asset library](../library/FEATURE.md)
- [Provider and model configuration previews](../../admin/providers/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B2 → Expansion; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Expansion: Expansion async provider jobs, output validation and exactly-once credit settlement. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Three tabs have different inputs/previews.
- [x] UI implemented — Quote precedes submission.
- [x] UI implemented — Failed preview has recovery.
- [x] UI implemented — Saved output appears in Library only as demo.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future ai studio entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Exact model and tab-specific parameters await provider selection. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
