# Owned asset library

## 1. Purpose

Manage uploaded, generated and licensed assets with provenance and safe reference-aware deletion.

## 2. Requirements and source references

- **APP-11** — exact source heading: 8.2 Screen specifications; source lines 277. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **CORE-04** — exact source heading: CORE-04: Uploads and retention; source lines 437. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/library`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Switch tabs/grid/list; use folders or tags; upload temporary preview; inspect metadata/usage; rename; confirm deletion with resolution for referenced content; paginate.

## 6. Fields, validation, filters and actions

MIME, bytes, dimensions/duration, license/provenance and lifecycle. File limits remain configurable pending policy; no invented fixed sizes. Temporary object URLs are revoked.

**APP-11 — source clauses**

> | APP-11 `/app/library` | Uploaded/generated/licensed asset tabs, grid/list, folders or tags, upload preview, media metadata, reference usage, rename/delete and pagination. Distinct from external Inspiration. | Uploads Core-1; shared AI/UGC Expansion |

**CORE-04 — source clauses**

> Authorize each upload, bound size/type, allocate a workspace key, issue limited upload access, verify object metadata and finalize. Customer-private media is not globally public. Publishing delivery URLs must remain usable for platform processing, with appropriate access and expiration. Define deletion/retention policies and resolve references before deleting used assets.

## 7. States

Loading, empty tab, no-match tags, invalid upload, error/retry, upload progress/finalized demo, missing preview, referenced-delete warning and quota/permission states.

## 8. Proposed inputs and outputs

Inputs: owned/licensed file selection and Asset metadata. Outputs: asset references and usage-aware lifecycle changes; no media bytes in localStorage. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Content inventory and details](../content/FEATURE.md)
- [Format selection and basic composer](../composer/FEATURE.md)
- [Shared media administration](../../admin/media/FEATURE.md)
- [Conceptual data contracts](../../../shared/data-contracts/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1 uploads; Expansion AI/UGC; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 uploads; Expansion AI/UGC: Core-1 R2 authorized bounded uploads, workspace object keys, limited upload access, metadata verification/finalize and private delivery; deletion/retention resolves references. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Inspiration references are not assets.
- [x] UI implemented — Generated tab is planned.
- [x] UI implemented — Used asset cannot silently disappear.
- [x] UI implemented — Invalid files have feedback.
- [x] UI implemented — Preview URLs cleaned up.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future owned asset library entry and feature-owned views. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future owned asset library input/view contracts; reuse shared IDs and lifecycle records, exclude server secrets. | Implemented frontend / shared contract |
| [service-boundary.ts](service-boundary.ts) | Future owned asset library integration handoff; actual server/provider modules are planned only for Core-1 uploads; Expansion AI/UGC. | Backend pending; documentation boundary |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Choose tags versus folders in UI phase; upload limits, retention and publication delivery URL lifetime remain undecided. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
