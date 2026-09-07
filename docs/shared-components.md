# Shared frontend ownership

Implemented primitives live in [primitives.tsx](../packages/ui/src/primitives.tsx) and [tokens.css](../packages/ui/src/tokens.css), with their use verified across both applications. No provider, plan or workspace logic lives in the visual package.

| Owner | Working responsibility |
|---|---|
| `packages/ui/src/primitives.tsx` | Button, IconButton, Field/Input/Select/Textarea, Badge/Status, PageHeader, Tabs, Radix Dialog/Confirm, search, pagination, media fallback, table, skeleton, empty state, alert, stat card and illustrative chart. |
| `packages/ui/src/plan-comparison.tsx` | Shared public/customer plan presentation; callers own billing behavior. |
| `packages/ui/src/tokens.css` | Bundled Geist, spacing, typography, focus, contrast, responsive grids and contained table scrolling. |
| `packages/product-config/src/index.ts` | Single plan/allowance definition, illustrative money formatting, availability and route inventories. |
| `packages/demo-data/src/react.tsx` | Demo state, toast feedback, persistence, reset, workspace and UI permission helpers. |
| `packages/demo-data/src/public-projection.ts` | Explicit safe public fields, excluding workspace-private data and audit history. |
| `shared/navigation/customer-shell.tsx` | Customer and admin shell modes, grouped admin navigation, ordered customer navigation, mobile drawer, controls and notices. |
| `shared/navigation/workspace-switcher.tsx` | Workspace selection; form pages remount when workspace changes. |
| `shared/operations/record-screen.tsx` | Search/filter/pagination and versioned operational editing with reasons and audits; feature-owned schemas and actions. |
| `customer/editor-controls` | Shared asset picker with media-kind filtering and save/undo/revert/scheduling toolbar. |
| `customer/publishing/review-dialog.tsx` | Exact revision, per-platform inputs, explicit approval and local scheduling. |
| `customer/calendar/screen.tsx` | Destination detail, reschedule/cancel and attempt history. |
| `customer/library/screen.tsx` | Session upload/metadata handling used by Library, Composer and Admin Media. |
| `shared/ai-jobs/job-contract.ts` | Bounded local quote reservation, settlement/release and outcome handling. |
| `marketing/tool-directory` | Relevant fields, explicit formulas, simulated tool previews, validation and reset. |
| `marketing/editorial-frame` | Original article typography and content registry; feature families own their entries. |

Native HTML handles checkboxes, disclosures, file inputs and date fields. Optional tooltips use visible labels or title text. Tables and calendar forms have keyboard alternatives; no core interaction requires dragging. Server/provider boundary files remain documentation-only by design.
