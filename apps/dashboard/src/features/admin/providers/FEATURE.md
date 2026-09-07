# Provider and model configuration previews

## 1. Purpose

Own provider and model configuration previews for authorized platform operators.

## 2. Requirements and source references

- **ADM-14** — exact source heading: 10. Admin panel requirements; source lines 361. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **CORE-05** — exact source heading: CORE-05: AI expansion; source lines 441. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/admin/providers`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Browse provider/model; preview enabled flag, capability/settings and credit quote; inspect errors/concurrency/spend and secret-configured status.

## 6. Fields, validation, filters and actions

Provider/model identity, allowed capability/settings, concurrency/spend bounds and configured boolean; never show or accept real secret values in mock UI.

**ADM-14 — source clauses**

> | ADM-14 `/admin/providers` | Provider/model configuration previews, enabled/disabled flags, capability/credit quote fields, errors/concurrency/spend. Show secret-configured status; no secret display. |

**CORE-05 — source clauses**

> DeepSeek may classify supplied metadata or draft copy; it does not retrieve real social metrics or publish by itself. Later image/video providers use explicit settings, quotes, async jobs and output validation. Reserve/settle/release credits exactly once; track provider cost even on a customer refund. Stop at configured limits and expose cancellation/recovery states.

## 7. States

Enabled/disabled provider/model, configured/unconfigured secret status, concurrency/spend limits, quote failure and unavailable capability.

Loading, populated, empty dataset, filter-no-results where filtering applies, error/retry and permission denial. Mutations have pending/validation/confirmation and labeled demo-success/failure; unavailable future providers stay Planned. Read-only diagnostics have no invented mutation success state.

## 8. Proposed inputs and outputs

Proposed planning contract: Proposed provider capability/configuration projection and Job spend → preview changes and status summary. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [AI quotes, asynchronous jobs and credits](../../../shared/ai-jobs/FEATURE.md)
- [Shared ingestion operations](../ingestion/FEATURE.md)
- [Async job operations](../jobs/FEATURE.md)
- [Usage and credit ledger](../credits/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C → Core-1 acquisition; Expansion media AI; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 acquisition; Expansion media AI: real persistence/providers and server-authorized audited actions only after UI milestones. Use the same domain operations and private-data boundaries as customer features; no route-visibility security or universal impersonation. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Secrets represented by status only.
- [x] UI implemented — Model availability not inferred from marketing explainers.
- [x] UI implemented — Enabled state respects release map.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future provider and model configuration previews list/overview and detail/dialog composition. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future safe provider and model configuration previews data and action-intent contracts; shared record identity reused. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Actual models, provider contracts, secret variable names and ceilings are unknown. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
