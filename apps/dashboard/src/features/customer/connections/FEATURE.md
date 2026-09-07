# Social account connections

## 1. Purpose

Explain eligible accounts, permissions, expiry and reconnect/revoke flows separately from launch status.

## 2. Requirements and source references

- **APP-21** — exact source heading: 8.2 Screen specifications; source lines 287. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-06** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 340. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin manage authorized social connections. Editor/viewer may inspect permitted eligibility display but cannot connect/revoke. Publication consent is separately checked.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/settings/connections`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Inspect platform card; review eligibility/scopes; simulate connect; open account detail; simulate expiry/reconnect or confirmed revoke; return to scheduling.

## 6. Fields, validation, filters and actions

Platform/account display, status, scopes and expiry; never accept passwords or show tokens. Owners/admins operationally manage connections; viewer/editor permission restrictions explicit.

**APP-21 — source clauses**

> | APP-21 `/app/settings/connections` | Instagram/TikTok/YouTube connection cards, eligible account info, connection/reconnect/revoke states, account details, scopes explanation, expiry. Distinguish planned integration from disconnected. | Instagram Core-1; others Core-2 |

**POST-06 — source clauses**

> POST-06 Instagram goes live first when eligible permissions are approved; TikTok/YouTube remain previewable until separately supported. TikTok user consent, preview/privacy/disclosure controls and audits must be implemented to current platform requirements. Do not promise silent publication solely because OAuth succeeded.

## 7. States

Planned, disconnected, connection required, connecting, eligible/connected, expired/reconnect, revoked, error/provider outage and permission denied.

## 8. Proposed inputs and outputs

Inputs: Connection safe metadata and release/role map. Outputs: demo connection-state change and scheduling eligibility context. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Publication review and destination status](../publishing/FEATURE.md)
- [Identity, roles and workspace ownership](../../../shared/identity-access/FEATURE.md)
- [Plans and production availability](../../../../../../packages/product-config/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1 Instagram; Core-2 TikTok/YouTube; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 Instagram; Core-2 TikTok/YouTube: Core-1 Instagram OAuth state binding, token encryption/refresh/revocation; Core-2 platform-specific TikTok/YouTube reviews and permissions. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Planned is not disconnected.
- [x] UI implemented — OAuth success does not imply publication consent.
- [x] UI implemented — Revoke updates dependent scheduling notices.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future social account connections entry and feature-owned views. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future social account connections input/view contracts; reuse shared IDs and lifecycle records, exclude server secrets. | Implemented frontend / shared contract |
| [service-boundary.ts](service-boundary.ts) | Future social account connections integration handoff; actual server/provider modules are planned only for Core-1 Instagram; Core-2 TikTok/YouTube. | Backend pending; documentation boundary |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Exact account types, scopes, redirect URLs and current platform approvals must be verified when integrating. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
