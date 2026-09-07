# Frontend architecture

The frontend is implemented. Production integrations remain pending. [UI decisions](ui-decisions.md), [verification](ui-verification.md) and [integration ownership](integrations.md) describe the boundaries.

## Applications

`apps/marketing` uses Next.js static export with finite `generateStaticParams` routes. Its route adapters compose feature-owned pages. All public interactions run locally in client components. No API route, server action, runtime database, OAuth callback or secret configuration is required.

`apps/dashboard` uses React, Vite and React Router. Customer and admin route tables select feature screens under separate layouts. Shared shell behavior owns navigation, workspace selection, state previews and notifications. Each feature owns its forms, filters, editor variants and detail interactions. Admin RecordScreen reuses table/edit/version/reason framing for operational records; each module supplies its own fields, states and simulation actions. Entity-specific users, subscriptions, credits, media, publishing and feedback have their own views.

The development command starts both apps. Built output is independently static: `apps/marketing/out` and `apps/dashboard/dist`. Dashboard `_redirects` supports direct SPA refresh on compatible hosts. The optional preview script serves files only; it is not an application API or mock provider.

## Shared ownership

- `packages/ui/src/primitives.tsx` and `tokens.css`: small visual primitives, focus-managed Radix dialogs, fields, tables, media fallback, typography and responsive layout rules. `plan-comparison.tsx` is shared by marketing and Upgrade.
- `packages/product-config/src/index.ts`: plan amounts and limits, navigation inventories, tool/use-case definitions and release labels. Illustrative pricing is separate from production availability and permissions.
- `packages/demo-data/src/index.ts`: typed records, deterministic fixtures and narrowly scoped local operations. `react.tsx` supplies the provider, current workspace, persistence and UI permission helpers.
- `packages/demo-data/src/public-projection.ts`: whitelist-only projection. A localhost iframe request/response handshake and storage events keep published public updates aligned without a backend.
- Editor controls, publishing review, upload handling and AI job accounting have their existing feature/shared owners. Type files re-export the actual shared contracts rather than define competing records.

## Data behavior

Customer and admin share one versioned browser state. A billing account may own several workspaces. Global inspiration is separate from private bookmarks, notes, content and assets. Destination records preserve approved revision, caption, assets, settings, UTC timestamp, timezone and attempt history. Changing a draft cannot rewrite an approved snapshot. Published terminal destinations cannot regress; uncertain attempts require explicit reconciliation.

AI job previews reserve a quote, then release and settle at most once. Failed provider-cost fixtures remain recorded even when credits are released. Uploaded file bytes are session-only object URLs, with metadata persisted after stripping those URLs. Invalid or incomplete storage restores the baseline; unavailable storage falls back to in-memory state.

The public/admin demo routes are not an authorization boundary. UI role checks and owner suspension are reviewable states. Core-1 must add independent server-side membership, role, billing, upload and publishing authorization. The backend plan retains those requirements without implementing providers prematurely.
