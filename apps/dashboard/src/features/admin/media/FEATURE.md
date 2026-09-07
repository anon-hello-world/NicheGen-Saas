# Shared media administration

## 1. Purpose

Own shared media administration for authorized platform operators.

## 2. Requirements and source references

- **ADM-09** — exact source heading: 10. Admin panel requirements; source lines 356. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **CORE-04** — exact source heading: CORE-04: Uploads and retention; source lines 437. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/admin/media`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Filter UGC/background/video/image/audio/green-screen categories; inspect provenance/license/upload metadata/review/usage; preview upload; safely delete after resolving references.

## 6. Fields, validation, filters and actions

Media kind, provenance/license, MIME/size/dimensions/duration, visibility/review and references. Private customer media not automatically a shared library asset.

**ADM-09 — source clauses**

> | ADM-09 `/admin/media` | UGC/background/video/image/audio/green-screen categories, provenance/license, upload metadata, review, usage and safe deletion. |

**CORE-04 — source clauses**

> Authorize each upload, bound size/type, allocate a workspace key, issue limited upload access, verify object metadata and finalize. Customer-private media is not globally public. Publishing delivery URLs must remain usable for platform processing, with appropriate access and expiration. Define deletion/retention policies and resolve references before deleting used assets.

## 7. States

Pending review, permitted/restricted provenance, unavailable preview, invalid upload and reference-blocked deletion.

Loading, populated, empty dataset, filter-no-results where filtering applies, error/retry and permission denial. Mutations have pending/validation/confirmation and labeled demo-success/failure; unavailable future providers stay Planned. Read-only diagnostics have no invented mutation success state.

## 8. Proposed inputs and outputs

Proposed planning contract: Asset/license/review projections and Content usage → approved catalog metadata or resolved-delete intent. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Owned asset library](../../customer/library/FEATURE.md)
- [Media reuse and quality](../media-usage/FEATURE.md)
- [Content template operations](../templates/FEATURE.md)
- [Operator audit history](../audit/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C → Core-1 basic; Expansion shared AI/UGC; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 basic; Expansion shared AI/UGC: real persistence/providers and server-authorized audited actions only after UI milestones. Use the same domain operations and private-data boundaries as customer features; no route-visibility security or universal impersonation. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — All six media categories represented.
- [x] UI implemented — Used assets require warning/resolution.
- [x] UI implemented — Private media never becomes global by upload alone.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future shared media administration list/overview and detail/dialog composition. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Review/rights policy, upload limits, shared/private visibility and retention periods unresolved. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
