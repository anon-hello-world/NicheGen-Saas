# Conceptual data contracts

## 1. Purpose

Plan the minimum typed entities used across feature screens without creating a database schema.

## 2. Requirements and source references

- **DOC-12-001** — exact source heading: 12. Minimum data contracts; source lines 394. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-002** — exact source heading: 12. Minimum data contracts; source lines 398. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-003** — exact source heading: 12. Minimum data contracts; source lines 399. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-004** — exact source heading: 12. Minimum data contracts; source lines 400. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-005** — exact source heading: 12. Minimum data contracts; source lines 401. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-006** — exact source heading: 12. Minimum data contracts; source lines 402. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-007** — exact source heading: 12. Minimum data contracts; source lines 403. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-008** — exact source heading: 12. Minimum data contracts; source lines 404. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-009** — exact source heading: 12. Minimum data contracts; source lines 405. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-010** — exact source heading: 12. Minimum data contracts; source lines 406. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-011** — exact source heading: 12. Minimum data contracts; source lines 407. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-012** — exact source heading: 12. Minimum data contracts; source lines 408. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-013** — exact source heading: 12. Minimum data contracts; source lines 409. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-014** — exact source heading: 12. Minimum data contracts; source lines 410. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-015** — exact source heading: 12. Minimum data contracts; source lines 411. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-016** — exact source heading: 12. Minimum data contracts; source lines 412. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-017** — exact source heading: 12. Minimum data contracts; source lines 413. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-018** — exact source heading: 12. Minimum data contracts; source lines 414. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-019** — exact source heading: 12. Minimum data contracts; source lines 415. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-12-020** — exact source heading: 12. Minimum data contracts; source lines 417. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace members according to their role; platform admin only for operational surfaces. Public demo identity switches are explicitly simulated.

## 4. Routes, screens, tabs and dialogs

Embedded/shared capability; no independent public route. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Link a workspace to its billing account and private resources; link shared trends to private bookmarks; create content revisions from licensed assets and destination posts from approved revisions.

## 6. Fields, validation, filters and actions

Stable IDs; ISO times/consistent epochs; integer money in minor units; nullable measurements; explicit enums. Separate content, generation, approval, scheduling and external publication lifecycles.



## 7. States

Missing measurement is unavailable, never zero. Failed jobs retain attempt/cost information. Removed trend provenance remains distinguishable from deleted private assets.

## 8. Proposed inputs and outputs

All conceptual entities and relationship ownership are documented in docs/data-model.md; frontend public types exclude encrypted credentials, key hashes and provider secrets. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

No feature dependency; consumed as described above.

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Design Convex schema and indexes in Core-1; keep private workspace media/content/connections/notes/billing isolated from shared trends. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — No credential fields enter browser records.
- [x] UI implemented — Approved revisions remain identifiable.
- [x] UI implemented — Account-level plan and usage aggregate across allowed workspaces.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [contracts.ts](contracts.ts) | Future shared record references and safe frontend data shapes; typed declarations are implemented in the shared demo model. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Retention periods, exact enum members, database indexes and numeric upload limits are not finalized. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. Verified through consuming routes / shared checks. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
