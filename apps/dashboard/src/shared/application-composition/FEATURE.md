# Application composition and delivery boundaries

## 1. Purpose

Define thin route adapters and separate customer/admin layouts while preserving Next.js static marketing and React/Vite dashboard.

## 2. Requirements and source references

- **DOC-00-001** — exact source heading: NicheGen — Product and UI Requirements; source lines 3. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-00-002** — exact source heading: NicheGen — Product and UI Requirements; source lines 4. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-00-003** — exact source heading: NicheGen — Product and UI Requirements; source lines 5. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-00-004** — exact source heading: NicheGen — Product and UI Requirements; source lines 6. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-00-005** — exact source heading: NicheGen — Product and UI Requirements; source lines 7. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-1-001** — exact source heading: 1. Instructions to Codex; source lines 11. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-1-002** — exact source heading: 1. Instructions to Codex; source lines 13. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-1-003** — exact source heading: 1. Instructions to Codex; source lines 15. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-1-004** — exact source heading: 1. Instructions to Codex; source lines 17. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-1-005** — exact source heading: 1. Instructions to Codex; source lines 18. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-1-006** — exact source heading: 1. Instructions to Codex; source lines 19. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-1-007** — exact source heading: 1. Instructions to Codex; source lines 20. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-1-008** — exact source heading: 1. Instructions to Codex; source lines 21. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-1-009** — exact source heading: 1. Instructions to Codex; source lines 22. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-1-010** — exact source heading: 1. Instructions to Codex; source lines 23. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-1-011** — exact source heading: 1. Instructions to Codex; source lines 24. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-1-012** — exact source heading: 1. Instructions to Codex; source lines 25. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-1-013** — exact source heading: 1. Instructions to Codex; source lines 26. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-1-014** — exact source heading: 1. Instructions to Codex; source lines 28. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-2-001** — exact source heading: 2. Product definition; source lines 32. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-2-002** — exact source heading: 2. Product definition; source lines 34. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-2-003** — exact source heading: 2. Product definition; source lines 36. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-2-004** — exact source heading: 2. Product definition; source lines 37. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-2-005** — exact source heading: 2. Product definition; source lines 38. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-2-006** — exact source heading: 2. Product definition; source lines 39. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-2-007** — exact source heading: 2. Product definition; source lines 40. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-2-008** — exact source heading: 2. Product definition; source lines 41. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-2-009** — exact source heading: 2. Product definition; source lines 43. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-001** — exact source heading: 4. Technology and implementation constraints; source lines 84. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-002** — exact source heading: 4. Technology and implementation constraints; source lines 88. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-003** — exact source heading: 4. Technology and implementation constraints; source lines 89. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-004** — exact source heading: 4. Technology and implementation constraints; source lines 90. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-005** — exact source heading: 4. Technology and implementation constraints; source lines 91. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-006** — exact source heading: 4. Technology and implementation constraints; source lines 92. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-007** — exact source heading: 4. Technology and implementation constraints; source lines 93. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-008** — exact source heading: 4. Technology and implementation constraints; source lines 94. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-009** — exact source heading: 4. Technology and implementation constraints; source lines 95. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-010** — exact source heading: 4. Technology and implementation constraints; source lines 96. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-011** — exact source heading: 4. Technology and implementation constraints; source lines 97. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-012** — exact source heading: 4. Technology and implementation constraints; source lines 98. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-013** — exact source heading: 4. Technology and implementation constraints; source lines 99. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-014** — exact source heading: 4. Technology and implementation constraints; source lines 100. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-015** — exact source heading: 4. Technology and implementation constraints; source lines 101. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-016** — exact source heading: 4. Technology and implementation constraints; source lines 102. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-017** — exact source heading: 4. Technology and implementation constraints; source lines 103. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-018** — exact source heading: 4. Technology and implementation constraints; source lines 104. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-019** — exact source heading: 4. Technology and implementation constraints; source lines 105. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-020** — exact source heading: 4. Technology and implementation constraints; source lines 106. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-021** — exact source heading: 4. Technology and implementation constraints; source lines 107. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-022** — exact source heading: 4. Technology and implementation constraints; source lines 109. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-4-023** — exact source heading: 4. Technology and implementation constraints; source lines 111. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-13-001** — exact source heading: 13. Backend implementation requirements for later phases; source lines 421. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-14-001** — exact source heading: 14. Cost and scope constraints; source lines 449. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-14-002** — exact source heading: 14. Cost and scope constraints; source lines 451. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-14-003** — exact source heading: 14. Cost and scope constraints; source lines 453. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-14-004** — exact source heading: 14. Cost and scope constraints; source lines 455. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-15-1-001** — exact source heading: 15.1 Required UI acceptance; source lines 461. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-15-1-002** — exact source heading: 15.1 Required UI acceptance; source lines 462. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-15-1-003** — exact source heading: 15.1 Required UI acceptance; source lines 463. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-15-1-004** — exact source heading: 15.1 Required UI acceptance; source lines 464. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-15-1-005** — exact source heading: 15.1 Required UI acceptance; source lines 465. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-15-1-006** — exact source heading: 15.1 Required UI acceptance; source lines 466. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-15-1-007** — exact source heading: 15.1 Required UI acceptance; source lines 467. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-15-1-008** — exact source heading: 15.1 Required UI acceptance; source lines 468. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-15-1-009** — exact source heading: 15.1 Required UI acceptance; source lines 469. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-15-2-001** — exact source heading: 15.2 Verification strategy; source lines 473. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-15-2-002** — exact source heading: 15.2 Verification strategy; source lines 475. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-15-2-003** — exact source heading: 15.2 Verification strategy; source lines 477. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-001** — exact source heading: 16. Feature coverage checklist; source lines 481. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-002** — exact source heading: 16. Feature coverage checklist; source lines 485. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-003** — exact source heading: 16. Feature coverage checklist; source lines 486. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-004** — exact source heading: 16. Feature coverage checklist; source lines 487. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-005** — exact source heading: 16. Feature coverage checklist; source lines 488. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-006** — exact source heading: 16. Feature coverage checklist; source lines 489. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-007** — exact source heading: 16. Feature coverage checklist; source lines 490. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-008** — exact source heading: 16. Feature coverage checklist; source lines 491. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-009** — exact source heading: 16. Feature coverage checklist; source lines 492. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-010** — exact source heading: 16. Feature coverage checklist; source lines 493. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-011** — exact source heading: 16. Feature coverage checklist; source lines 494. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-012** — exact source heading: 16. Feature coverage checklist; source lines 495. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-013** — exact source heading: 16. Feature coverage checklist; source lines 496. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-014** — exact source heading: 16. Feature coverage checklist; source lines 497. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-015** — exact source heading: 16. Feature coverage checklist; source lines 498. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-016** — exact source heading: 16. Feature coverage checklist; source lines 499. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-017** — exact source heading: 16. Feature coverage checklist; source lines 500. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-018** — exact source heading: 16. Feature coverage checklist; source lines 501. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-019** — exact source heading: 16. Feature coverage checklist; source lines 502. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-020** — exact source heading: 16. Feature coverage checklist; source lines 503. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-021** — exact source heading: 16. Feature coverage checklist; source lines 504. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-022** — exact source heading: 16. Feature coverage checklist; source lines 505. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-023** — exact source heading: 16. Feature coverage checklist; source lines 506. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-024** — exact source heading: 16. Feature coverage checklist; source lines 507. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-16-025** — exact source heading: 16. Feature coverage checklist; source lines 509. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-17-001** — exact source heading: UI-A1: Foundation and design system; source lines 515. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-17-002** — exact source heading: UI-A2: Landing website; source lines 519. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-17-003** — exact source heading: UI-B1: First-product dashboard; source lines 523. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-17-004** — exact source heading: UI-B2: Remaining customer coverage; source lines 527. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-17-005** — exact source heading: UI-C: Admin panel; source lines 531. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-17-006** — exact source heading: UI-QA: Reviewable frontend handoff; source lines 535. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-17-007** — exact source heading: Core-1 and beyond; source lines 539. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-18-001** — exact source heading: 18. Expected repository deliverables from Codex; source lines 543. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-18-002** — exact source heading: 18. Expected repository deliverables from Codex; source lines 544. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-18-003** — exact source heading: 18. Expected repository deliverables from Codex; source lines 545. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-18-004** — exact source heading: 18. Expected repository deliverables from Codex; source lines 546. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-18-005** — exact source heading: 18. Expected repository deliverables from Codex; source lines 547. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-18-006** — exact source heading: 18. Expected repository deliverables from Codex; source lines 548. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-18-007** — exact source heading: 18. Expected repository deliverables from Codex; source lines 549. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-18-008** — exact source heading: 18. Expected repository deliverables from Codex; source lines 550. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-18-009** — exact source heading: 18. Expected repository deliverables from Codex; source lines 552. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-19-001** — exact source heading: 19. First prompt to use with Codex; source lines 556. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).
- **DOC-19-002** — exact source heading: 19. First prompt to use with Codex; source lines 558. [Source](../../../../../requirements.md) · [Requirement register](../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace members according to their role; platform admin only for operational surfaces. Public demo identity switches are explicitly simulated.

## 4. Routes, screens, tabs and dialogs

Embedded/shared capability; no independent public route. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../docs/routes.md).

