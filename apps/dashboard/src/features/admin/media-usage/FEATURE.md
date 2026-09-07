# Media reuse and quality

## 1. Purpose

Own media reuse and quality for authorized platform operators.

## 2. Requirements and source references

- **ADM-10** — exact source heading: 10. Admin panel requirements; source lines 357. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/admin/media-usage`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Compare most-used and unused assets; inspect reuse counts/quality flags; open linked content and asset details.

## 6. Fields, validation, filters and actions

Asset category, reuse count, quality flag and linked Content; distinguish absent measurement from known zero use.

**ADM-10 — source clauses**

> | ADM-10 `/admin/media-usage` | Most-used/unused assets, reuse counts, linked content, quality flags. |

## 7. States

Known most-used/unused records, missing usage observation and evidence-linked quality flags; no invented quality conclusion.

Loading, populated, empty dataset, filter-no-results where filtering applies, error/retry and permission denial. Mutations have pending/validation/confirmation and labeled demo-success/failure; unavailable future providers stay Planned. Read-only diagnostics have no invented mutation success state.

## 8. Proposed inputs and outputs

Proposed planning contract: Asset/Content references and proposed quality annotations → usage diagnostics and drilldown. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Shared media administration](../media/FEATURE.md)
- [Content inventory and details](../../customer/content/FEATURE.md)
- [Zero-view diagnostics](../zero-view-media/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C → Expansion; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Expansion: real persistence/providers and server-authorized audited actions only after UI milestones. Use the same domain operations and private-data boundaries as customer features; no route-visibility security or universal impersonation. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Reuse count agrees with linked content.
- [x] UI implemented — Zero usage distinguished from unavailable data.
- [x] UI implemented — Quality flags explain evidence.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future media reuse and quality list/overview and detail/dialog composition. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Quality criteria and cross-workspace operator access scope need policy. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
