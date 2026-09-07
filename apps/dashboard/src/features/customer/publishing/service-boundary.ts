// BACKEND PENDING — intentionally no live provider implementation.
// The frontend uses packages/demo-data and local simulation only.
// Purpose: Own explicit approval, scheduling handoff and independent external publication states for each
// destination.
// Related requirement IDs: POST-01, POST-02, POST-03, POST-04, POST-05, POST-06, CORE-02
// Planned responsibilities: Future authorized publication job boundary; real modules planned in
// convex/publishing/. Inputs: Content revision, owned Asset, Connection, consent/settings/time and
// role/plan/release context. Outputs: one ScheduledPost per destination and attempt history; no live Publish
// until supported integration is configured.
// Expected dependencies: customer/composer; customer/calendar; customer/connections; customer/home;
// customer/content; admin/publishing. Dependency links are ownership/handoff references, not instructions for
// cross-app imports.
// Intended implementation phase: UI-B1 → Core-1 / Core-2
// Read the owning FEATURE.md and docs/architecture.md before implementation.
