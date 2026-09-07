// BACKEND PENDING — intentionally no live provider implementation.
// The frontend uses packages/demo-data and local simulation only.
// Purpose: Provide the common identity and authorization contract for workspace-scoped data and platform
// operations.
// Related requirement IDs: APP-23, DOC-11-001, DOC-11-002, DOC-11-003, DOC-11-004, DOC-11-005, DOC-11-006,
// DOC-11-007, DOC-11-008
// Planned responsibilities: Future Clerk-to-Convex identity boundary, with server enforcement planned in
// convex/auth.ts. Inputs: User, Membership, Workspace, BillingAccount. Outputs: role/permission context and
// denial reasons; no localStorage authentication or client credential storage.
// Expected dependencies: config/product-config; shared/data-contracts. Dependency links are ownership/handoff
// references, not instructions for cross-app imports.
// Intended implementation phase: UI-A1
// Read the owning FEATURE.md and docs/architecture.md before implementation.
