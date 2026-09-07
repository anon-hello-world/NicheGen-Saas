// BACKEND PENDING — intentionally no live provider implementation.
// The frontend uses packages/demo-data and local simulation only.
// Purpose: Own the common future AI job boundary used by Studio, editors, brand scan, suggestions and
// influencers.
// Related requirement IDs: CORE-05
// Planned responsibilities: Future adapter boundary only; actual provider implementations are planned under
// convex/ai/ during Expansion. Inputs: workspace, supplied metadata or owned references, settings, budget.
// Outputs: Job and validated Asset/Content proposal plus Usage ledger events.
// Expected dependencies: customer/ai-studio; customer/billing; admin/providers; admin/jobs; admin/credits;
// shared/data-contracts. Dependency links are ownership/handoff references, not instructions for cross-app
// imports.
// Intended implementation phase: UI-B2 → Expansion
// Read the owning FEATURE.md and docs/architecture.md before implementation.
