// BACKEND PENDING — intentionally no live provider implementation.
// The frontend uses packages/demo-data and local simulation only.
// Purpose: Explain the billing account subscription, renewal/expiry, invoices, allowances and cancellation
// lifecycle.
// Related requirement IDs: APP-22, CORE-03
// Planned responsibilities: Future subscription, invoices and usage integration handoff; actual
// server/provider modules are planned only for Core-1. Inputs: Subscription/Plan, Invoice projections and
// Usage ledger for one billing account across workspaces; outputs: authorized billing intent only in demo.
// Expected dependencies: customer/upgrade; config/product-config; admin/subscriptions; admin/credits;
// shared/identity-access. Dependency links are ownership/handoff references, not instructions for cross-app
// imports.
// Intended implementation phase: UI-B1 → Core-1
// Read the owning FEATURE.md and docs/architecture.md before implementation.
