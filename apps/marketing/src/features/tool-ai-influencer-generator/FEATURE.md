# AI influencer generator preview

## 1. Purpose

Provide the required ai-influencer-generator entry point with specific educational/input preview and dashboard handoff.

## 2. Requirements and source references

- **WEB-15** — exact source heading: 7.3 Tool directory coverage — WEB-15; source lines 234, 238, 239, 240, 241, 243. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **TOOL-05** — exact source heading: 7.3 Tool directory coverage — WEB-15; source lines 239. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Visitor; public content also readable by signed-in members.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/tools/ai-influencer-generator`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Read purpose and availability → enter or inspect format-specific inputs → review explicitly simulated preview/explanation → open the related dashboard module.

## 6. Fields, validation, filters and actions

Proposed name, appearance brief and permitted character reference; show character-preparation preview and related gallery CTA. Require a description or permitted reference before simulated preview; no real generated identity or provider claims.

**WEB-15 — source clauses**

> All 19 identified reference entry points must have a NicheGen equivalent card and detail page using a shared template. Routes below are proposed NicheGen slugs.

> | Calculators | `engagement-rate-calculator`, `tiktok-engagement-calculator`, `instagram-engagement-calculator`, `tiktok-earnings-calculator` | Inputs, explanation, result, reset, validation; browser-side arithmetic |

> | AI/creation | `ai-influencer-generator`, `ai-ugc-video-generator`, `ugc-ads`, `tiktok-video-generator`, `slideshow-maker`, `meme-generator`, `hook-generator`, `faceless-video-generator`, `avatar-video-generator`, `instagram-reels-maker` | Format-specific preview/input UI linking to the relevant dashboard module; planned generation labeled |

> | Publishing | `tiktok-scheduler`, `social-media-scheduler` | Scheduling explanation, account requirements, calendar preview/demo CTA |

> | Accounts | `warmed-accounts`, `aged-accounts-guide`, `followers-guide` | Managed-service preview and educational alternatives; not a followers-sales checkout |

> Calculator formulas must be explained. Engagement rate uses an explicitly selected denominator (views or followers) and cannot divide by zero. Earnings estimates use editable assumptions and must not be presented as guaranteed income. Do not invent benchmark statistics.

## 7. States

Initial/missing-input state, meaningful preview, planned availability and unavailable provider explanation; simulated progress/error only where generation is previewed. No real service success.

## 8. Proposed inputs and outputs

Inputs: visitor-entered brief or educational content plus release map. Outputs: local preview intent and linked dashboard destination; no generated asset or publication. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Public tool directory and detail frame](../tool-directory/FEATURE.md)
- [Persistent influencers](../../../../dashboard/src/features/customer/influencers/FEATURE.md)
- [Plans and production availability](../../../../../packages/product-config/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A2; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Any creation, fulfillment or publishing belongs to the linked dashboard feature and its integration phase. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Required slug has a meaningful page/card.
- [x] UI implemented — Relevant CTA reaches influencers.
- [x] UI implemented — Future actions explicitly marked.
- [x] UI implemented — No external call.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future ai influencer generator preview form, explanation and result/preview, using the shared tool frame. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Specific input controls above refine the required preview and remain documented proposals; final model/platform/provider constraints are not supplied. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
