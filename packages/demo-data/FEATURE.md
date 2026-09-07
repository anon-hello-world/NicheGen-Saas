# Central demo record contract

## 1. Purpose

Plan one shared deterministic fixture source for customer/admin UI and public release/help/status previews; the deterministic baseline is implemented in `src/index.ts`.

## 2. Requirements and source references

- **WEB-13** — exact source heading: 7.2 Public route inventory; source lines 227. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-6-3-001** — exact source heading: 6.3 Fixtures; source lines 184. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-6-3-002** — exact source heading: 6.3 Fixtures; source lines 186. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).

## 3. Audience and allowed roles

Fictional demo records only. Marketing consumes an explicitly public projection; dashboard receives the synthetic review graph. No production authority.

## 4. Routes, screens, tabs and dialogs

Embedded/shared capability; no independent public route. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../docs/routes.md).

## 5. User flow and interactions

Future fixtures use stable IDs and a fixed demo clock; dashboard demo controls mutate a local session graph; marketing statically exports an explicitly public subset of the same baseline.

## 6. Fields, validation, filters and actions

At least 24 trends across three niches/two platforms, 12 content records and 12 assets; several campaigns, influencers, accounts, billing histories, tickets and failed jobs. Include edge cases from section 6.3. Public projections exclude user/customer-private/operator data.

**WEB-13 — source clauses**

> | WEB-13 | `/changelog`, `/roadmap`, `/status` | Public release/system information UI sharing demo records with admin |

## 7. States

Future scenarios cover empty/missing/long captions/unavailable previews/no connections/near-limit usage and deterministic failures. Data is always fictional/synthetic, not competitor proof.

## 8. Proposed inputs and outputs

Inputs: future typed synthetic definitions. Outputs: one canonical baseline, public projection and reset seed consumed by dashboard controls; no backend or real personal data. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Conceptual data contracts](../../apps/dashboard/src/shared/data-contracts/FEATURE.md)
- [Plans and production availability](../product-config/FEATURE.md)

[Shared component ownership](../../docs/shared-components.md) and [Data model plan](../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A1; the latest build request authorized all UI phases. [Verification evidence and scope](../../docs/ui-verification.md).

## 11. Deferred backend integration

No live database or provider adapter belongs here. Core-1 production paths exclude demo identity and dataset shortcuts. [Exact future server/configuration locations](../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Baseline IDs match across consumers.
- [x] UI implemented — Dashboard mutations propagate locally.
- [x] UI implemented — Public snapshot matches at build time.
- [x] UI implemented — Reset restores baseline.
- [x] UI implemented — No fixture records exist in current scaffold.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [src/fixture-contract.ts](src/fixture-contract.ts) | Future centralized fixture baseline shape and fixed-clock convention; no records. | Implemented frontend / shared contract |
| [src/public-projection.ts](src/public-projection.ts) | Future public-safe projection boundary for marketing content-ops previews; no projection data or logic. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../docs/routes.md) and [integrations](../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Separate origins cannot share live mutable in-memory state. Static-public versus dashboard-live demo review is an explicit limitation, not permission to start a service. [Repository decision register](../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. Verified through consuming routes / shared checks. Backend pending.**

[Verification report](../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