## 5. User flow and interactions

Resolve an app route to its feature owner; apply the appropriate shell and access state; handle direct navigation, back navigation and useful not-found paths.

## 6. Fields, validation, filters and actions

Marketing static parameter lists must be finite. Dashboard routes need SPA fallback. Domains, local ports, package manager and exact package versions are undecided.



## 7. States

Unknown routes use not-found; unresolved identity uses loading; denied routes explain permission; demo is a separate review mode.

## 8. Proposed inputs and outputs

Inputs: route inventory, feature entry points and identity/release context. Outputs: composed routes and layouts, never feature business logic. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Customer navigation and workspace shell](../navigation/FEATURE.md)
- [Identity, roles and workspace ownership](../identity-access/FEATURE.md)
- [Admin navigation and operational shell](../../features/admin/navigation/FEATURE.md)
- [Shared design tokens and primitives](../../../../../packages/ui/FEATURE.md)

[Shared component ownership](../../../../../docs/shared-components.md) and [Data model plan](../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-A1; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 disables production demo shortcuts and enforces private operations server-side. Static marketing contains no webhook/OAuth secrets. [Exact future server/configuration locations](../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — Every listed route has an owner.
- [x] UI implemented — Direct refresh works after implementation.
- [x] UI implemented — Marketing and dashboard have separate deployment outputs.
- [x] UI implemented — Admin route hiding is not authorization.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [composition.ts](composition.ts) | Future application-level composition contract; routes live in src/app and behavior in features. | Implemented frontend / shared contract |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../docs/routes.md) and [integrations](../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

User-requested apps/marketing and apps/dashboard supersede section 4 example names apps/web and apps/app. No stack migration occurred. [Repository decision register](../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. Verified through consuming routes / shared checks. Backend pending.**

[Verification report](../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
