# REST and MCP developer access

## 1. Purpose

Preview scoped API key management and REST/MCP usage while keeping UI and developer authorization consistent.

## 2. Requirements and source references

- **APP-24** — exact source heading: 8.2 Screen specifications; source lines 290. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **CORE-06** — exact source heading: CORE-06: API/MCP expansion; source lines 445. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Proposed default: workspace owner manages scoped developer keys; any admin delegation requires policy. Editor/viewer cannot create/revoke keys. All API operations still enforce caller scope and membership.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/settings/developers`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Read availability/docs; list masked demo keys; choose scopes and simulate create; copy documented non-live snippet; revoke with confirmation; inspect usage.

## 6. Fields, validation, filters and actions

Key label/scopes, masked display, usage and revoke state; never generate a real secret in demo. Snippets explicitly illustrative until endpoint/transport defined.

**APP-24 — source clauses**

> | APP-24 `/app/settings/developers` | API-key list, create/revoke mock, scope selection, masked values, REST/MCP connection snippets, docs links, usage, unavailable state. | Expansion |

**CORE-06 — source clauses**

> REST and MCP call the same authorized operations as the UI. Use hashed/revocable scoped API keys, pagination, rate limits and idempotency. Long operations return job IDs. Neither interface bypasses publication consent, account eligibility, credits, or workspace restrictions.

## 7. States

Planned/unavailable, empty keys, loading/error, simulated create/revoke success, insufficient permission and rate/usage-limit preview.

## 8. Proposed inputs and outputs

Inputs: workspace membership, proposed scopes and key display metadata; outputs: mock key lifecycle and safe snippet intent. Real key hashes stay server-side. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Public product and developer documentation](../../../../../marketing/src/features/documentation/FEATURE.md)
- [Identity, roles and workspace ownership](../../../shared/identity-access/FEATURE.md)
- [Publication review and destination status](../publishing/FEATURE.md)
- [Subscription, invoices and usage](../billing/FEATURE.md)
- [Operator audit history](../../admin/audit/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B2 → Expansion; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Expansion: Expansion hashed/revocable scoped keys; shared authorized operations, pagination/rate limits/idempotency and job IDs. No bypass of consent, eligibility, credits or workspace boundaries. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Keys remain masked/non-live.
- [x] UI implemented — Docs links work.
- [x] UI implemented — Revoke changes local list.
- [x] UI implemented — REST/MCP cannot be presented as broader permissions than UI.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future rest and mcp developer access entry and feature-owned views. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future rest and mcp developer access input/view contracts; reuse shared IDs and lifecycle records, exclude server secrets. | Implemented frontend / shared contract |
| [service-boundary.ts](service-boundary.ts) | Future rest and mcp developer access integration handoff; actual server/provider modules are planned only for Expansion. | Backend pending; documentation boundary |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Public API origin, scope names, REST routes, MCP transport and rate limits are not specified. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
