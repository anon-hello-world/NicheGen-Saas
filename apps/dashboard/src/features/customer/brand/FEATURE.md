# Brand settings and content angles

## 1. Purpose

Maintain approved brand context for content and future suggestions.

## 2. Requirements and source references

- **APP-17** — exact source heading: 8.2 Screen specifications; source lines 283. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin manage brand facts and workspace settings. Editor/viewer see only permitted context; they have no assumed brand-administration permission.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/brand`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Edit facts/products/audience/tone/language/niches/colors/logo/goals; record approved claims/exclusions/angles; save or revert; preview later extraction with manual fallback.

## 6. Fields, validation, filters and actions

Workspace name/facts, product/service list, audience, tone, language, niches, valid color values and permitted logo asset; claims/exclusions stay explicit instead of inferred facts.

**APP-17 — source clauses**

> | APP-17 `/app/brand` | Brand facts, products/services, audience, tone, language, niches, colors/logo, goals, approved claims, exclusions, content angles; edit/save/revert. | Manual Core-1; AI extraction Expansion |

## 7. States

Unconfigured brand, saved/unsaved, validation/error/retry, save/revert confirmation, read-only role and planned extraction.

## 8. Proposed inputs and outputs

Inputs: Workspace/Brand manual facts and Asset reference; outputs: versioned proposed brand context used by Blitz/onboarding. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Workspace and brand onboarding](../onboarding/FEATURE.md)
- [Blitz suggestions and angles](../blitz/FEATURE.md)
- [Owned asset library](../library/FEATURE.md)
- [Identity, roles and workspace ownership](../../../shared/identity-access/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1 manual; Expansion extraction; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 manual; Expansion extraction: Core-1 scoped manual persistence; Expansion website scan/AI extraction with review before accepting claims. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Revert restores last saved facts.
- [x] UI implemented — Blitz reads same brand.
- [x] UI implemented — Unapproved claims do not become marketing facts.
- [x] UI implemented — Viewer cannot edit.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future brand settings and content angles entry and feature-owned views. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future brand settings and content angles input/view contracts; reuse shared IDs and lifecycle records, exclude server secrets. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Version history and exact field requiredness beyond workspace basics are unspecified. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
