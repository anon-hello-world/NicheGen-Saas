# Decisions and unresolved questions

> Historical organization/reference record. The complete frontend is now implemented; [current status](../IMPLEMENTATION_STATUS.md), [UI decisions](ui-decisions.md) and [verification](ui-verification.md) supersede scaffold-only statements below. Production integrations remain pending.

All features remain **Not implemented**. [Source register](source-register.md) records exact clauses and documentation IDs; [coverage](requirements-coverage.md) assigns owners. These decisions organize the source without inventing live product commitments.

| Decision / question | Evidence and current treatment | Resolve by / owner |
|---|---|---|
| Scaffold-only override | Current user request overrides section 1/17/18/19 instructions to build UI, fixtures, configs, tests or screenshots now. Source remains unchanged. | Current scaffold boundary |
| Existing repository | Inspection found only requirements.md, no AGENTS.md, implementation, configuration, screenshots or Git metadata. Hash recorded; nothing replaced. | No migration needed |
| App directory names | User's apps/marketing and apps/dashboard supersede source example apps/web and apps/app; Next.js/React/Vite boundaries retained. | Decided for scaffold |
| Shared packages | ui owns visuals; product-config exists for explicit shared plan/release definitions; demo-data exists for explicit canonical fixture/public projection needs. No feature package proliferation. | UI-A1 consumption checks |
| Tool/editor/use-case IDs | TOOL-01..19, UC-01..07 and EDVAR-01..07 document mandatory variants. DOC IDs index other source clauses with exact headings and line references. IDs stay stable across later documentation edits. | Documentation registry |
| Source detail versus proposal | Source clauses are quoted in specs. Extra control requiredness, query routes, slugs, draft contracts, numeric conventions and local CSV export are labeled proposals; not new guaranteed product behavior. | Owning feature's UI phase |
| Static-public demo consistency | WEB-13/admin content-ops need shared records; separate Next.js static output cannot observe dashboard in-memory mutations. Same canonical baseline/public projection is proposed; live UI review synchronization remains unresolved. | UI-A1/demo-data + UI-QA |
| Package manager and versions | No selected package manager/version/lockfile exists; React Router is proposed by source, Tailwind/Radix/shadcn/Lucide/chart libraries are optional choices. | UI-A1 |
| Origins, routes and export | Domains/ports/demo-entry mechanism unset. `/app/community`, collection/schedule queries and editor format queries are proposals. Dynamic marketing slugs require finite actual content; admin non-ID details use panels. | UI-A1; see routes.md |
| Original visual evidence | No screenshots locally; section 5 observations suffice. Tokens are NicheGen proposals. Warmed offer and navigation were observed; Influencers/Content bodies and private admin internals were not. | UI design phase |
| Competitor evidence | Source's prior investigation dates/references are preserved as supplied, not freshly verified. No private scraper/model/ranking/renderer/provider contracts recovered. No competitor logos, testimonials or guarantees become NicheGen facts. | Future evidence-backed editorial work |
| Pricing and trial | Final amounts/currency/allowances/add-ons/annual grants/credit conversion/trial eligibility absent. UI may later use visibly illustrative numbers; no $100 warmed-account carryover or fake countdown. | Owner before live Core-1 pricing |
| Calculators | Denominator must be explicit and nonzero. Proposed interaction numerators and editable earnings arithmetic are explained in each tool spec; no benchmark or payout rate supplied. | UI-A2 before publication |
| Editorial/company/legal | Exact initial article slugs/content, support/community URLs, vacancies, legal entity/jurisdiction, policy wording and review owner absent. No fabricated vacancies/referrals/testimonials. Policy drafts need review before collection. | UI-A2; owner before production |
| Membership and billing authority | Role baseline exists, but admin invitation/key/purchase delegation, last-owner/transfer rules and detailed billing read access are incomplete. Default to explicit owner authority for sensitive changes. | Core-1 identity/billing |
| Privacy, assets and removal | Upload size/type ceilings, retention, delivery URL lifetime and deletion of used media unresolved. Private bookmarks/notes are separate; visibility after source takedown needs policy. | Core-1 uploads/ingestion |
| Collections | User-private versus workspace-shared collection access not fully specified; schema and UI must state chosen ownership without exposing notes globally. | UI-B1 and Core-1 |
| Publishing | Current platform eligibility, scopes, media constraints, fields, TikTok consent/privacy/disclosure/audits and callback evidence require fresh official documentation during integration. DST ambiguity/conflicts/retry limits need policy. | Core-1 Instagram, Core-2 TikTok/YouTube |
| Ingestion/ranking | Apify actor schemas, source licenses, refresh schedules, budgets/removal rules and ranking weights not finalized. Velocity requires two snapshots; browsing never starts paid scrape. | Core-1 admin ingestion |
| Provider configuration | No secret variable names or values supplied; no .env.example created. Exact config names/bindings/webhook endpoints defined from actual chosen integration later. | Each integration phase |
| AI and renderers | DeepSeek optional text only; Higgsfield/fal.ai/PixVerse/BytePlus families to evaluate, no selected model. Quotes, credit lifecycle, reference rights and cancellation guarantees unresolved. | Expansion |
| Managed accounts and referrals | Fulfillment/payout providers, price/allowance/lead time/terms/incident/cancellation/reward policies unresolved. Planned in live Core-1. | Expansion |
| Copilot/RAG | Mandatory admin conversation/knowledge previews do not imply a specified new customer copilot product. Storage/retrieval/provider and restricted support access unchosen. | Expansion |
| REST/MCP | Endpoint origin, scopes, rate limits, transport and provider config names unset; same authorized operations required. | Expansion |
| Unverified backlog | APP-26 engagement exploratory only; LinkedIn/Reddit callbacks/new experimental surfaces unverified. Release playbooks are parity backlog, not Core-1 operational requirement. | Backlog evaluation; no live API location invented |
| Budget | Source pilot target approx. $25–$50/month is an estimate, not a guaranteed cap. Current provider pricing unverified; bounded ingestion/media/spend policy required. | Before enabling live services |

No enumerated requirement lacks a documentation/feature owner. Exact implementation choices above remain intentionally unresolved; [integrations](integrations.md) distinguishes planned server locations from unknown endpoint/provider details. Unverified private features cannot be reconstructed as requirements.
