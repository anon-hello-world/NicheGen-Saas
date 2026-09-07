# Publication review and destination status

## 1. Purpose

Own explicit approval, scheduling handoff and independent external publication states for each destination.

## 2. Requirements and source references

- **POST-01** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 330. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-02** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 332. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-03** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 334. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-04** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 336. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-05** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 338. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **POST-06** — exact source heading: 9.2 Composer and scheduling — POST-01; source lines 340. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).
- **CORE-02** — exact source heading: CORE-02: Reliable publishing; source lines 429. [Source](../../../../../../requirements.md) · [Requirement register](../../../../../../docs/source-register.md).

## 3. Audience and allowed roles

Workspace owner/admin/editor may perform permitted content operations; viewer is read-only. Publishing requires an explicit owner grant. Workspace membership is required for private data.

## 4. Routes, screens, tabs and dialogs

Routes/view states: `/app/content/:id?panel=schedule`. The screens, tabs and dialogs are defined in the flow below. [Route ownership and access inventory](../../../../../../docs/routes.md).

## 5. User flow and interactions

Choose owned assets/caption → save draft → choose authorized account(s) → inspect platform-specific preview/settings and eligibility → approve exact revision → preview schedule locally → inspect each destination in Calendar/Home/Content. Status simulation occurs only in developer controls.

## 6. Fields, validation, filters and actions

Destination, approved revision/settings, UTC time plus IANA timezone, platform-specific required fields, eligibility and consent. Reject invalid/past time; surface DST ambiguity. Record external request/post IDs and attempts separately per destination.

**POST-01 — source clauses**

> The composer supports user media upload/selection, caption, destination(s), platform preview, account eligibility notices, time/timezone, draft save, and explicit review. Per-platform fields and validation differ; do not present one universal set of controls as valid everywhere.

**POST-02 — source clauses**

> POST-02 Demo path: upload/select fixture media → save draft → choose fixture account → approve → schedule locally → see item in Calendar/Home/Content → simulate status update from demo control. The actual Publish button is unavailable without a live integration.

**POST-03 — source clauses**

> POST-03 Real state model: draft → scheduled → validating → submitting → processing → published. Include canceled, retryable failure, reconnect required, and uncertain/manual review. A timeout after submission requires reconciliation, not immediate blind re-upload.

**POST-04 — source clauses**

> POST-04 Separate post per destination. One destination succeeding while another fails must be visible. Store external request/post IDs, attempt history and useful errors. Save the exact approved content revision and settings.

**POST-05 — source clauses**

> POST-05 Implement UTC storage with IANA timezone context, invalid/past time handling, reschedule/cancel, and refresh token/permission checks. Recurrence respects local calendar dates and daylight-saving changes.

**POST-06 — source clauses**

> POST-06 Instagram goes live first when eligible permissions are approved; TikTok/YouTube remain previewable until separately supported. TikTok user consent, preview/privacy/disclosure controls and audits must be implemented to current platform requirements. Do not promise silent publication solely because OAuth succeeded.

**CORE-02 — source clauses**

> Use official APIs with OAuth state binding, required permissions, token encryption/refresh/revocation, media validation, server-side membership/plan checks, transactional job claims, bounded retries, and status reconciliation. Late/duplicate callbacks cannot move a terminal published record backward. Platform-specific fields must follow current docs at implementation time. No success state without external confirmation sufficient for that platform.

## 7. States

Loading approved revision/accounts, no eligible destination, invalid/missing media or time, review-ready, permission/plan/connection/provider notices, failed save/retry and explicitly simulated scheduling confirmation. Actual Publish is unavailable without a live integration.

draft → scheduled → validating → submitting → processing → published; canceled, retryable failure, reconnect required and uncertain/manual review. A submission timeout requires reconciliation before retry; one destination may succeed while another fails.

## 8. Proposed inputs and outputs

Inputs: Content revision, owned Asset, Connection, consent/settings/time and role/plan/release context. Outputs: one ScheduledPost per destination and attempt history; no live Publish until supported integration is configured. The UI uses actual shared TypeScript demo contracts; database schemas remain pending.

## 9. Dependencies and shared ownership

- [Format selection and basic composer](../composer/FEATURE.md)
- [Calendar and post management](../calendar/FEATURE.md)
- [Social account connections](../connections/FEATURE.md)
- [Customer home](../home/FEATURE.md)
- [Content inventory and details](../content/FEATURE.md)
- [Publishing queue and reconciliation](../../admin/publishing/FEATURE.md)

[Shared component ownership](../../../../../../docs/shared-components.md) and [Data model plan](../../../../../../docs/data-model.md).

## 10. UI phase

**UI implemented.** The frontend uses typed deterministic records, local forms and explicit simulation. The original delivery phase was UI-B1 → Core-1 / Core-2; the latest build request authorized all UI phases. [Verification evidence and scope](../../../../../../docs/ui-verification.md).

## 11. Deferred backend integration

Core-1 Instagram first; Core-2 TikTok/YouTube. Official APIs only: OAuth state binding, token encryption/refresh/revocation, media validation, server membership/plan checks, transactional job claims, bounded retries and reconciliation. Late callbacks cannot regress terminal published state. Verify current platform consent/privacy/disclosure/audit requirements during integration. [Exact future server/configuration locations](../../../../../../docs/integrations.md).

## 12. Acceptance checklist

- [x] UI implemented — One post per destination.
- [x] UI implemented — Mixed outcomes visible.
- [ ] Backend pending — No success without adequate external confirmation in live mode.
- [x] UI implemented — No blind re-upload after timeout.
- [x] UI implemented — Viewer blocked/editor needs owner grant.
- [x] UI implemented — Recurrence follows local dates across DST.

- [x] UI implementation reviewed against the source clauses; verification scope is recorded below. Backend completion is separate.


Checked items denote implemented UI acceptance, not live provider behavior. Browser route coverage and selected end-to-end workflows are listed in [verification](../../../../../../docs/ui-verification.md); not every control has an individual automated assertion.

## 13. Planned files and responsibilities

| File | Responsibility | Present state |
|---|---|---|
| [review-dialog.tsx](review-dialog.tsx) | Future platform-aware preview, explicit approval and schedule review. | Implemented frontend / shared contract |
| [destination-status.tsx](destination-status.tsx) | Future independent destination outcomes, attempts and reconciliation notices. | Implemented frontend / shared contract |
| [types.ts](types.ts) | Future approved-revision, UTC/timezone and per-destination lifecycle contracts. | Implemented frontend / shared contract |
| [service-boundary.ts](service-boundary.ts) | Future authorized publication job boundary; real modules planned in convex/publishing/. | Backend pending; documentation boundary |

Framework adapters and deferred configuration/server files are inventoried separately in [routes](../../../../../../docs/routes.md) and [integrations](../../../../../../docs/integrations.md). Provider implementations remain pending. Local build configuration is implemented.

## 14. Open questions and assumptions

Exact media limits, platform fields, eligibility/scopes, post-time conflict and DST resolution policies require current platform evidence; no universal form is assumed. [Repository decision register](../../../../../../docs/decisions-and-questions.md).

## 15. Status

**UI implemented. UI route verified. Backend pending.**

[Verification report](../../../../../../docs/ui-verification.md) distinguishes direct route/render checks, responsive visual inspection, local-operation tests and browser workflow assertions. Legal/pricing/provider content remains explicitly draft, illustrative or planned. No production-ready claim is made.
