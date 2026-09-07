// BACKEND PENDING — intentionally no live provider implementation.
// The frontend uses packages/demo-data and local simulation only.
// Purpose: Own shared ingestion operations for authorized platform operators.
// Related requirement IDs: ADM-06, CORE-01, DISC-04
// Planned responsibilities: Future admin-configured Apify run boundary; real adapters/normalization planned
// under convex/ingestion/ in Core-1. Proposed planning contract: IngestionSource/Run/Trend/provenance →
// simulated run and normalized shared-source preview; no per-customer paid browse scrape.
// Expected dependencies: admin/trending-content; admin/providers; admin/jobs; customer/inspiration. Dependency
// links are ownership/handoff references, not instructions for cross-app imports.
// Intended implementation phase: UI-C → Core-1
// Read the owning FEATURE.md and docs/architecture.md before implementation.
