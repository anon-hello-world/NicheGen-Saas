# Future demo data and review controls

## 1. Purpose

Plan one deterministic dashboard demo dataset and state graph for UI review without generating any fixtures in this scaffold.

## 2. Requirements and source references

- **DOC-6-2-001** — exact source heading: 6.2 Mock behavior; source lines 173. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-6-2-002** — exact source heading: 6.2 Mock behavior; source lines 174. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-6-2-003** — exact source heading: 6.2 Mock behavior; source lines 175. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-6-2-004** — exact source heading: 6.2 Mock behavior; source lines 176. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-6-2-005** — exact source heading: 6.2 Mock behavior; source lines 177. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-6-2-006** — exact source heading: 6.2 Mock behavior; source lines 178. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-6-2-007** — exact source heading: 6.2 Mock behavior; source lines 179. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-6-2-008** — exact source heading: 6.2 Mock behavior; source lines 180. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace members according to their role; platform admin only for operational surfaces. Public demo identity switches are explicitly simulated.

## 4. Routes, screens, tabs and dialogs

Embedded/shared capability; no independent public route. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Choose review identity/state in developer controls; search/filter/sort actual fixture records; mutate linked views; confirm destructive actions; reset permitted local demo state.

## 6. Fields, validation, filters and actions

Future minimums: 24 inspiration records in three niches/two platforms, 12 content records, 12 assets, several campaigns/influencers/accounts/billing histories/feedback tickets/failed jobs. Stable demo clock; long captions, missing metrics, unavailable previews and near limits. The canonical future records live in packages/demo-data; this dashboard feature owns controls/state, not a duplicate dataset.



## 7. States

Controls expose loading, populated, empty, filtered-no-results, error/retry, permission, plan, provider and success simulations. Every simulated external action is explicitly labeled.

## 8. Proposed inputs and outputs

Inputs: typed future synthetic records. Outputs: coherent local transitions shared by Calendar/Home/Content and admin-to-customer visibility. Persist only non-sensitive settings/drafts/bookmarks; revoke object URLs; never persist uploaded bytes or tokens. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Conceptual data contracts](../data-contracts/FEATURE.md)
- [Plans and production availability](../../../../../packages/product-config/FEATURE.md)
- [Identity, roles and workspace ownership](../identity-access/FEATURE.md)
- [Central demo record contract](../../../../../packages/demo-data/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Remove live production reliance on demo roles and mutations in Core-1. Future API adapters are separate from fixture state. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Reset restores predictable dates and linked records.
- [x] UI implemented — No paid calls or real messages.
- [x] UI implemented — Admin hide updates inspiration.
- [x] UI implemented — Scheduling appears in all three customer views.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [demo-contract.ts](demo-contract.ts) | Future fixture identity, demo clock and shared-state ownership; no datasets or interactions yet. | Implemented frontend / shared contract |
| [demo-controls.tsx](demo-controls.tsx) | Future developer-only review controls and reset entry. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Static marketing cannot react live to a separate Vite process without additional transport. Shared published demo projection is a build snapshot; see decisions. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. Verified through consuming routes / shared checks. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
