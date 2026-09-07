# TikTok earnings estimate

## 1. Purpose

Provide the required tiktok-earnings-calculator entry point with explained browser arithmetic.

## 2. Requirements and source references

- **WEB-15** — exact source heading: 7.3 Tool directory coverage — WEB-15; source lines 234, 238, 239, 240, 241, 243. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **TOOL-04** — exact source heading: 7.3 Tool directory coverage — WEB-15; source lines 238. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Visitor; public content also readable by signed-in members.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/tools/tiktok-earnings-calculator`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Enter views → set eligible share and assumed rate/currency → calculate locally → read the estimate and disclosed assumptions → edit/reset.

## 6. Fields, validation, filters and actions

Editable views, eligible share and assumed payout per 1,000 eligible views; proposed estimate = views × eligible share × assumed rate / 1,000. Explain assumptions, currency and uncertainty. Views/rate must be finite and non-negative, eligible share between 0 and 1; no default payout rate or guaranteed income/benchmark is supplied.

**WEB-15 — source clauses**

> All 19 identified reference entry points must have a NicheGen equivalent card and detail page using a shared template. Routes below are proposed NicheGen slugs.

> | Calculators | `engagement-rate-calculator`, `tiktok-engagement-calculator`, `instagram-engagement-calculator`, `tiktok-earnings-calculator` | Inputs, explanation, result, reset, validation; browser-side arithmetic |

> | AI/creation | `ai-influencer-generator`, `ai-ugc-video-generator`, `ugc-ads`, `tiktok-video-generator`, `slideshow-maker`, `meme-generator`, `hook-generator`, `faceless-video-generator`, `avatar-video-generator`, `instagram-reels-maker` | Format-specific preview/input UI linking to the relevant dashboard module; planned generation labeled |

> | Publishing | `tiktok-scheduler`, `social-media-scheduler` | Scheduling explanation, account requirements, calendar preview/demo CTA |

> | Accounts | `warmed-accounts`, `aged-accounts-guide`, `followers-guide` | Managed-service preview and educational alternatives; not a followers-sales checkout |

> Calculator formulas must be explained. Engagement rate uses an explicitly selected denominator (views or followers) and cannot divide by zero. Earnings estimates use editable assumptions and must not be presented as guaranteed income. Do not invent benchmark statistics.

## 7. States

Initial blank inputs, invalid input with inline errors, successful local result and reset. Arithmetic needs no remote loading/provider lock; results are estimates where applicable.

## 8. Proposed inputs and outputs

Inputs: visitor-entered numeric values and disclosed assumptions. Outputs: local numeric result and formula explanation; nothing stored or fetched. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Public tool directory and detail frame](../tool-directory/FEATURE.md)
- [Social and traffic analytics](../../../../dashboard/src/features/customer/analytics/FEATURE.md)
- [Plans and production availability](../../../../../packages/product-config/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A2; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

No provider needed for arithmetic. Fetching account metrics is not required by this tool. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Formula and selected assumptions visible.
- [x] UI implemented — No divide-by-zero/non-finite result.
- [x] UI implemented — Reset clears result.
- [x] UI implemented — No benchmark claims.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [screen.tsx](screen.tsx) | Future tiktok earnings estimate form, explanation and result/preview, using the shared tool frame. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Numeric conventions above are proposed implementation details, not finalized product formulas; confirm numerator and earnings assumptions before publishing. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
