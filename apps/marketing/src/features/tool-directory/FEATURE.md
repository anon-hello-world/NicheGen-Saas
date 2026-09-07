# Public tool directory and detail frame

## 1. Purpose

Make all 19 required tools discoverable through search and grouped cards, with shared detail-page framing.

## 2. Requirements and source references

- **WEB-04** — exact source heading: 7.2 Public route inventory; source lines 218. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **WEB-15** — exact source heading: 7.3 Tool directory coverage — WEB-15; source lines 234, 238, 239, 240, 241, 243. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Visitor; public content also readable by signed-in members.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/tools`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Search tool name/description; filter family; open a concrete detail route; clear search; follow the related dashboard demo CTA.

## 6. Fields, validation, filters and actions

Groups: Calculators, AI/creation, Publishing, Accounts. Each card has label, description, availability, exact slug and owner.

**WEB-04 — source clauses**

> | WEB-04 | `/tools` | Searchable/grouped directory for all tool families below |

**WEB-15 — source clauses**

> All 19 identified reference entry points must have a NicheGen equivalent card and detail page using a shared template. Routes below are proposed NicheGen slugs.

> | Calculators | `engagement-rate-calculator`, `tiktok-engagement-calculator`, `instagram-engagement-calculator`, `tiktok-earnings-calculator` | Inputs, explanation, result, reset, validation; browser-side arithmetic |

> | AI/creation | `ai-influencer-generator`, `ai-ugc-video-generator`, `ugc-ads`, `tiktok-video-generator`, `slideshow-maker`, `meme-generator`, `hook-generator`, `faceless-video-generator`, `avatar-video-generator`, `instagram-reels-maker` | Format-specific preview/input UI linking to the relevant dashboard module; planned generation labeled |

> | Publishing | `tiktok-scheduler`, `social-media-scheduler` | Scheduling explanation, account requirements, calendar preview/demo CTA |

> | Accounts | `warmed-accounts`, `aged-accounts-guide`, `followers-guide` | Managed-service preview and educational alternatives; not a followers-sales checkout |

> Calculator formulas must be explained. Engagement rate uses an explicitly selected denominator (views or followers) and cannot divide by zero. Earnings estimates use editable assumptions and must not be presented as guaranteed income. Do not invent benchmark statistics.

## 7. States

Populated directory, query with no matches and reset; unavailable tool behavior is explained on detail. No empty SEO pages.

## 8. Proposed inputs and outputs

Inputs: the 19 documented tool definitions. Outputs: filtered cards and detail navigation; arithmetic/generation forms remain variant-owned. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Plans and production availability](../../../../../packages/product-config/FEATURE.md)
- [Shared design tokens and primitives](../../../../../packages/ui/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A2; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

No backend for directory. Real creation/publishing is handed off to the appropriate dashboard feature in its later phase. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Exactly all 19 required slugs are represented.
- [x] UI implemented — Search affects cards.
- [x] UI implemented — Every card reaches its tool-specific detail.
- [x] UI implemented — No followers-sales checkout.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future grouped searchable directory. | Implemented frontend / shared contract |
| [tool-detail-frame.tsx](tool-detail-frame.tsx) | Future shared title, explanation, availability and dashboard CTA frame. | Implemented frontend / shared contract |
| [calculator-fields.tsx](calculator-fields.tsx) | Future shared numeric-input/result framing; each calculator owns its stated formula. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Tool copy and calculator estimate defaults are not finalized; no benchmark numbers are supplied. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
