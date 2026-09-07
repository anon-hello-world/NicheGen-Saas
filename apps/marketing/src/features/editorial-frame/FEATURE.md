# Shared editorial presentation

## 1. Purpose

Share article typography, metadata and related-link presentation while each editorial family owns its content.

## 2. Requirements and source references

- **WEB-07** — exact source heading: 7.2 Public route inventory; source lines 221. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **WEB-08** — exact source heading: 7.2 Public route inventory; source lines 222. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **WEB-09** — exact source heading: 7.2 Public route inventory; source lines 223. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-7-2-001** — exact source heading: 7.2 Public route inventory; source lines 230. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Visitor; public content also readable by signed-in members.

## 4. Routes, screens, tabs and dialogs

Embedded/shared capability; no independent public route. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Read title/date/evidence context, follow headings, inspect sources and navigate to related real pages.

## 6. Fields, validation, filters and actions

Title, summary, heading structure, body, date/source metadata, sample/availability notices and related links.

**WEB-07 — source clauses**

> | WEB-07 | `/blog` and `/blog/:slug` | Article listing/detail template; original sample editorial content clearly identified |

**WEB-08 — source clauses**

> | WEB-08 | `/compare/:slug`, `/alternatives/:slug`, `/reviews/:slug` | Shared editorial templates, dated/source-backed comparisons when published |

**WEB-09 — source clauses**

> | WEB-09 | `/pricing-guides/:slug`, `/models/:slug` | Editorial templates; model explainer is not proof of a live integration |

## 7. States

Readable populated article; missing detail handled by not-found; absent evidence blocks unsupported published claims. No transactional success/locked state.

## 8. Proposed inputs and outputs

Inputs: family-owned editorial content. Outputs: accessible article frame; no generated articles or crawler. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Shared design tokens and primitives](../../../../../packages/ui/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A2; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Potential content-ops publication projection only after editorial storage and review decisions. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Shared layout does not erase distinct family content.
- [x] UI implemented — Semantic headings and dates are readable at all target widths.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [article-frame.tsx](article-frame.tsx) | Future shared marketing article layout with metadata and evidence notices. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Article storage format is not selected. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. Verified through consuming routes / shared checks. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
