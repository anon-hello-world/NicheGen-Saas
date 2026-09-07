# Persistent influencers

## 1. Purpose

Manage persistent character identities, consistency references and related content/accounts.

## 2. Requirements and source references

- **APP-08** — exact source heading: 8.2 Screen specifications; source lines 274. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/influencers`, `/app/influencers/:id`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Search/filter gallery; create named character with appearance/reference; preview preparation; inspect variations and linked angles/content/accounts; archive with confirmation.

## 6. Fields, validation, filters and actions

Name, permitted references and appearance metadata. Require name plus appearance/reference proposal; archive must explain linked-content effects.

**APP-08 — source clauses**

> | APP-08 `/app/influencers` and `/:id` | Character gallery, search/filter, creation dialog with name/reference/appearance, variations, consistency references, preparation/ready/failed states, linked angles/content/accounts, archive. | Expansion |

## 7. States

Empty/filtered-no-results, loading/error, preparing/ready/failed, missing reference, archive success and Planned release.

## 8. Proposed inputs and outputs

Inputs: Influencer references/metadata and curated base characters; outputs: character records and links, not live generated likenesses. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Curated base characters](../../admin/base-characters/FEATURE.md)
- [Brand settings and content angles](../brand/FEATURE.md)
- [Content inventory and details](../content/FEATURE.md)
- [AI quotes, asynchronous jobs and credits](../../../shared/ai-jobs/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B2 → Expansion; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Expansion: Expansion generation/consistency operations, reference validation and authorized media storage. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Creation/detail/archive all exist.
- [x] UI implemented — Consistency references stay visible.
- [x] UI implemented — Related content/accounts navigate to owned records.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future persistent influencers entry and feature-owned views. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future persistent influencers input/view contracts; reuse shared IDs and lifecycle records, exclude server secrets. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Consent/reference policy, variation semantics and selected models need definition. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
