# Data contracts and backend model plan

Typed frontend contracts and deterministic fixtures are implemented in [demo-data](../packages/demo-data/src/index.ts). Feature type files re-export these shared records. No database schema or credential-bearing production model exists. The conceptual entities below guide later backend work. Local behavior and persistence are described in [architecture](architecture.md).

## Minimum conceptual entities

| Entity | Minimum conceptual fields |
|---|---|
| User / membership | ID, display name, avatar, auth subject later, workspace/billing account, role |
| Workspace / brand | ID, owner/billing account, name, niche, timezone, language, manual brand facts/assets |
| Trend | ID, platform/post ID, source URL, caption, creator, niches, format, timestamps, preview, provenance, visibility |
| TrendMetricSnapshot | Trend ID, observed time, nullable counters, source/run |
| Collection / bookmark | Workspace/user, title, trend IDs, private note |
| Asset | Workspace, kind, object/preview reference, MIME, bytes, dimensions/duration, license/provenance, lifecycle |
| Content | Workspace, format, caption, assets, scene/slide manifest, revision, status, inspiration reference |
| Connection | Workspace, platform/account ID, display data, status, scopes, expiry; encrypted credentials server-side only |
| ScheduledPost | Workspace, destination, approved revision, UTC time/timezone, platform fields, state, external IDs, attempts |
| Campaign | Workspace, date range, accounts, slots, existing-content selection or generation settings, budget, approval, state |
| Job | Kind, workspace where applicable, status, idempotency key, provider request ID, attempts, quote/cost, error |
| Subscription / plan | Billing account, variant IDs later, status/dates, interval, release-aware entitlement limits |
| Usage / credits | Billing account, unit, grant/reservation/settlement/adjustment, source/reason, period, job |
| Influencer | Workspace, references, appearance metadata, status, related content/accounts |
| ManagedAccountOrder | Workspace, provider, platform/country/niche, quantity, price breakdown, state, allowance |
| Feedback / notification | Workspace/user, type, text, related resource, state/timestamps |
| IngestionSource / run | Provider, allowed inputs, schedule, budget/limits, run ID/state/counts/cost/errors |
| API key / audit | Key hash and scope later; actor/action/target/reason/result/time |


## Relationships and boundaries

- User has Memberships in Workspaces with explicit roles. BillingAccount is an explicit conceptual parent inferred from sections 11/12: one subscription/allowance pool can cover several Workspaces. Workspace count is a plan allowance, not a reason to duplicate subscriptions.
- Workspace owns Brand facts, private Content/revisions, Asset references, Connections, Campaigns, Influencers, feedback and permitted notifications. User/workspace-private Collection/Bookmark/Note links to a shared Trend. Sharing a source never makes private notes or customer media public.
- Trend has platform/post identity, provenance/visibility and dated TrendMetricSnapshots. Unknown counters stay null/unavailable. Two observations are required for velocity; zero denominators are handled explicitly.
- Asset carries license/provenance and lifecycle; inspiration URL is not a licensed file. Content references one or more owned/licensed Assets and an optional Trend source. Editor-specific scene/slide manifests live with their feature contract.
- Content has separate creation/generation/approval state and a revision identity. ScheduledPost references the exact approved revision/settings, one Connection destination, a UTC instant and IANA timezone. Multiple destinations produce multiple ScheduledPosts and independent outcomes.
- Campaign selects existing Content/slots/accounts or later generation settings, plus budget and approval. Jobs retain idempotency/provider request IDs, attempts, costs and errors. AI reservation/settlement/release events link BillingAccount Usage to a Job exactly once.
- IngestionSource has bounded schedules/allowed inputs and IngestionRuns. Runs normalize shared Trends and snapshots with source provenance/removal state. Browsing queries existing data; it never creates a paid run implicitly.
- ManagedAccountOrder links workspace/platform/country/niche/quantity/price breakdown and provider fulfillment reference later. Referrals/rewards/payouts remain later conceptual records; no payment or provisioning state is faked as live.

## Auxiliary screen contracts, not automatic tables

The minimum table does not exhaust all views. Each proposed auxiliary record belongs to its named feature and may be an embedded object/projection rather than a separate database table.

| Planned record/projection | Fields needed by source screens | Owner |
|---|---|---|
| BillingAccount, Invoice | owner, linked workspaces/subscription; invoice reference/date/money/status | [Billing](../apps/dashboard/src/features/customer/billing/FEATURE.md) |
| Invitation | workspace, email, requested role, pending/revoked state | [Members](../apps/dashboard/src/features/customer/members/FEATURE.md) |
| ContentRevision, approval snapshot, destination attempt | content revision/assets/settings, consent, destination, external IDs, times/result | [Publishing](../apps/dashboard/src/features/customer/publishing/FEATURE.md) |
| Template/version | format/layout description, assets/tags, version and visibility | [Templates](../apps/dashboard/src/features/admin/templates/FEATURE.md) |
| Asset usage/quality projection | asset, related content IDs, reuse counts, evidence/quality flags | [Media usage](../apps/dashboard/src/features/admin/media-usage/FEATURE.md) |
| BaseCharacter | name, metadata, permitted references, preview/visibility, related influencers | [Base characters](../apps/dashboard/src/features/admin/base-characters/FEATURE.md) |
| KnowledgeEntry/version | scoped context/body, draft/published, version/indexing status | [Knowledge](../apps/dashboard/src/features/admin/knowledge/FEATURE.md) |
| Conversation/Message | workspace, thread/messages/timestamps, feedback | [Copilot](../apps/dashboard/src/features/admin/copilot/FEATURE.md) |
| Referral/Conversion/Reward/Payout | source/referrer, conversions, amount/currency, pending/approved/reversed/paid status | [Referrals](../apps/dashboard/src/features/admin/referrals/FEATURE.md) |
| ReleaseNote/RoadmapItem/StatusIncident/Guide/Notice | kind/title/body/audience, state/date/timeline, version | [Content ops](../apps/dashboard/src/features/admin/content-ops/FEATURE.md) |
| ReleaseActivity/PlaybookProposal | type/body, owner/status/history | [Release ops](../apps/dashboard/src/features/admin/release-ops/FEATURE.md) |
| Provider capability/configuration projection | provider/model, enabled/capability/settings, quote, concurrency/spend, secret-configured boolean | [Providers](../apps/dashboard/src/features/admin/providers/FEATURE.md) |
| Interaction/ReplyDraft | source/platform/account/text/time, local draft, exploratory availability | [Engagement](../apps/dashboard/src/features/customer/engagement/FEATURE.md) |

## Lifecycle and validation plan

Publication: draft → scheduled → validating → submitting → processing → published, with canceled/retryable failure/reconnect required/uncertain-manual-review branches. Generation/preparation, content approval, scheduling and external publication are separate lifecycles. A content edit does not silently alter an already-approved post. Late/duplicate callbacks never regress terminal published state; ambiguous submission goes to reconciliation.

Subscription supports renewal, cancellation paid through date, failed payment, expiry and refund; receipts handle duplicates/out-of-order events. Browser return URLs have no authority. Usage explicitly distinguishes grant, reservation, settlement, release and adjustment; money stays integer minor units with currency. Provider costs remain traceable even after customer refund.

Stable IDs and ISO times (or consistently documented epoch) are mandatory. Nullable metrics are not coerced to zero. Secret credentials/key hashes are server-side fields only; browser Connection/API-key records expose safe display metadata. Every private query/mutation/action independently checks role and membership. Retention, exact enum definitions, indexes, upload ceilings and collection visibility remain questions in the [decision register](decisions-and-questions.md).
