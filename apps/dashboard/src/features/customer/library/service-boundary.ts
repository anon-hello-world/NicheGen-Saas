// BACKEND PENDING — intentionally no live provider implementation.
// The frontend uses packages/demo-data and local simulation only.
// Purpose: Manage uploaded, generated and licensed assets with provenance and safe reference-aware deletion.
// Related requirement IDs: APP-11, CORE-04
// Planned responsibilities: Future owned asset library integration handoff; actual server/provider modules are
// planned only for Core-1 uploads; Expansion AI/UGC. Inputs: owned/licensed file selection and Asset metadata.
// Outputs: asset references and usage-aware lifecycle changes; no media bytes in localStorage.
// Expected dependencies: customer/content; customer/composer; admin/media; shared/data-contracts. Dependency
// links are ownership/handoff references, not instructions for cross-app imports.
// Intended implementation phase: UI-B1 → Core-1 uploads; Expansion AI/UGC
// Read the owning FEATURE.md and docs/architecture.md before implementation.
