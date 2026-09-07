# Exploratory engagement preview

## 1. Purpose

Represent unverified comments/interactions and insights as an explicitly exploratory preview.

## 2. Requirements and source references

- **APP-26** — exact source heading: 8.2 Screen specifications; source lines 292. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/engagement`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Read exploratory notice; filter interaction list; open detail; compose a local reply draft; inspect insights without sending.

## 6. Fields, validation, filters and actions

Proposed platform/account/date/type filters, interaction source and reply draft text; no live reply control or claim of confirmed competitor parity.

**APP-26 — source clauses**

> | APP-26 `/app/engagement` | Preview of comments/interactions and insights with filters/detail/reply draft; explicitly exploratory because release scope is unverified in the reference. | Backlog only |

## 7. States

Loading, empty/no matches, error, unavailable integration, reply draft saved and exploratory status.

## 8. Proposed inputs and outputs

Inputs: future synthetic interaction references/insights; outputs: local reply draft only. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Social account connections](../connections/FEATURE.md)
- [Content inventory and details](../content/FEATURE.md)
- [Plans and production availability](../../../../../../packages/product-config/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B2 → Backlog only; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Backlog only: Backlog: define product/release scope and eligible official APIs before any integration. LinkedIn/Reddit remain documented unverified backlog, not advertised. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Every screen explains exploratory scope.
- [x] UI implemented — Filters/detail/reply draft meaningful.
- [x] UI implemented — No external reply/send.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future exploratory engagement preview entry and feature-owned views. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Release scope, supported interactions/platforms and data access unverified; no activation milestone promised. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
