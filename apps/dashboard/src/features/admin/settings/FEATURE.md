# Platform configuration and maintenance

## 1. Purpose

Own platform configuration and maintenance for authorized platform operators.

## 2. Requirements and source references

- **ADM-24** — exact source heading: 10. Admin panel requirements; source lines 371. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **WEB-16** — exact source heading: 7.4 Pricing configuration — WEB-16; source lines 247, 249. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Platform admin only. Workspace roles do not confer platform privileges. Every eventual privileged operation requires server authorization and audit.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/admin/settings`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Preview plan/release maps and quotas; edit application notice preview; inspect operator roles/integration status; preview maintenance controls with reason.

## 6. Fields, validation, filters and actions

Plan/availability, quota units/limits, notice audience, operator role and integration configured status; valid non-negative limits; never display secrets.

**ADM-24 — source clauses**

> | ADM-24 `/admin/settings` | Plan/availability previews, quotas, application notices, operator roles, integration configuration status and maintenance controls. |

**WEB-16 — source clauses**

> NicheGen prices are not finalized. Put plans in one shared configuration consumed by the website, upgrade page, admin previews, and mock entitlement state. Use Free/Starter/Growth/Pro for layout coverage. If numbers are needed to build the prototype, use clearly labeled illustrative prices, never silently adopt Fastlane's terms as final NicheGen pricing.

> Include price, currency, billing interval, annual total where applicable, workspaces, connected accounts, saved content, posting allowance, storage, optional AI credits, and support. Keep available features separate from planned features. No checkout charge in UI phase. Do not display fake urgency or a trial for every visitor.

## 7. States

Current/preview plan config, negative quota validation, notice unpublished/published preview, unconfigured integration and maintenance confirmation.

Loading, populated, empty dataset, filter-no-results where filtering applies, error/retry and permission denial. Mutations have pending/validation/confirmation and labeled demo-success/failure; unavailable future providers stay Planned. Read-only diagnostics have no invented mutation success state.

## 8. Proposed inputs and outputs

Proposed planning contract: Shared product configuration and proposed operator/maintenance settings → audit-backed preview changes. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Plans and production availability](../../../../../../packages/product-config/FEATURE.md)
- [Provider and model configuration previews](../providers/FEATURE.md)
- [Operator audit history](../audit/FEATURE.md)
- [Identity, roles and workspace ownership](../../../shared/identity-access/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-C → Core-1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1: real persistence/providers and server-authorized audited actions only after UI milestones. Use the same domain operations and private-data boundaries as customer features; no route-visibility security or universal impersonation. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Plan preview updates website/upgrade snapshot consistently.
- [x] UI implemented — Release distinct from price/permission.
- [x] UI implemented — Privileged changes reasoned/audited.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future platform configuration and maintenance list/overview and detail/dialog composition. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Maintenance scope, operator-role delegation and configuration storage need definition. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
