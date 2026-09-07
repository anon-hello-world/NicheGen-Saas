# Plans and production availability

## 1. Purpose

Keep public pricing, upgrade, admin previews and demo entitlements consistent through one shared product configuration.

## 2. Requirements and source references

- **WEB-16** — exact source heading: 7.4 Pricing configuration — WEB-16; source lines 247, 249. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-3-001** — exact source heading: 3. Delivery phases and availability; source lines 60. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-3-002** — exact source heading: 3. Delivery phases and availability; source lines 61. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-3-003** — exact source heading: 3. Delivery phases and availability; source lines 62. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-3-004** — exact source heading: 3. Delivery phases and availability; source lines 63. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-3-005** — exact source heading: 3. Delivery phases and availability; source lines 64. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-3-006** — exact source heading: 3. Delivery phases and availability; source lines 65. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-3-007** — exact source heading: 3. Delivery phases and availability; source lines 67. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-3-1-001** — exact source heading: 3.1 State taxonomy; source lines 71. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-3-1-002** — exact source heading: 3.1 State taxonomy; source lines 73. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-3-1-003** — exact source heading: 3.1 State taxonomy; source lines 74. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-3-1-004** — exact source heading: 3.1 State taxonomy; source lines 75. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-3-1-005** — exact source heading: 3.1 State taxonomy; source lines 76. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-3-1-006** — exact source heading: 3.1 State taxonomy; source lines 77. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-3-1-007** — exact source heading: 3.1 State taxonomy; source lines 78. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).
- **DOC-3-1-008** — exact source heading: 3.1 State taxonomy; source lines 80. [Source](../../requirements.md) · [Requirement register](../../docs/source-register.md).

## 3. Audience and allowed roles

Visitors can read public plan/release descriptions; only authorized platform admins may eventually change configuration.

## 4. Routes, screens, tabs and dialogs

Embedded/shared capability; no independent public route. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../docs/routes.md).

## 5. User flow and interactions

Read plan descriptions; change monthly/annual selection; show available versus planned capabilities independently from role/connection status; preview a plan without external checkout.

## 6. Fields, validation, filters and actions

Free/Starter/Growth/Pro; currency, interval, price, annual total, workspaces, connected accounts, saved content, posts, storage, optional AI credits and support. Final amounts and annual allowance semantics remain unresolved.

**WEB-16 — source clauses**

> NicheGen prices are not finalized. Put plans in one shared configuration consumed by the website, upgrade page, admin previews, and mock entitlement state. Use Free/Starter/Growth/Pro for layout coverage. If numbers are needed to build the prototype, use clearly labeled illustrative prices, never silently adopt Fastlane's terms as final NicheGen pricing.

> Include price, currency, billing interval, annual total where applicable, workspaces, connected accounts, saved content, posting allowance, storage, optional AI credits, and support. Keep available features separate from planned features. No checkout charge in UI phase. Do not display fake urgency or a trial for every visitor.

## 7. States

Distinguish Demo, Planned, Available, Upgrade required, Connection required and Temporarily unavailable. Explain locks accessibly; never upsell an unlaunched feature.

## 8. Proposed inputs and outputs

Inputs: proposed plan definitions and release map. Outputs: consistent display and entitlement previews; subscription status remains billing-account data. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Shared design tokens and primitives](../ui/FEATURE.md)

[Shared component ownership](../../docs/shared-components.md) and [Data model plan](../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A1; the latest build request authorized all UI phases. [Verification evidence and scope](../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 validates server-side entitlements against authoritative billing-account state; config is not proof of payment. [Exact future server/configuration locations](../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — All four consumers use one source.
- [x] UI implemented — Annual total is explicit.
- [x] UI implemented — Pricing does not imply a trial for every visitor.
- [x] UI implemented — Permissions and release checks remain separate.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [src/plans.ts](src/plans.ts) | Future shared plan display and limit definitions; no configured prices exist. | Implemented frontend / shared contract |
| [src/availability.ts](src/availability.ts) | Future production release taxonomy distinct from plan and role eligibility. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../docs/routes.md) and [integrations](../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

A small product-config package is justified by explicit cross-app consumption; it is additional to the requested ui package. No amounts, provider variant IDs or secret variable names are supplied. [Repository decision register](../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. Verified through consuming routes / shared checks. Backend pending.**

[Verification report](../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
