# Source register

> Historical organization/reference record. The complete frontend is now implemented; [current status](../IMPLEMENTATION_STATUS.md), [UI decisions](ui-decisions.md) and [verification](ui-verification.md) supersede scaffold-only statements below. Production integrations remain pending.

This documentation register preserves exact source headings, original clauses and source line numbers from [requirements.md](../requirements.md). The source SHA-256 is `846848889e2b0f2dc12defd5d37d3ad8eab693ba351c36c5a4f5edeee25e0a96`. IDs beginning DOC, TOOL, UC and EDVAR are documentation-only; the source is unchanged. DOC IDs follow source section and clause order in this frozen version; preserve existing assignments if the source is revised, append new IDs and update references instead of renumbering. TOOL/UC/EDVAR identify required variants and label proposed route details. Source clauses are planning obligations; section 1/17/18/19 implementation instructions are deferred by the user’s scaffold-only request.

## DOC-00-001

Exact source heading: NicheGen — Product and UI Requirements

Source lines: 3.

> Version: 1.0  

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-00-002

Exact source heading: NicheGen — Product and UI Requirements

Source lines: 4.

> Date: 2026-09-06  

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-00-003

Exact source heading: NicheGen — Product and UI Requirements

Source lines: 5.

> Implementation environment: Codex in VS Code  

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-00-004

Exact source heading: NicheGen — Product and UI Requirements

Source lines: 6.

> Current deliverable: landing website, customer dashboard, and admin panel UI  

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-00-005

Exact source heading: NicheGen — Product and UI Requirements

Source lines: 7.

> First live product milestone: viral-content inspiration library and authorized social publishing

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-1-001

Exact source heading: 1. Instructions to Codex

Source lines: 11.

> Read this entire file before implementation. Treat it as the product specification. Implement in the sequence in Section 17 and track completion by requirement ID. Do not silently remove later-product screens because their backend is deferred.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-1-002

Exact source heading: 1. Instructions to Codex

Source lines: 13.

> The immediate assignment is a complete, polished, responsive frontend prototype. All required routes must have purpose-built content and meaningful interactions. Build the landing website first, then the customer dashboard, then the admin panel. Core integrations come after those UI milestones.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-1-003

Exact source heading: 1. Instructions to Codex

Source lines: 15.

> During the UI phase:

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-1-004

Exact source heading: 1. Instructions to Codex

Source lines: 17.

> - Use typed, deterministic fixture data and local state; the application must run without API keys, paid accounts, or a backend.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-1-005

Exact source heading: 1. Instructions to Codex

Source lines: 18.

> - Do not call paid generation, scraping, publishing, payment, email, or account-provisioning services.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-1-006

Exact source heading: 1. Instructions to Codex

Source lines: 19.

> - Do not describe a simulated payment, connection, scrape, generation, or publication as a real successful external action.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-1-007

Exact source heading: 1. Instructions to Codex

Source lines: 20.

> - Every major module must have a usable demo workflow, not merely a title and a Coming soon banner.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-1-008

Exact source heading: 1. Instructions to Codex

Source lines: 21.

> - Use a visible but unobtrusive Demo mode indicator. Buttons that simulate external actions must use labels such as Preview schedule or Simulate generation, or make their demo nature explicit in the enclosing panel.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-1-009

Exact source heading: 1. Instructions to Codex

Source lines: 22.

> - Keep a separate production availability map. Later modules can be previewable in demo while marked Planned or unavailable in a real customer release.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-1-010

Exact source heading: 1. Instructions to Codex

Source lines: 23.

> - Never require a production secret to preview UI. Never use localStorage as production authentication or authorization.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-1-011

Exact source heading: 1. Instructions to Codex

Source lines: 24.

> - Inspect the existing repository before choosing packages or overwriting files. Preserve existing useful work and do not migrate stacks without a concrete need.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-1-012

Exact source heading: 1. Instructions to Codex

Source lines: 25.

> - Build the requested screens in sensible batches. Complete each batch's checks and report the next batch; do not treat one attractive homepage as completion of the whole assignment.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-1-013

Exact source heading: 1. Instructions to Codex

Source lines: 26.

> - Do not buy services, provision paid resources, or publish publicly as part of UI implementation unless separately requested.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-1-014

Exact source heading: 1. Instructions to Codex

Source lines: 28.

> If local screenshot files are unavailable, use the reference observations in Section 5. Missing screenshots do not block implementation.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-2-001

Exact source heading: 2. Product definition

Source lines: 32.

> NicheGen helps creators, marketers, app founders, e-commerce brands, and agencies discover relevant social-content patterns, organize their own content, and publish consistently. The long-term product includes brand-aware suggestions, editing, AI media creation, influencers, campaigns, analytics, managed accounts, and developer access.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-2-002

Exact source heading: 2. Product definition

Source lines: 34.

> The first real workflow is:

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-2-003

Exact source heading: 2. Product definition

Source lines: 36.

> 1. Create a workspace and choose niches.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-2-004

Exact source heading: 2. Product definition

Source lines: 37.

> 2. Browse a shared collection of relevant public-content references.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-2-005

Exact source heading: 2. Product definition

Source lines: 38.

> 3. Filter, inspect, bookmark, and organize inspiration.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-2-006

Exact source heading: 2. Product definition

Source lines: 39.

> 4. Upload original or licensed images/videos and write a caption.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-2-007

Exact source heading: 2. Product definition

Source lines: 40.

> 5. Connect an eligible social account and approve platform-specific publication settings.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-2-008

Exact source heading: 2. Product definition

Source lines: 41.

> 6. Schedule, publish, and inspect post status.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-2-009

Exact source heading: 2. Product definition

Source lines: 43.

> Inspiration content and publishable assets are different records. A saved social reference does not automatically become a licensed asset or a repost. The initial product does not generate videos. Customers may upload their own videos for publishing.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-2-1-001

Exact source heading: 2.1 Evidence and scope boundary

Source lines: 47.

> Feature coverage means all capabilities identified in the public Fastlane investigation and the supplied screenshots, plus the operational screens NicheGen needs. It does not mean access to Fastlane's private repository or a guarantee that every experimental route found in a bundle is a released feature.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-2-1-002

Exact source heading: 2.1 Evidence and scope boundary

Source lines: 49.

> - Screenshot-confirmed: workspace sidebar, trial/upgrade strip, listed customer navigation, warmed-account offer layout, account quantity control, help affordances.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-2-1-003

Exact source heading: 2.1 Evidence and scope boundary

Source lines: 50.

> - Publicly described or observed in delivered frontend: content suggestions, inspiration, formats/editors, campaigns, AI Studio, influencers, assets, analytics, settings, API/MCP, and admin families.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-2-1-004

Exact source heading: 2.1 Evidence and scope boundary

Source lines: 51.

> - NicheGen recommendations: exact routes, visual tokens, role model, backend schema, ingestion/ranking details, mock fixtures, and acceptance tests below.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-2-1-005

Exact source heading: 2.1 Evidence and scope boundary

Source lines: 52.

> - Unverified Fastlane internals: original scraper provider, text LLM, renderer, complete admin UX, provider contracts, and ranking formula.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-2-1-006

Exact source heading: 2.1 Evidence and scope boundary

Source lines: 54.

> Use original NicheGen branding, wording, and visual assets. Do not import competitor testimonials, business metrics, customer logos, trial deadlines, or service guarantees as NicheGen facts.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-3-001

Exact source heading: 3. Delivery phases and availability

Source lines: 60.

> | UI-A | Design system, public landing website, tool directory, pricing layout, authentication/onboarding screens | Fixture data only |

Owner(s): [Plans and production availability](../packages/product-config/FEATURE.md).

## DOC-3-002

Exact source heading: 3. Delivery phases and availability

Source lines: 61.

> | UI-B | All customer dashboard modules in Section 8 | Interactive local demo |

Owner(s): [Plans and production availability](../packages/product-config/FEATURE.md).

## DOC-3-003

Exact source heading: 3. Delivery phases and availability

Source lines: 62.

> | UI-C | All admin modules in Section 10 | Interactive local demo |

Owner(s): [Plans and production availability](../packages/product-config/FEATURE.md).

## DOC-3-004

Exact source heading: 3. Delivery phases and availability

Source lines: 63.

> | Core-1 | Clerk identity, Convex authorization/data, Apify ingestion, shared inspiration, R2 uploads, direct Instagram publishing, calendar, basic billing/admin | Real integrations, only supported features live |

Owner(s): [Plans and production availability](../packages/product-config/FEATURE.md).

## DOC-3-005

Exact source heading: 3. Delivery phases and availability

Source lines: 64.

> | Core-2 | TikTok and YouTube publishing, richer metrics, additional ingestion coverage, campaign scheduling of existing media | Platform permissions and reviews required |

Owner(s): [Plans and production availability](../packages/product-config/FEATURE.md).

## DOC-3-006

Exact source heading: 3. Delivery phases and availability

Source lines: 65.

> | Expansion | Brand scan/AI suggestions, all content formats/editors, AI Studio, influencers, AI campaigns, managed accounts, affiliates, REST/MCP | Enabled incrementally after validation |

Owner(s): [Plans and production availability](../packages/product-config/FEATURE.md).

## DOC-3-007

Exact source heading: 3. Delivery phases and availability

Source lines: 67.

> All expansion modules require full UI coverage now. Only their external computation/fulfillment is deferred. Do not use this staging as permission to omit their forms, details, empty states, or demo flows.

Owner(s): [Plans and production availability](../packages/product-config/FEATURE.md).

## DOC-3-1-001

Exact source heading: 3.1 State taxonomy

Source lines: 71.

> Keep these meanings distinct:

Owner(s): [Plans and production availability](../packages/product-config/FEATURE.md).

## DOC-3-1-002

Exact source heading: 3.1 State taxonomy

Source lines: 73.

> - Demo: fixtures/local simulation, no real service side effects.

Owner(s): [Plans and production availability](../packages/product-config/FEATURE.md).

## DOC-3-1-003

Exact source heading: 3.1 State taxonomy

Source lines: 74.

> - Planned: NicheGen has not launched the capability.

Owner(s): [Plans and production availability](../packages/product-config/FEATURE.md).

## DOC-3-1-004

Exact source heading: 3.1 State taxonomy

Source lines: 75.

> - Available: live capability supported by the configured integration.

Owner(s): [Plans and production availability](../packages/product-config/FEATURE.md).

## DOC-3-1-005

Exact source heading: 3.1 State taxonomy

Source lines: 76.

> - Upgrade required: capability is live but not included in the current customer's plan.

Owner(s): [Plans and production availability](../packages/product-config/FEATURE.md).

## DOC-3-1-006

Exact source heading: 3.1 State taxonomy

Source lines: 77.

> - Connection required: capability is live but requires account authorization.

Owner(s): [Plans and production availability](../packages/product-config/FEATURE.md).

## DOC-3-1-007

Exact source heading: 3.1 State taxonomy

Source lines: 78.

> - Temporarily unavailable: released capability is affected by an outage or provider issue.

Owner(s): [Plans and production availability](../packages/product-config/FEATURE.md).

## DOC-3-1-008

Exact source heading: 3.1 State taxonomy

Source lines: 80.

> A lock icon must have an accessible explanation. Never send users to a paid upgrade to unlock a feature that has not actually launched.

Owner(s): [Plans and production availability](../packages/product-config/FEATURE.md).

## DOC-4-001

Exact source heading: 4. Technology and implementation constraints

Source lines: 84.

> This file adopts the latest budget-conscious direction from the conversation. It supersedes earlier suggestions to pay for Vercel Pro, Convex Pro, Meilisearch, or Ayrshare at launch.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-002

Exact source heading: 4. Technology and implementation constraints

Source lines: 88.

> | Language | TypeScript in frontend and backend integration code |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-003

Exact source heading: 4. Technology and implementation constraints

Source lines: 89.

> | Customer/admin frontend | React + Vite; one shared application with customer and admin layouts |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-004

Exact source heading: 4. Technology and implementation constraints

Source lines: 90.

> | Marketing frontend | Next.js static export for landing/SEO pages; keep dynamic business logic in the backend |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-005

Exact source heading: 4. Technology and implementation constraints

Source lines: 91.

> | Routing | Appropriate routing in each app; React Router is suitable for the Vite app |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-006

Exact source heading: 4. Technology and implementation constraints

Source lines: 92.

> | Styling | Shared CSS design tokens; Tailwind CSS if useful/existing; accessible component primitives |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-007

Exact source heading: 4. Technology and implementation constraints

Source lines: 93.

> | UI components | Reuse a small accessible set; shadcn/ui/Radix is an acceptable choice, not a required extra framework |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-008

Exact source heading: 4. Technology and implementation constraints

Source lines: 94.

> | Icons | One consistent outline icon family, such as Lucide |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-009

Exact source heading: 4. Technology and implementation constraints

Source lines: 95.

> | Charts | Small SVG/CSS charts or one chart library if needed; avoid a dependency for each chart |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-010

Exact source heading: 4. Technology and implementation constraints

Source lines: 96.

> | Hosting target | Cloudflare Pages for static builds; SPA route fallback must support direct dashboard URLs |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-011

Exact source heading: 4. Technology and implementation constraints

Source lines: 97.

> | Real backend/data | Convex, introduced in Core-1 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-012

Exact source heading: 4. Technology and implementation constraints

Source lines: 98.

> | Real authentication | Clerk, introduced in Core-1; do not add Firebase Auth in parallel |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-013

Exact source heading: 4. Technology and implementation constraints

Source lines: 99.

> | Storage/delivery | R2 plus a minimal Worker where needed |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-014

Exact source heading: 4. Technology and implementation constraints

Source lines: 100.

> | Scraping/data acquisition | Apify API; source/provider configuration owned by admin |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-015

Exact source heading: 4. Technology and implementation constraints

Source lines: 101.

> | Initial search | Convex indexes/search; Meilisearch deferred until a measured need |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-016

Exact source heading: 4. Technology and implementation constraints

Source lines: 102.

> | Publishing | Direct official social APIs; no Ayrshare dependency |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-017

Exact source heading: 4. Technology and implementation constraints

Source lines: 103.

> | Payments | Lemon Squeezy; no Stripe or Clerk Billing implementation |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-018

Exact source heading: 4. Technology and implementation constraints

Source lines: 104.

> | Optional text AI | DeepSeek, only for future tagging/copy/suggestions; not a scraper or publisher |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-019

Exact source heading: 4. Technology and implementation constraints

Source lines: 105.

> | Later media AI | Evaluate the observed Higgsfield/fal.ai/PixVerse/BytePlus families; exact models configured when integration begins |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-020

Exact source heading: 4. Technology and implementation constraints

Source lines: 106.

> | Product analytics | PostHog when live; demo analytics remain synthetic |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-021

Exact source heading: 4. Technology and implementation constraints

Source lines: 107.

> | Version control | Git; readable commits per completed milestone |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-022

Exact source heading: 4. Technology and implementation constraints

Source lines: 109.

> A small package-manager workspace is sufficient: `apps/web` for marketing, `apps/app` for customer/admin, and a shared UI/token package only when actually consumed by both. Do not create empty microservices or generic plugin frameworks. Scaffold `convex` and media/integration services when their implementation phase begins.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-4-023

Exact source heading: 4. Technology and implementation constraints

Source lines: 111.

> If there is already a working frontend in the repository, adapt to it rather than doing a gratuitous rewrite. Document any concrete conflict with these decisions.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-5-001

Exact source heading: 5. Visual direction from the screenshots

Source lines: 115.

> The screenshots show the same warmed-account screen with different sidebar scroll/hover positions. They do not show the actual Influencers or Content page bodies. Treat the browser URL and visible page body as the active destination; only one sidebar item may be active in NicheGen.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-002

Exact source heading: 5. Visual direction from the screenshots

Source lines: 117.

> Observed reference characteristics:

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-003

Exact source heading: 5. Visual direction from the screenshots

Source lines: 119.

> - Light, understated application background with near-black headings and muted gray supporting text.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-004

Exact source heading: 5. Visual direction from the screenshots

Source lines: 120.

> - Full-height left sidebar with workspace name/logo at the top, outline icons, readable labels, and softly rounded selected/hover states.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-005

Exact source heading: 5. Visual direction from the screenshots

Source lines: 121.

> - Separate scrolling for a long sidebar; settings near the bottom, always reachable.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-006

Exact source heading: 5. Visual direction from the screenshots

Source lines: 122.

> - Thin peach/orange trial strip at the top of the content area, with upgrade action on the right.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-007

Exact source heading: 5. Visual direction from the screenshots

Source lines: 123.

> - Large centered title and restrained description on the warmed-account page.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-008

Exact source heading: 5. Visual direction from the screenshots

Source lines: 124.

> - Centered purchase/quote card, thin multicolor border, account price at left and quantity field at right.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-009

Exact source heading: 5. Visual direction from the screenshots

Source lines: 125.

> - Checklist of service capabilities; small contextual help and bottom-right support affordance.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-010

Exact source heading: 5. Visual direction from the screenshots

Source lines: 127.

> Do not reproduce browser chrome, the macOS dock, Orbit Labbs identity, Fastlane logo, or accidental sidebar hover artifacts.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-001

Exact source heading: 5.1 NicheGen design tokens

Source lines: 131.

> These are proposed NicheGen tokens, not measured Fastlane source values:

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-002

Exact source heading: 5.1 NicheGen design tokens

Source lines: 135.

> | Page background | `#F8FAFC` |

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-003

Exact source heading: 5.1 NicheGen design tokens

Source lines: 136.

> | Surface | `#FFFFFF` |

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-004

Exact source heading: 5.1 NicheGen design tokens

Source lines: 137.

> | Primary text | `#0F172A` |

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-005

Exact source heading: 5.1 NicheGen design tokens

Source lines: 138.

> | Secondary text | `#64748B` |

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-006

Exact source heading: 5.1 NicheGen design tokens

Source lines: 139.

> | Border | `#E2E8F0` |

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-007

Exact source heading: 5.1 NicheGen design tokens

Source lines: 140.

> | Primary accent | Orange `#F97316`; use darker orange for small text on light backgrounds |

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-008

Exact source heading: 5.1 NicheGen design tokens

Source lines: 141.

> | Primary action | Near-black fill, white label |

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-009

Exact source heading: 5.1 NicheGen design tokens

Source lines: 142.

> | Accent surface | Pale orange `#FFF7ED` |

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-010

Exact source heading: 5.1 NicheGen design tokens

Source lines: 143.

> | Success/warning/error | Accessible green/amber/red with text/icon labels |

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-011

Exact source heading: 5.1 NicheGen design tokens

Source lines: 144.

> | Typeface | Geist or a comparable readable sans-serif; self-host/font fallback supported |

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-012

Exact source heading: 5.1 NicheGen design tokens

Source lines: 145.

> | Spacing | 4/8/12/16/24/32/48/64 px scale |

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-013

Exact source heading: 5.1 NicheGen design tokens

Source lines: 146.

> | Radius | 8–12 px controls, 12–16 px cards, rounded nav where appropriate |

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-014

Exact source heading: 5.1 NicheGen design tokens

Source lines: 147.

> | Sidebar | About 264 px expanded and 72 px collapsed on desktop |

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-015

Exact source heading: 5.1 NicheGen design tokens

Source lines: 148.

> | App headings | Generally 28–36 px; special marketing/offer title can be larger |

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-016

Exact source heading: 5.1 NicheGen design tokens

Source lines: 149.

> | Motion | Short 120–200 ms transitions; respect reduced-motion settings |

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-1-017

Exact source heading: 5.1 NicheGen design tokens

Source lines: 151.

> Use the gradient treatment sparingly on the warmed-account offer or one feature highlight. Avoid decorative gradients across ordinary dashboard cards. Financial/operational tables need compact, legible spacing; media discovery needs generous previews.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-2-001

Exact source heading: 5.2 Responsive/accessibility requirements

Source lines: 155.

> - Verify at approximately 375, 768, 1024, and 1440 px widths.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-2-002

Exact source heading: 5.2 Responsive/accessibility requirements

Source lines: 156.

> - Desktop sidebar collapses; mobile uses an accessible drawer and compact top bar.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-2-003

Exact source heading: 5.2 Responsive/accessibility requirements

Source lines: 157.

> - Calendar defaults to an agenda view on narrow screens. Tables scroll inside their own region or use a meaningful card alternative.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-2-004

Exact source heading: 5.2 Responsive/accessibility requirements

Source lines: 158.

> - No horizontal page overflow, clipped dialogs, or hidden primary actions at mobile widths.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-2-005

Exact source heading: 5.2 Responsive/accessibility requirements

Source lines: 159.

> - Keyboard navigation, visible focus, semantic headings/forms, accessible labels, contrast, focus trapping/restoration, and Escape-to-close behavior are required.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-2-006

Exact source heading: 5.2 Responsive/accessibility requirements

Source lines: 160.

> - Tooltips must work on focus, not only hover. Do not communicate state only by color.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-5-2-007

Exact source heading: 5.2 Responsive/accessibility requirements

Source lines: 161.

> - Respect reduced motion. Do not autoplay audible media or load every video in a grid at once.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-6-1-001

Exact source heading: 6.1 Required components

Source lines: 167.

> Build reusable Button, IconButton, Input, Textarea, Select, Checkbox, Tabs, Badge, Tooltip, Dialog, Drawer, Toast, Alert, EmptyState, Skeleton, Pagination, MediaCard, FileUpload, DataTable, StatCard, DateRange, WorkspaceSwitcher, and Plan/AvailabilityNotice components as actually needed.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-6-1-002

Exact source heading: 6.1 Required components

Source lines: 169.

> Every data-driven page must support loading, populated, empty, filtered-no-results, and error/retry states. Add permission/plan/provider states where relevant. Use shared primitives without making every page look like the same table.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-6-2-001

Exact source heading: 6.2 Mock behavior

Source lines: 173.

> - Use one central fixture dataset and predictable timestamps. A demo clock may anchor relative dates; never show a fictitious urgency countdown as a real customer deadline.

Owner(s): [Future demo data and review controls](../apps/dashboard/src/shared/demo-environment/FEATURE.md).

## DOC-6-2-002

Exact source heading: 6.2 Mock behavior

Source lines: 174.

> - Filters and sorting change displayed records. Search searches the fixture records. Pagination operates on actual filtered data.

Owner(s): [Future demo data and review controls](../apps/dashboard/src/shared/demo-environment/FEATURE.md).

## DOC-6-2-003

Exact source heading: 6.2 Mock behavior

Source lines: 175.

> - Create/edit/delete actions mutate local state and update related views. Destructive operations ask for confirmation.

Owner(s): [Future demo data and review controls](../apps/dashboard/src/shared/demo-environment/FEATURE.md).

## DOC-6-2-004

Exact source heading: 6.2 Mock behavior

Source lines: 176.

> - Persist only appropriate non-sensitive mock settings, drafts, and bookmarks locally. Provide Reset demo data.

Owner(s): [Future demo data and review controls](../apps/dashboard/src/shared/demo-environment/FEATURE.md).

## DOC-6-2-005

Exact source heading: 6.2 Mock behavior

Source lines: 177.

> - Use object URLs for temporary file previews; revoke them when no longer needed. Do not put uploaded media bytes, credentials, or tokens in localStorage.

Owner(s): [Future demo data and review controls](../apps/dashboard/src/shared/demo-environment/FEATURE.md).

## DOC-6-2-006

Exact source heading: 6.2 Mock behavior

Source lines: 178.

> - A completed demo scheduling action must appear in Calendar, Content, and Home consistently. Deleting an asset referenced by content requires an explicit warning/resolution.

Owner(s): [Future demo data and review controls](../apps/dashboard/src/shared/demo-environment/FEATURE.md).

## DOC-6-2-007

Exact source heading: 6.2 Mock behavior

Source lines: 179.

> - External unconfigured community/support links show a useful explanation; no `href="#"` dead buttons or redirects to Fastlane accounts.

Owner(s): [Future demo data and review controls](../apps/dashboard/src/shared/demo-environment/FEATURE.md).

## DOC-6-2-008

Exact source heading: 6.2 Mock behavior

Source lines: 180.

> - Fixture identity/status switches live in a developer demo control, not the customer production UI. Demo admin access is not a security model.

Owner(s): [Future demo data and review controls](../apps/dashboard/src/shared/demo-environment/FEATURE.md).

## DOC-6-3-001

Exact source heading: 6.3 Fixtures

Source lines: 184.

> Create fictional NicheGen workspaces/brands and synthetic metrics. Seed at least 24 inspiration entries across three niches and two source platforms; 12 content records; 12 media assets; several campaigns, influencers, accounts, billing histories, feedback tickets, and failed jobs. Include long captions, missing metrics, unavailable previews, no-connection states, and near-limit usage. Use original/local placeholder artwork or permitted sample media, not competitor assets.

Owner(s): [Central demo record contract](../packages/demo-data/FEATURE.md).

## DOC-6-3-002

Exact source heading: 6.3 Fixtures

Source lines: 186.

> Search/filter results and detail screens must refer to the same records. Mark demo metrics clearly and handle missing measurements as unavailable rather than zero.

Owner(s): [Central demo record contract](../packages/demo-data/FEATURE.md).

## WEB-01

Exact source heading: 7.1 Landing page — WEB-01 (`/`)

Source lines: 192, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 208, 210.

> Build a complete, polished page with:

> 1. Responsive header: NicheGen mark, Product/Features, Tools, Pricing, Resources, Sign in, primary CTA.

> 2. Hero: original clear message focused on finding content inspiration and planning publication; primary Start/Explore action and secondary View demo.

> 3. Realistic dashboard/product preview built from NicheGen UI, with a coherent path into demo.

> 4. Core benefits: niche discovery, saved inspiration, calendar, connected accounts, publishing visibility.

> 5. How it works: discover → organize/upload → approve/schedule → measure.

> 6. Media examples by format, with synthetic/example labels where needed.

> 7. Full feature overview: discovery, suggestions, editors, automations, AI Studio, influencers, analytics, managed accounts. Show release availability honestly.

> 8. Integration section with separate available/planned states for Instagram, TikTok, and YouTube.

> 9. Managed-account and influencer previews, marked planned until operational.

> 10. Audience/use-case cards for creators, apps/SaaS, e-commerce, and agencies.

> 11. Pricing preview linked to the full plan page.

> 12. FAQ accordion covering sources, account connections, availability, scheduling, credits, cancellation, and content ownership.

> 13. Final CTA and complete footer: product, tools, resources, developer docs, company/support, privacy/terms.

> A testimonial component may exist in the design system, but hide it until real approved testimonials exist; do not seed invented endorsements as customer proof. Do not claim guaranteed virality, guaranteed sales attribution, or immunity from account restrictions.

> Acceptance: header/mobile menu, anchors, FAQ, tool navigation, demo entry, sign-in entry, and pricing switch all work; every visible CTA has a defined destination/state.

Owner(s): [Landing page](../apps/marketing/src/features/landing/FEATURE.md).

## WEB-02

Exact source heading: 7.2 Public route inventory

Source lines: 216.

> | WEB-02 | `/features` | All product modules, screenshots/previews, availability and relevant deep links |

Owner(s): [Product feature overview](../apps/marketing/src/features/features/FEATURE.md).

## WEB-03

Exact source heading: 7.2 Public route inventory

Source lines: 217.

> | WEB-03 | `/pricing` | Free/Starter/Growth/Pro comparison layout, interval toggle, limits and FAQ |

Owner(s): [Public pricing](../apps/marketing/src/features/pricing/FEATURE.md).

## WEB-04

Exact source heading: 7.2 Public route inventory

Source lines: 218.

> | WEB-04 | `/tools` | Searchable/grouped directory for all tool families below |

Owner(s): [Public tool directory and detail frame](../apps/marketing/src/features/tool-directory/FEATURE.md).

## WEB-05

Exact source heading: 7.2 Public route inventory

Source lines: 219.

> | WEB-05 | `/use-cases/:slug` | Original pages/presets for mobile apps, SaaS, e-commerce, dropshipping, agencies, TikTok Shop, and UGC advertising |

Owner(s): [Mobile apps use case](../apps/marketing/src/features/use-case-mobile-apps/FEATURE.md), [SaaS use case](../apps/marketing/src/features/use-case-saas/FEATURE.md), [E-commerce use case](../apps/marketing/src/features/use-case-e-commerce/FEATURE.md), [Dropshipping use case](../apps/marketing/src/features/use-case-dropshipping/FEATURE.md), [Agencies use case](../apps/marketing/src/features/use-case-agencies/FEATURE.md), [TikTok Shop use case](../apps/marketing/src/features/use-case-tiktok-shop/FEATURE.md), [UGC advertising use case](../apps/marketing/src/features/use-case-ugc-advertising/FEATURE.md).

## WEB-06

Exact source heading: 7.2 Public route inventory

Source lines: 220.

> | WEB-06 | `/resources` | Guides, comparisons, alternatives, reviews, pricing guides, and model explainers directory |

Owner(s): [Resource directory](../apps/marketing/src/features/resources/FEATURE.md).

## WEB-07

Exact source heading: 7.2 Public route inventory

Source lines: 221.

> | WEB-07 | `/blog` and `/blog/:slug` | Article listing/detail template; original sample editorial content clearly identified |

Owner(s): [Blog articles](../apps/marketing/src/features/blog/FEATURE.md), [Shared editorial presentation](../apps/marketing/src/features/editorial-frame/FEATURE.md).

## WEB-08

Exact source heading: 7.2 Public route inventory

Source lines: 222.

> | WEB-08 | `/compare/:slug`, `/alternatives/:slug`, `/reviews/:slug` | Shared editorial templates, dated/source-backed comparisons when published |

Owner(s): [Product comparisons](../apps/marketing/src/features/comparisons/FEATURE.md), [Alternatives guides](../apps/marketing/src/features/alternatives/FEATURE.md), [Product reviews](../apps/marketing/src/features/reviews/FEATURE.md), [Shared editorial presentation](../apps/marketing/src/features/editorial-frame/FEATURE.md).

## WEB-09

Exact source heading: 7.2 Public route inventory

Source lines: 223.

> | WEB-09 | `/pricing-guides/:slug`, `/models/:slug` | Editorial templates; model explainer is not proof of a live integration |

Owner(s): [Pricing guides](../apps/marketing/src/features/pricing-guides/FEATURE.md), [Model explainers](../apps/marketing/src/features/model-explainers/FEATURE.md), [Shared editorial presentation](../apps/marketing/src/features/editorial-frame/FEATURE.md).

## WEB-10

Exact source heading: 7.2 Public route inventory

Source lines: 224.

> | WEB-10 | `/docs` and `/docs/:slug` | Getting started, integration overview, API/MCP navigation and availability |

Owner(s): [Public product and developer documentation](../apps/marketing/src/features/documentation/FEATURE.md).

## WEB-11

Exact source heading: 7.2 Public route inventory

Source lines: 225.

> | WEB-11 | `/contact`, `/affiliates`, `/careers` | Working informational/form UI; no invented vacancies or live referral claims |

Owner(s): [Contact](../apps/marketing/src/features/contact/FEATURE.md), [Affiliate information](../apps/marketing/src/features/affiliates/FEATURE.md), [Careers](../apps/marketing/src/features/careers/FEATURE.md).

## WEB-12

Exact source heading: 7.2 Public route inventory

Source lines: 226.

> | WEB-12 | `/privacy`, `/terms`, `/data-deletion` | Structured NicheGen policy drafts; review needed before production collection |

Owner(s): [Privacy draft](../apps/marketing/src/features/legal-privacy/FEATURE.md), [Terms draft](../apps/marketing/src/features/legal-terms/FEATURE.md), [Data deletion draft](../apps/marketing/src/features/legal-data-deletion/FEATURE.md).

## WEB-13

Exact source heading: 7.2 Public route inventory

Source lines: 227.

> | WEB-13 | `/changelog`, `/roadmap`, `/status` | Public release/system information UI sharing demo records with admin |

Owner(s): [Public changelog](../apps/marketing/src/features/changelog/FEATURE.md), [Public roadmap](../apps/marketing/src/features/roadmap/FEATURE.md), [Public system status](../apps/marketing/src/features/system-status/FEATURE.md), [Public and help content operations](../apps/dashboard/src/features/admin/content-ops/FEATURE.md), [Central demo record contract](../packages/demo-data/FEATURE.md).

## WEB-14

Exact source heading: 7.2 Public route inventory

Source lines: 228.

> | WEB-14 | Catch-all | Useful 404 page and return navigation |

Owner(s): [Public not-found page](../apps/marketing/src/features/not-found/FEATURE.md).

## DOC-7-2-001

Exact source heading: 7.2 Public route inventory

Source lines: 230.

> All public templates require distinct meaningful content. Avoid publishing hundreds of empty SEO routes. Lists must link only to implemented detail pages or clearly unavailable entries.

Owner(s): [Shared editorial presentation](../apps/marketing/src/features/editorial-frame/FEATURE.md).

## WEB-15

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 234, 238, 239, 240, 241, 243.

> All 19 identified reference entry points must have a NicheGen equivalent card and detail page using a shared template. Routes below are proposed NicheGen slugs.

> | Calculators | `engagement-rate-calculator`, `tiktok-engagement-calculator`, `instagram-engagement-calculator`, `tiktok-earnings-calculator` | Inputs, explanation, result, reset, validation; browser-side arithmetic |

> | AI/creation | `ai-influencer-generator`, `ai-ugc-video-generator`, `ugc-ads`, `tiktok-video-generator`, `slideshow-maker`, `meme-generator`, `hook-generator`, `faceless-video-generator`, `avatar-video-generator`, `instagram-reels-maker` | Format-specific preview/input UI linking to the relevant dashboard module; planned generation labeled |

> | Publishing | `tiktok-scheduler`, `social-media-scheduler` | Scheduling explanation, account requirements, calendar preview/demo CTA |

> | Accounts | `warmed-accounts`, `aged-accounts-guide`, `followers-guide` | Managed-service preview and educational alternatives; not a followers-sales checkout |

> Calculator formulas must be explained. Engagement rate uses an explicitly selected denominator (views or followers) and cannot divide by zero. Earnings estimates use editable assumptions and must not be presented as guaranteed income. Do not invent benchmark statistics.

Owner(s): [Public tool directory and detail frame](../apps/marketing/src/features/tool-directory/FEATURE.md), [Engagement rate calculator](../apps/marketing/src/features/tool-engagement-rate-calculator/FEATURE.md), [TikTok engagement calculator](../apps/marketing/src/features/tool-tiktok-engagement-calculator/FEATURE.md), [Instagram engagement calculator](../apps/marketing/src/features/tool-instagram-engagement-calculator/FEATURE.md), [TikTok earnings estimate](../apps/marketing/src/features/tool-tiktok-earnings-calculator/FEATURE.md), [AI influencer generator preview](../apps/marketing/src/features/tool-ai-influencer-generator/FEATURE.md), [AI UGC video preview](../apps/marketing/src/features/tool-ai-ugc-video-generator/FEATURE.md), [UGC advertising preview](../apps/marketing/src/features/tool-ugc-ads/FEATURE.md), [TikTok video preview](../apps/marketing/src/features/tool-tiktok-video-generator/FEATURE.md), [Slideshow maker preview](../apps/marketing/src/features/tool-slideshow-maker/FEATURE.md), [Meme and wall-of-text preview](../apps/marketing/src/features/tool-meme-generator/FEATURE.md), [Hook generator preview](../apps/marketing/src/features/tool-hook-generator/FEATURE.md), [Faceless video preview](../apps/marketing/src/features/tool-faceless-video-generator/FEATURE.md), [Avatar video preview](../apps/marketing/src/features/tool-avatar-video-generator/FEATURE.md), [Instagram Reels preview](../apps/marketing/src/features/tool-instagram-reels-maker/FEATURE.md), [TikTok scheduling guide](../apps/marketing/src/features/tool-tiktok-scheduler/FEATURE.md), [Social scheduling guide](../apps/marketing/src/features/tool-social-media-scheduler/FEATURE.md), [Managed accounts preview](../apps/marketing/src/features/tool-warmed-accounts/FEATURE.md), [Aged accounts guide](../apps/marketing/src/features/tool-aged-accounts-guide/FEATURE.md), [Followers education guide](../apps/marketing/src/features/tool-followers-guide/FEATURE.md).

## WEB-16

Exact source heading: 7.4 Pricing configuration — WEB-16

Source lines: 247, 249.

> NicheGen prices are not finalized. Put plans in one shared configuration consumed by the website, upgrade page, admin previews, and mock entitlement state. Use Free/Starter/Growth/Pro for layout coverage. If numbers are needed to build the prototype, use clearly labeled illustrative prices, never silently adopt Fastlane's terms as final NicheGen pricing.

> Include price, currency, billing interval, annual total where applicable, workspaces, connected accounts, saved content, posting allowance, storage, optional AI credits, and support. Keep available features separate from planned features. No checkout charge in UI phase. Do not display fake urgency or a trial for every visitor.

Owner(s): [Public pricing](../apps/marketing/src/features/pricing/FEATURE.md), [Plan upgrade previews](../apps/dashboard/src/features/customer/upgrade/FEATURE.md), [Platform configuration and maintenance](../apps/dashboard/src/features/admin/settings/FEATURE.md), [Plans and production availability](../packages/product-config/FEATURE.md).

## APP-00

Exact source heading: 8.1 Shell — APP-00

Source lines: 255, 257, 259.

> Use a workspace switcher, collapsible sidebar, contextual page header, optional trial/usage strip, global create/upload action where relevant, notification center, and user menu.

> Preserve the reference's navigation coverage in this order: Home, Blitz, Inspiration Library, Automations, AI Studio, Influencers, Content, Library, Calendar, Analytics, Warmed Accounts, Upgrade, Refer & Earn, Brand, Guide, Feedback, Community, Settings. Community can have a Discord icon/link once configured. Settings includes Connections and Developers. An admin link is visible only to a real authorized admin in production, or within clearly labeled demo controls.

> On small screens, keep all destinations reachable through the drawer. The active item follows the actual route. Trial/limit strips support trial, paid, free, expired, and near-limit demos without a fabricated live countdown.

Owner(s): [Community and support links](../apps/dashboard/src/features/customer/community/FEATURE.md), [Customer navigation and workspace shell](../apps/dashboard/src/shared/navigation/FEATURE.md).

## DOC-8-2-001

Exact source heading: 8.2 Screen specifications

Source lines: 263.

> Each row is mandatory UI scope. Core timing indicates when real behavior is expected, not whether the screen is built now.

Owner(s): [Customer navigation and workspace shell](../apps/dashboard/src/shared/navigation/FEATURE.md).

## APP-01

Exact source heading: 8.2 Screen specifications

Source lines: 267.

> | APP-01 `/sign-in`, `/sign-up`, `/forgot-password` | Email/Google entry designs, validation, loading/error, terms links, demo entry. Local simulation must not claim real account creation. | Core-1 with Clerk |

Owner(s): [Authentication entry](../apps/dashboard/src/features/customer/authentication/FEATURE.md).

## APP-02

Exact source heading: 8.2 Screen specifications

Source lines: 268.

> | APP-02 `/onboarding` | Workspace name, niche, country/timezone, language, goal, website or manual brand info; step navigation, validation, progress, completion. Manual entry works first; website scan has preview/error/fallback states. | Manual Core-1; scan Expansion |

Owner(s): [Workspace and brand onboarding](../apps/dashboard/src/features/customer/onboarding/FEATURE.md).

## APP-03

Exact source heading: 8.2 Screen specifications

Source lines: 269.

> | APP-03 `/app` | Setup checklist, relevant inspiration, upcoming posts, recent content, connected accounts, usage, seven-day demo metrics, useful empty state. | Core-1 |

Owner(s): [Customer home](../apps/dashboard/src/features/customer/home/FEATURE.md).

## APP-04

Exact source heading: 8.2 Screen specifications

Source lines: 270.

> | APP-04 `/app/blitz` | Brand-aware suggestion queue, format/niche preferences, idea detail, skip/save/edit, previous/next, list alternative to swiping; selecting an idea creates a demo content draft. | Expansion |

Owner(s): [Blitz suggestions and angles](../apps/dashboard/src/features/customer/blitz/FEATURE.md).

## APP-05

Exact source heading: 8.2 Screen specifications

Source lines: 271.

> | APP-05 `/app/inspiration` | Detailed specification in Section 9: search, filters, media grid, metrics, source, save/collections, detail view. | Core-1 |

Owner(s): [Inspiration discovery](../apps/dashboard/src/features/customer/inspiration/FEATURE.md).

## APP-06

Exact source heading: 8.2 Screen specifications

Source lines: 272.

> | APP-06 `/app/automations` and `/:id` | Campaign list, status/budget/account filters, builder with date range/timezone/frequency/accounts/formats, content review, preview launch, pause/resume/cancel, timeline and failures. | Existing media Core-2; AI Expansion |

Owner(s): [Campaign automations](../apps/dashboard/src/features/customer/automations/FEATURE.md).

## APP-07

Exact source heading: 8.2 Screen specifications

Source lines: 273.

> | APP-07 `/app/ai-studio` | Image/animation/edit tabs, prompt, optional references, model selector, settings, quote, job queue/history, before/after or output preview, save to Library. Simulate success/failure; never show fake real generation. | Expansion |

Owner(s): [AI Studio](../apps/dashboard/src/features/customer/ai-studio/FEATURE.md).

## APP-08

Exact source heading: 8.2 Screen specifications

Source lines: 274.

> | APP-08 `/app/influencers` and `/:id` | Character gallery, search/filter, creation dialog with name/reference/appearance, variations, consistency references, preparation/ready/failed states, linked angles/content/accounts, archive. | Expansion |

Owner(s): [Persistent influencers](../apps/dashboard/src/features/customer/influencers/FEATURE.md).

## APP-09

Exact source heading: 8.2 Screen specifications

Source lines: 275.

> | APP-09 `/app/content` and `/:id` | Grid/list of draft/approved/scheduled/published/failed items, format filters, search, detail, edit/duplicate/archive, create from upload/template, bulk selection with meaningful actions. | Uploads Core-1; generators Expansion |

Owner(s): [Content inventory and details](../apps/dashboard/src/features/customer/content/FEATURE.md).

## APP-10

Exact source heading: 8.2 Screen specifications

Source lines: 276.

> | APP-10 `/app/content/new`, `/app/content/:id/edit` | Format selection and editors defined below; content preview and scheduling handoff. | Basic composer Core-1; full editor Expansion |

Owner(s): [Format selection and basic composer](../apps/dashboard/src/features/customer/composer/FEATURE.md), [Shared content editor controls](../apps/dashboard/src/features/customer/editor-controls/FEATURE.md).

## APP-11

Exact source heading: 8.2 Screen specifications

Source lines: 277.

> | APP-11 `/app/library` | Uploaded/generated/licensed asset tabs, grid/list, folders or tags, upload preview, media metadata, reference usage, rename/delete and pagination. Distinct from external Inspiration. | Uploads Core-1; shared AI/UGC Expansion |

Owner(s): [Owned asset library](../apps/dashboard/src/features/customer/library/FEATURE.md).

## APP-12

Exact source heading: 8.2 Screen specifications

Source lines: 278.

> | APP-12 `/app/calendar` | Month/week/agenda modes, account/status filters, timezone, click-to-create, post detail, edit/reschedule/cancel, conflict/validation feedback; drag optional with keyboard/form alternative. | Core-1 |

Owner(s): [Calendar and post management](../apps/dashboard/src/features/customer/calendar/FEATURE.md).

## APP-13

Exact source heading: 8.2 Screen specifications

Source lines: 279.

> | APP-13 `/app/analytics` | Date/account/platform/content filters, metric cards/charts, top posts, format comparisons, zero/missing-data handling, export. Traffic comparison identified as correlation. | Basic Core-2; deeper Expansion |

Owner(s): [Social and traffic analytics](../apps/dashboard/src/features/customer/analytics/FEATURE.md).

## APP-14

Exact source heading: 8.2 Screen specifications

Source lines: 280.

> | APP-14 `/app/warmed-accounts` | Quote/configuration card, platform/country/niche/quantity, service information, readiness/order list, detail/status and support; sample totals update correctly. | Expansion |

Owner(s): [Warmed account quotes and orders](../apps/dashboard/src/features/customer/warmed-accounts/FEATURE.md).

## APP-15

Exact source heading: 8.2 Screen specifications

Source lines: 281.

> | APP-15 `/app/upgrade` | Shared plan comparison, interval selection, current plan, limits, optional credits/add-ons, order preview and billing portal affordance. Demo payment never real. | Core-1 for released plans |

Owner(s): [Plan upgrade previews](../apps/dashboard/src/features/customer/upgrade/FEATURE.md).

## APP-16

Exact source heading: 8.2 Screen specifications

Source lines: 282.

> | APP-16 `/app/referrals` | Referral-link demo, copy, clicks/conversions/pending/paid rewards, explanation and terms, unavailable states. | Expansion |

Owner(s): [Refer and earn](../apps/dashboard/src/features/customer/referrals/FEATURE.md).

## APP-17

Exact source heading: 8.2 Screen specifications

Source lines: 283.

> | APP-17 `/app/brand` | Brand facts, products/services, audience, tone, language, niches, colors/logo, goals, approved claims, exclusions, content angles; edit/save/revert. | Manual Core-1; AI extraction Expansion |

Owner(s): [Brand settings and content angles](../apps/dashboard/src/features/customer/brand/FEATURE.md).

## APP-18

Exact source heading: 8.2 Screen specifications

Source lines: 284.

> | APP-18 `/app/guide` and `/:slug` | Searchable quickstart/checklists/articles for connecting accounts, inspiration, uploading, scheduling, billing, planned features. | Core-1 |

Owner(s): [Customer guides and checklists](../apps/dashboard/src/features/customer/guide/FEATURE.md).

## APP-19

Exact source heading: 8.2 Screen specifications

Source lines: 285.

> | APP-19 `/app/feedback` | Bug/feature/other form, message, optional attachment preview, validation, mock ticket status/list and confirmation; no real external send in demo. | Core-1 |

Owner(s): [Feedback and ticket status](../apps/dashboard/src/features/customer/feedback/FEATURE.md).

## APP-20

Exact source heading: 8.2 Screen specifications

Source lines: 286.

> | APP-20 `/app/settings` | Profile, workspace, membership, notifications, timezone/language, privacy/deletion, billing and usage navigation. | Core-1 |

Owner(s): [Profile and workspace settings](../apps/dashboard/src/features/customer/settings/FEATURE.md).

## APP-21

Exact source heading: 8.2 Screen specifications

Source lines: 287.

> | APP-21 `/app/settings/connections` | Instagram/TikTok/YouTube connection cards, eligible account info, connection/reconnect/revoke states, account details, scopes explanation, expiry. Distinguish planned integration from disconnected. | Instagram Core-1; others Core-2 |

Owner(s): [Social account connections](../apps/dashboard/src/features/customer/connections/FEATURE.md).

## APP-22

Exact source heading: 8.2 Screen specifications

Source lines: 288.

> | APP-22 `/app/settings/billing` | Current subscription, renewal/expiry, invoices, usage, cancellation/resume/portal preview, payment-failed and canceled-but-active states. | Core-1 |

Owner(s): [Subscription, invoices and usage](../apps/dashboard/src/features/customer/billing/FEATURE.md).

## APP-23

Exact source heading: 8.2 Screen specifications

Source lines: 289.

> | APP-23 `/app/settings/members` | Owner/admin/editor/viewer list, invitation form, pending/revoked state, role editing and access explanations. | Roles as needed Core-1 |

Owner(s): [Workspace membership settings](../apps/dashboard/src/features/customer/members/FEATURE.md), [Identity, roles and workspace ownership](../apps/dashboard/src/shared/identity-access/FEATURE.md).

## APP-24

Exact source heading: 8.2 Screen specifications

Source lines: 290.

> | APP-24 `/app/settings/developers` | API-key list, create/revoke mock, scope selection, masked values, REST/MCP connection snippets, docs links, usage, unavailable state. | Expansion |

Owner(s): [REST and MCP developer access](../apps/dashboard/src/features/customer/developers/FEATURE.md).

## APP-25

Exact source heading: 8.2 Screen specifications

Source lines: 291.

> | APP-25 `/app/notifications` | Job/post/account/billing notices, read/unread, relevant record links, empty state. May also be a header drawer. | Core-1 |

Owner(s): [Notification center](../apps/dashboard/src/features/customer/notifications/FEATURE.md).

## APP-26

Exact source heading: 8.2 Screen specifications

Source lines: 292.

> | APP-26 `/app/engagement` | Preview of comments/interactions and insights with filters/detail/reply draft; explicitly exploratory because release scope is unverified in the reference. | Backlog only |

Owner(s): [Exploratory engagement preview](../apps/dashboard/src/features/customer/engagement/FEATURE.md).

## DOC-8-3-001

Exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05

Source lines: 296.

> All editors must expose editable copy, preview, saved/unsaved state, undo/revert where practical, asset selection, draft save, and scheduling handoff. UI previews may compose text/images in browser; full rendering stays deferred.

Owner(s): [Shared content editor controls](../apps/dashboard/src/features/customer/editor-controls/FEATURE.md).

## EDIT-01

Exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05

Source lines: 298.

> - EDIT-01 Slideshow: add/remove/reorder slides; edit title/body; choose image/crop/theme/text position; slide navigation; caption; export preview.

Owner(s): [Shared content editor controls](../apps/dashboard/src/features/customer/editor-controls/FEATURE.md), [Slideshow editor](../apps/dashboard/src/features/customer/editor-slideshow/FEATURE.md).

## EDIT-02

Exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05

Source lines: 299.

> - EDIT-02 Wall of text / meme: background asset, text overlay, typography/alignment/position, crop and duration where relevant.

Owner(s): [Shared content editor controls](../apps/dashboard/src/features/customer/editor-controls/FEATURE.md), [Wall of text / meme editor](../apps/dashboard/src/features/customer/editor-wall-text/FEATURE.md).

## EDIT-03

Exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05

Source lines: 300.

> - EDIT-03 Video hook + demo: choose hook, upload/select demo footage, scene order, captions/CTA, simple timeline and duration readout.

Owner(s): [Shared content editor controls](../apps/dashboard/src/features/customer/editor-controls/FEATURE.md), [Video hook + demo editor](../apps/dashboard/src/features/customer/editor-hook-demo/FEATURE.md).

## EDIT-04

Exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05

Source lines: 301.

> - EDIT-04 Green-screen: foreground and background selectors, crop/position/scale, text/audio controls, preview placeholder with accurate missing-asset state.

Owner(s): [Shared content editor controls](../apps/dashboard/src/features/customer/editor-controls/FEATURE.md), [Green-screen editor](../apps/dashboard/src/features/customer/editor-green-screen/FEATURE.md).

## EDIT-05

Exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05

Source lines: 302.

> - EDIT-05 UGC/avatar/faceless: script, character/reference, voice/language when supported, scene list, model/settings, cost preview, simulated preparation/build states.

Owner(s): [Shared content editor controls](../apps/dashboard/src/features/customer/editor-controls/FEATURE.md), [UGC preset editor](../apps/dashboard/src/features/customer/editor-ugc/FEATURE.md), [Avatar preset editor](../apps/dashboard/src/features/customer/editor-avatar/FEATURE.md), [Faceless preset editor](../apps/dashboard/src/features/customer/editor-faceless/FEATURE.md).

## DOC-8-3-002

Exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05

Source lines: 304.

> An inspiration-derived draft retains the source reference but must not silently import third-party media into publishable assets. Existing customer-uploaded content can be scheduled without an AI editor.

Owner(s): [Shared content editor controls](../apps/dashboard/src/features/customer/editor-controls/FEATURE.md).

## OFFER-01

Exact source heading: 8.4 Warmed-account screen — OFFER-01

Source lines: 308, 310.

> Use the supplied screenshot's visual hierarchy: centered title/description, distinct bordered offer card, unit price/configuration at top, quantity minimum 1, checklist, contextual help and quote summary. Include platform, country and niche selection; monthly service and per-upload charges must be separate. Use configurable illustrative amounts in demo, visibly identified as such. Do not hardcode the screenshot's $100 as NicheGen's actual price.

> Add an order list with requested/preparing/ready/paused/failed/canceled examples and a detail panel for lead time/allowance/support. In live Core-1 this feature is Planned, not purchasable. Do not repeat an anti-ban guarantee from the screenshot.

Owner(s): [Warmed account quotes and orders](../apps/dashboard/src/features/customer/warmed-accounts/FEATURE.md).

## DISC-01

Exact source heading: 9.1 Inspiration library — DISC-01

Source lines: 316, 318, 320.

> The default view shows a useful media grid, not a blank query box. Support keyword search, platform, niche, format, date/age range, available view range, sort, active filter chips, clear filters, pagination/load more, and saved-only mode.

> Each card includes permitted thumbnail/preview, format/platform, concise caption, creator, available metrics, publication age, and a bookmark action. Clicking opens a drawer/detail page with source link, metadata, metric observation time, snapshots if available, collection action, notes, and Create draft inspired by this.

> No preview available must show a clean fallback and original link. All counters distinguish unknown from zero. Optional virality labels must explain the heuristic; they are not predictions or guarantees.

Owner(s): [Inspiration discovery](../apps/dashboard/src/features/customer/inspiration/FEATURE.md).

## DISC-02

Exact source heading: 9.1 Inspiration library — DISC-01

Source lines: 322.

> DISC-02 Collections: create/rename/delete collection, add/remove bookmarks, counts, empty state, and persistence. Shared source records are separate from workspace-private bookmarks and notes.

Owner(s): [Collections, bookmarks and notes](../apps/dashboard/src/features/customer/collections/FEATURE.md).

## DISC-03

Exact source heading: 9.1 Inspiration library — DISC-01

Source lines: 324.

> DISC-03 Ranking: begin with relevance, popularity, freshness, and engagement where supplied. View velocity requires at least two dated snapshots. Filter/sort calculations must handle absent counters, old posts, and zero denominators.

Owner(s): [Inspiration discovery](../apps/dashboard/src/features/customer/inspiration/FEATURE.md).

## DISC-04

Exact source heading: 9.1 Inspiration library — DISC-01

Source lines: 326.

> DISC-04 Cost behavior: browsing/searching the library never initiates a paid scrape per customer. Admin-configured jobs collect shared data; user requests can be queued/limited later. Do not download every referenced video into R2.

Owner(s): [Inspiration discovery](../apps/dashboard/src/features/customer/inspiration/FEATURE.md), [Shared ingestion operations](../apps/dashboard/src/features/admin/ingestion/FEATURE.md).

## POST-01

Exact source heading: 9.2 Composer and scheduling — POST-01

Source lines: 330.

> The composer supports user media upload/selection, caption, destination(s), platform preview, account eligibility notices, time/timezone, draft save, and explicit review. Per-platform fields and validation differ; do not present one universal set of controls as valid everywhere.

Owner(s): [Format selection and basic composer](../apps/dashboard/src/features/customer/composer/FEATURE.md), [Publication review and destination status](../apps/dashboard/src/features/customer/publishing/FEATURE.md).

## POST-02

Exact source heading: 9.2 Composer and scheduling — POST-01

Source lines: 332.

> POST-02 Demo path: upload/select fixture media → save draft → choose fixture account → approve → schedule locally → see item in Calendar/Home/Content → simulate status update from demo control. The actual Publish button is unavailable without a live integration.

Owner(s): [Content inventory and details](../apps/dashboard/src/features/customer/content/FEATURE.md), [Format selection and basic composer](../apps/dashboard/src/features/customer/composer/FEATURE.md), [Calendar and post management](../apps/dashboard/src/features/customer/calendar/FEATURE.md), [Publication review and destination status](../apps/dashboard/src/features/customer/publishing/FEATURE.md).

## POST-03

Exact source heading: 9.2 Composer and scheduling — POST-01

Source lines: 334.

> POST-03 Real state model: draft → scheduled → validating → submitting → processing → published. Include canceled, retryable failure, reconnect required, and uncertain/manual review. A timeout after submission requires reconciliation, not immediate blind re-upload.

Owner(s): [Calendar and post management](../apps/dashboard/src/features/customer/calendar/FEATURE.md), [Publication review and destination status](../apps/dashboard/src/features/customer/publishing/FEATURE.md).

## POST-04

Exact source heading: 9.2 Composer and scheduling — POST-01

Source lines: 336.

> POST-04 Separate post per destination. One destination succeeding while another fails must be visible. Store external request/post IDs, attempt history and useful errors. Save the exact approved content revision and settings.

Owner(s): [Content inventory and details](../apps/dashboard/src/features/customer/content/FEATURE.md), [Calendar and post management](../apps/dashboard/src/features/customer/calendar/FEATURE.md), [Publication review and destination status](../apps/dashboard/src/features/customer/publishing/FEATURE.md).

## POST-05

Exact source heading: 9.2 Composer and scheduling — POST-01

Source lines: 338.

> POST-05 Implement UTC storage with IANA timezone context, invalid/past time handling, reschedule/cancel, and refresh token/permission checks. Recurrence respects local calendar dates and daylight-saving changes.

Owner(s): [Campaign automations](../apps/dashboard/src/features/customer/automations/FEATURE.md), [Calendar and post management](../apps/dashboard/src/features/customer/calendar/FEATURE.md), [Publication review and destination status](../apps/dashboard/src/features/customer/publishing/FEATURE.md).

## POST-06

Exact source heading: 9.2 Composer and scheduling — POST-01

Source lines: 340.

> POST-06 Instagram goes live first when eligible permissions are approved; TikTok/YouTube remain previewable until separately supported. TikTok user consent, preview/privacy/disclosure controls and audits must be implemented to current platform requirements. Do not promise silent publication solely because OAuth succeeded.

Owner(s): [Calendar and post management](../apps/dashboard/src/features/customer/calendar/FEATURE.md), [Social account connections](../apps/dashboard/src/features/customer/connections/FEATURE.md), [Publication review and destination status](../apps/dashboard/src/features/customer/publishing/FEATURE.md).

## DOC-10-001

Exact source heading: 10. Admin panel requirements

Source lines: 344.

> Admin is a separate layout under `/admin`, sharing design tokens but using denser operational tables. Include a clear Admin label, grouped navigation, search where useful, current operator, audit access, and Back to workspace. The following screens are NicheGen operational requirements based on the public module inventory; they are not a claim that Fastlane's private admin looks identical.

Owner(s): [Admin navigation and operational shell](../apps/dashboard/src/features/admin/navigation/FEATURE.md).

## ADM-01

Exact source heading: 10. Admin panel requirements

Source lines: 348.

> | ADM-01 `/admin` | Overview: customers/workspaces, active subscriptions, ingestion health, posting success/failures, job queue, spend and alerts. Synthetic data labeled. |

Owner(s): [Operational overview](../apps/dashboard/src/features/admin/overview/FEATURE.md).

## ADM-02

Exact source heading: 10. Admin panel requirements

Source lines: 349.

> | ADM-02 `/admin/users`, `/:id` | Search/filter users, profile, memberships, account state, activity, mock suspend/reactivate with reason and audit event. |

Owner(s): [User operations](../apps/dashboard/src/features/admin/users/FEATURE.md).

## ADM-03

Exact source heading: 10. Admin panel requirements

Source lines: 350.

> | ADM-03 `/admin/workspaces`, `/:id` | Workspace owner/plan, content/accounts/storage/usage, status, detail tabs and operational history. |

Owner(s): [Workspace operations](../apps/dashboard/src/features/admin/workspaces/FEATURE.md).

## ADM-04

Exact source heading: 10. Admin panel requirements

Source lines: 351.

> | ADM-04 `/admin/subscriptions` | Plan/status filters, subscription detail, renewal/cancellation/failed-payment states, linked billing account and adjustment preview. |

Owner(s): [Subscription operations](../apps/dashboard/src/features/admin/subscriptions/FEATURE.md).

## ADM-05

Exact source heading: 10. Admin panel requirements

Source lines: 352.

> | ADM-05 `/admin/credits` | Grant/reservation/settlement/release ledger, workspace filters, signed adjustments requiring reason, balance/history. Later AI allowance supported in UI. |

Owner(s): [Usage and credit ledger](../apps/dashboard/src/features/admin/credits/FEATURE.md).

## ADM-06

Exact source heading: 10. Admin panel requirements

Source lines: 353.

> | ADM-06 `/admin/ingestion` | Source list/configuration, niche/creator/hashtag inputs, schedule/limits, run-now simulation, enabled/paused state, run history and dataset/validation errors. |

Owner(s): [Shared ingestion operations](../apps/dashboard/src/features/admin/ingestion/FEATURE.md).

## ADM-07

Exact source heading: 10. Admin panel requirements

Source lines: 354.

> | ADM-07 `/admin/trending-content` | Source record table/grid, metadata edit, niches/tags, metric timestamps, duplicate/correction flags, publish/hide/remove from library. |

Owner(s): [Shared trend curation](../apps/dashboard/src/features/admin/trending-content/FEATURE.md).

## ADM-08

Exact source heading: 10. Admin panel requirements

Source lines: 355.

> | ADM-08 `/admin/templates` | Format/layout configuration, visual description, preview, matching asset references, tags, visibility and versions. |

Owner(s): [Content template operations](../apps/dashboard/src/features/admin/templates/FEATURE.md).

## ADM-09

Exact source heading: 10. Admin panel requirements

Source lines: 356.

> | ADM-09 `/admin/media` | UGC/background/video/image/audio/green-screen categories, provenance/license, upload metadata, review, usage and safe deletion. |

Owner(s): [Shared media administration](../apps/dashboard/src/features/admin/media/FEATURE.md).

## ADM-10

Exact source heading: 10. Admin panel requirements

Source lines: 357.

> | ADM-10 `/admin/media-usage` | Most-used/unused assets, reuse counts, linked content, quality flags. |

Owner(s): [Media reuse and quality](../apps/dashboard/src/features/admin/media-usage/FEATURE.md).

## ADM-11

Exact source heading: 10. Admin panel requirements

Source lines: 358.

> | ADM-11 `/admin/zero-view-media` | Posts/assets with available zero-view measurements, age/source filters, drilldown; unavailable data excluded from zero counts. |

Owner(s): [Zero-view diagnostics](../apps/dashboard/src/features/admin/zero-view-media/FEATURE.md).

## ADM-12

Exact source heading: 10. Admin panel requirements

Source lines: 359.

> | ADM-12 `/admin/jobs` | Ingestion/generation/render/publishing job tabs, state filters, attempts, costs, timings, input/output references, retry/cancel simulation. |

Owner(s): [Async job operations](../apps/dashboard/src/features/admin/jobs/FEATURE.md).

## ADM-13

Exact source heading: 10. Admin panel requirements

Source lines: 360.

> | ADM-13 `/admin/publishing` | Destination queue, failed/uncertain posts, expired connections, per-account errors, reconciliation action, pause controls. |

Owner(s): [Publishing queue and reconciliation](../apps/dashboard/src/features/admin/publishing/FEATURE.md).

## ADM-14

Exact source heading: 10. Admin panel requirements

Source lines: 361.

> | ADM-14 `/admin/providers` | Provider/model configuration previews, enabled/disabled flags, capability/credit quote fields, errors/concurrency/spend. Show secret-configured status; no secret display. |

Owner(s): [Provider and model configuration previews](../apps/dashboard/src/features/admin/providers/FEATURE.md).

## ADM-15

Exact source heading: 10. Admin panel requirements

Source lines: 362.

> | ADM-15 `/admin/base-characters` | Curated character gallery, metadata, permitted references, preview, visibility and related influencers. |

Owner(s): [Curated base characters](../apps/dashboard/src/features/admin/base-characters/FEATURE.md).

## ADM-16

Exact source heading: 10. Admin panel requirements

Source lines: 363.

> | ADM-16 `/admin/knowledge` | Retrieval/RAG entries, draft/published state, edit/version, mock indexing status, brand/company context audit. |

Owner(s): [Knowledge and RAG entries](../apps/dashboard/src/features/admin/knowledge/FEATURE.md).

## ADM-17

Exact source heading: 10. Admin panel requirements

Source lines: 364.

> | ADM-17 `/admin/copilot` | Demo conversation thread list/detail, workspace filters, feedback; real support access must later be restricted/audited. |

Owner(s): [Copilot conversation review](../apps/dashboard/src/features/admin/copilot/FEATURE.md).

## ADM-18

Exact source heading: 10. Admin panel requirements

Source lines: 365.

> | ADM-18 `/admin/warmed-accounts` | Orders, requested geography/niche, provider reference, provisioning/readiness, upload allowance, incidents and cancellation preview. |

Owner(s): [Managed-account order operations](../apps/dashboard/src/features/admin/warmed-accounts/FEATURE.md).

## ADM-19

Exact source heading: 10. Admin panel requirements

Source lines: 366.

> | ADM-19 `/admin/feedback` | Ticket inbox, severity/category/status, detail, assignment and response draft; no external sends in mock mode. |

Owner(s): [Feedback triage](../apps/dashboard/src/features/admin/feedback/FEATURE.md).

## ADM-20

Exact source heading: 10. Admin panel requirements

Source lines: 367.

> | ADM-20 `/admin/referrals` | Affiliate/referral records, conversions, pending/approved/reversed rewards and payout status. |

Owner(s): [Referral and payout operations](../apps/dashboard/src/features/admin/referrals/FEATURE.md).

## ADM-21

Exact source heading: 10. Admin panel requirements

Source lines: 368.

> | ADM-21 `/admin/content-ops` | Roadmap, changelog, status incidents, guides and notices editor with preview/publish simulation. |

Owner(s): [Public and help content operations](../apps/dashboard/src/features/admin/content-ops/FEATURE.md).

## ADM-22

Exact source heading: 10. Admin panel requirements

Source lines: 369.

> | ADM-22 `/admin/release-ops` | Release activity and playbook/doctrine proposals with owner/status/history; reference parity backlog, not required operational complexity for Core-1. |

Owner(s): [Release playbooks and proposals](../apps/dashboard/src/features/admin/release-ops/FEATURE.md).

## ADM-23

Exact source heading: 10. Admin panel requirements

Source lines: 370.

> | ADM-23 `/admin/audit` | Actor/action/target/time/reason/result records, filters and detail; immutable in production. |

Owner(s): [Operator audit history](../apps/dashboard/src/features/admin/audit/FEATURE.md).

## ADM-24

Exact source heading: 10. Admin panel requirements

Source lines: 371.

> | ADM-24 `/admin/settings` | Plan/availability previews, quotas, application notices, operator roles, integration configuration status and maintenance controls. |

Owner(s): [Platform configuration and maintenance](../apps/dashboard/src/features/admin/settings/FEATURE.md).

## DOC-10-002

Exact source heading: 10. Admin panel requirements

Source lines: 373.

> All list pages need realistic populated/empty/error/filter states and working row-to-detail navigation. Mock modifications should update corresponding customer fixtures where meaningful, such as hiding inspiration or changing a plan preview.

Owner(s): [Admin navigation and operational shell](../apps/dashboard/src/features/admin/navigation/FEATURE.md).

## DOC-10-003

Exact source heading: 10. Admin panel requirements

Source lines: 375.

> Privileged production actions must never rely on route visibility. Do not implement a universal customer impersonation shortcut. If later justified, support access needs explicit authorization, constrained permissions and an audit trail.

Owner(s): [Admin navigation and operational shell](../apps/dashboard/src/features/admin/navigation/FEATURE.md).

## DOC-11-001

Exact source heading: 11. Roles and data ownership

Source lines: 381.

> | Visitor | Public website and explicit public demo only |

Owner(s): [Identity, roles and workspace ownership](../apps/dashboard/src/shared/identity-access/FEATURE.md).

## DOC-11-002

Exact source heading: 11. Roles and data ownership

Source lines: 382.

> | Workspace owner | Brand/workspace management, billing, members, connections, content and posting |

Owner(s): [Identity, roles and workspace ownership](../apps/dashboard/src/shared/identity-access/FEATURE.md).

## DOC-11-003

Exact source heading: 11. Roles and data ownership

Source lines: 383.

> | Workspace admin | Operational workspace settings/content; billing ownership changes reserved for owner |

Owner(s): [Identity, roles and workspace ownership](../apps/dashboard/src/shared/identity-access/FEATURE.md).

## DOC-11-004

Exact source heading: 11. Roles and data ownership

Source lines: 384.

> | Editor | Draft/edit content, save inspiration, schedule where owner grants publishing permission |

Owner(s): [Identity, roles and workspace ownership](../apps/dashboard/src/shared/identity-access/FEATURE.md).

## DOC-11-005

Exact source heading: 11. Roles and data ownership

Source lines: 385.

> | Viewer | Read permitted workspace data; no edits, billing, connections, or publishing |

Owner(s): [Identity, roles and workspace ownership](../apps/dashboard/src/shared/identity-access/FEATURE.md).

## DOC-11-006

Exact source heading: 11. Roles and data ownership

Source lines: 386.

> | Platform admin | Authorized cross-workspace operations with audit records |

Owner(s): [Identity, roles and workspace ownership](../apps/dashboard/src/shared/identity-access/FEATURE.md).

## DOC-11-007

Exact source heading: 11. Roles and data ownership

Source lines: 388.

> Implement UI permission states now and server checks in Core-1. Every private query/mutation/action must independently enforce role and workspace membership. Global trend sources can be shared; customer content, connections, billing, notes and media stay private.

Owner(s): [Identity, roles and workspace ownership](../apps/dashboard/src/shared/identity-access/FEATURE.md).

## DOC-11-008

Exact source heading: 11. Roles and data ownership

Source lines: 390.

> A billing account may own multiple workspaces. A subscription is not duplicated per workspace merely because a plan allows several brands. Keep plan membership, feature release state, and user permission checks separate.

Owner(s): [Identity, roles and workspace ownership](../apps/dashboard/src/shared/identity-access/FEATURE.md).

## DOC-12-001

Exact source heading: 12. Minimum data contracts

Source lines: 394.

> Define only the typed records required to drive current screens. Use stable IDs, ISO timestamps or consistently documented epoch values, integer money in minor units, and explicit enums. The table is a conceptual model, not an instruction to create a separate database table for every label immediately.

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-002

Exact source heading: 12. Minimum data contracts

Source lines: 398.

> | User / membership | ID, display name, avatar, auth subject later, workspace/billing account, role |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-003

Exact source heading: 12. Minimum data contracts

Source lines: 399.

> | Workspace / brand | ID, owner/billing account, name, niche, timezone, language, manual brand facts/assets |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-004

Exact source heading: 12. Minimum data contracts

Source lines: 400.

> | Trend | ID, platform/post ID, source URL, caption, creator, niches, format, timestamps, preview, provenance, visibility |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-005

Exact source heading: 12. Minimum data contracts

Source lines: 401.

> | TrendMetricSnapshot | Trend ID, observed time, nullable counters, source/run |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-006

Exact source heading: 12. Minimum data contracts

Source lines: 402.

> | Collection / bookmark | Workspace/user, title, trend IDs, private note |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-007

Exact source heading: 12. Minimum data contracts

Source lines: 403.

> | Asset | Workspace, kind, object/preview reference, MIME, bytes, dimensions/duration, license/provenance, lifecycle |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-008

Exact source heading: 12. Minimum data contracts

Source lines: 404.

> | Content | Workspace, format, caption, assets, scene/slide manifest, revision, status, inspiration reference |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-009

Exact source heading: 12. Minimum data contracts

Source lines: 405.

> | Connection | Workspace, platform/account ID, display data, status, scopes, expiry; encrypted credentials server-side only |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-010

Exact source heading: 12. Minimum data contracts

Source lines: 406.

> | ScheduledPost | Workspace, destination, approved revision, UTC time/timezone, platform fields, state, external IDs, attempts |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-011

Exact source heading: 12. Minimum data contracts

Source lines: 407.

> | Campaign | Workspace, date range, accounts, slots, existing-content selection or generation settings, budget, approval, state |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-012

Exact source heading: 12. Minimum data contracts

Source lines: 408.

> | Job | Kind, workspace where applicable, status, idempotency key, provider request ID, attempts, quote/cost, error |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-013

Exact source heading: 12. Minimum data contracts

Source lines: 409.

> | Subscription / plan | Billing account, variant IDs later, status/dates, interval, release-aware entitlement limits |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-014

Exact source heading: 12. Minimum data contracts

Source lines: 410.

> | Usage / credits | Billing account, unit, grant/reservation/settlement/adjustment, source/reason, period, job |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-015

Exact source heading: 12. Minimum data contracts

Source lines: 411.

> | Influencer | Workspace, references, appearance metadata, status, related content/accounts |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-016

Exact source heading: 12. Minimum data contracts

Source lines: 412.

> | ManagedAccountOrder | Workspace, provider, platform/country/niche, quantity, price breakdown, state, allowance |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-017

Exact source heading: 12. Minimum data contracts

Source lines: 413.

> | Feedback / notification | Workspace/user, type, text, related resource, state/timestamps |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-018

Exact source heading: 12. Minimum data contracts

Source lines: 414.

> | IngestionSource / run | Provider, allowed inputs, schedule, budget/limits, run ID/state/counts/cost/errors |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-019

Exact source heading: 12. Minimum data contracts

Source lines: 415.

> | API key / audit | Key hash and scope later; actor/action/target/reason/result/time |

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-12-020

Exact source heading: 12. Minimum data contracts

Source lines: 417.

> Use separate lifecycle fields where content creation, generation, approval, scheduling, and external publication would otherwise conflict. Mock records must demonstrate these distinctions.

Owner(s): [Conceptual data contracts](../apps/dashboard/src/shared/data-contracts/FEATURE.md).

## DOC-13-001

Exact source heading: 13. Backend implementation requirements for later phases

Source lines: 421.

> These requirements guide the transition after UI is complete. They are not permission to integrate providers during UI-A/B/C.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## CORE-01

Exact source heading: CORE-01: Shared ingestion

Source lines: 425.

> Apify runs are triggered by admin-configured schedules/limits. Persist run IDs; process completion through authenticated/validated callbacks or server-side verification; normalize and deduplicate records transactionally. Browsing does not trigger scraping. Collection budgets account for refreshes, duplicates, filters and optional events. Store source provenance and removal state; avoid copying complete external media without the required rights.

Owner(s): [Shared ingestion operations](../apps/dashboard/src/features/admin/ingestion/FEATURE.md).

## CORE-02

Exact source heading: CORE-02: Reliable publishing

Source lines: 429.

> Use official APIs with OAuth state binding, required permissions, token encryption/refresh/revocation, media validation, server-side membership/plan checks, transactional job claims, bounded retries, and status reconciliation. Late/duplicate callbacks cannot move a terminal published record backward. Platform-specific fields must follow current docs at implementation time. No success state without external confirmation sufficient for that platform.

Owner(s): [Publication review and destination status](../apps/dashboard/src/features/customer/publishing/FEATURE.md), [Publishing queue and reconciliation](../apps/dashboard/src/features/admin/publishing/FEATURE.md).

## CORE-03

Exact source heading: CORE-03: Billing

Source lines: 433.

> Lemon Squeezy checkout is created server-side with authorized billing-account linkage. Verify raw-body webhook signatures, record receipts, deduplicate and handle out-of-order events. Do not unlock entitlements from a return URL. Support paid-through cancellation, failed payment, expiry, renewals, refunds, and explicit annual allowance behavior. Production plans require owner-supplied final pricing before activation; UI can use illustrative fixtures.

Owner(s): [Subscription, invoices and usage](../apps/dashboard/src/features/customer/billing/FEATURE.md).

## CORE-04

Exact source heading: CORE-04: Uploads and retention

Source lines: 437.

> Authorize each upload, bound size/type, allocate a workspace key, issue limited upload access, verify object metadata and finalize. Customer-private media is not globally public. Publishing delivery URLs must remain usable for platform processing, with appropriate access and expiration. Define deletion/retention policies and resolve references before deleting used assets.

Owner(s): [Owned asset library](../apps/dashboard/src/features/customer/library/FEATURE.md), [Shared media administration](../apps/dashboard/src/features/admin/media/FEATURE.md).

## CORE-05

Exact source heading: CORE-05: AI expansion

Source lines: 441.

> DeepSeek may classify supplied metadata or draft copy; it does not retrieve real social metrics or publish by itself. Later image/video providers use explicit settings, quotes, async jobs and output validation. Reserve/settle/release credits exactly once; track provider cost even on a customer refund. Stop at configured limits and expose cancellation/recovery states.

Owner(s): [AI Studio](../apps/dashboard/src/features/customer/ai-studio/FEATURE.md), [Provider and model configuration previews](../apps/dashboard/src/features/admin/providers/FEATURE.md), [AI quotes, asynchronous jobs and credits](../apps/dashboard/src/shared/ai-jobs/FEATURE.md).

## CORE-06

Exact source heading: CORE-06: API/MCP expansion

Source lines: 445.

> REST and MCP call the same authorized operations as the UI. Use hashed/revocable scoped API keys, pagination, rate limits and idempotency. Long operations return job IDs. Neither interface bypasses publication consent, account eligibility, credits, or workspace restrictions.

Owner(s): [REST and MCP developer access](../apps/dashboard/src/features/customer/developers/FEATURE.md).

## DOC-14-001

Exact source heading: 14. Cost and scope constraints

Source lines: 449.

> UI-A/B/C must incur no required paid-service usage. Fonts/icons/fixtures and builds must work locally. No paid AI assets or scraping needed to create the prototype.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-14-002

Exact source heading: 14. Cost and scope constraints

Source lines: 451.

> For Core-1, target the previously discussed small-pilot envelope of approximately $25–$50/month, not a guaranteed maximum. Use free tiers where appropriate, bounded ingestion, customer media limits and spend alerts. Recheck current provider pricing before enabling billing. Do not hardcode vendor prices from this document into production.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-14-003

Exact source heading: 14. Cost and scope constraints

Source lines: 453.

> Defer Meilisearch, Ayrshare, generation providers, paid affiliate services, global real-time scraping, and managed-account operations until justified. Their UI remains covered as specified. Preserve one shared inspiration dataset; private customer work remains separately scoped.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-14-004

Exact source heading: 14. Cost and scope constraints

Source lines: 455.

> No AI foundation-model training, Kubernetes, event-bus platform, custom auth, custom payment processor, or browser-based password automation is required.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-15-1-001

Exact source heading: 15.1 Required UI acceptance

Source lines: 461.

> - Every listed route resolves on direct navigation/refresh and has a useful back/404 path.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-15-1-002

Exact source heading: 15.1 Required UI acceptance

Source lines: 462.

> - Header/sidebar active state is correct and singular; collapsed and mobile navigation work.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-15-1-003

Exact source heading: 15.1 Required UI acceptance

Source lines: 463.

> - No dead primary buttons or generic placeholder-only major modules.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-15-1-004

Exact source heading: 15.1 Required UI acceptance

Source lines: 464.

> - All fixtures and mutations are consistent across related screens.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-15-1-005

Exact source heading: 15.1 Required UI acceptance

Source lines: 465.

> - Demo actions cannot contact live providers or send real messages.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-15-1-006

Exact source heading: 15.1 Required UI acceptance

Source lines: 466.

> - Search/filter/sort/reset, create/edit/delete, dialogs, upload previews, plan toggle, calendar reschedule, and workspace switch work.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-15-1-007

Exact source heading: 15.1 Required UI acceptance

Source lines: 467.

> - Loading, empty, error, unavailable, permission, and limit states are reviewable through demo controls.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-15-1-008

Exact source heading: 15.1 Required UI acceptance

Source lines: 468.

> - Keyboard and mobile flows work; media grids load responsibly; no unhandled console errors.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-15-1-009

Exact source heading: 15.1 Required UI acceptance

Source lines: 469.

> - Marketing copy and prices do not misrepresent planned features, sample metrics, trial status, or live integrations.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-15-2-001

Exact source heading: 15.2 Verification strategy

Source lines: 473.

> Use TypeScript checking, linting if configured, and production builds for both frontends. Maintain a short route/requirement checklist and take screenshots at key widths for Landing, Inspiration, Calendar, Warmed Accounts, and Admin Ingestion.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-15-2-002

Exact source heading: 15.2 Verification strategy

Source lines: 475.

> Use a small number of meaningful interaction checks, preferably with an existing browser test tool: bookmark/filter persistence; draft-to-calendar state; admin hide-to-library visibility; direct route refresh; and mobile navigation/dialog keyboard behavior. Do not add exhaustive tests for decorative styling or tests that merely restate the implementation.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-15-2-003

Exact source heading: 15.2 Verification strategy

Source lines: 477.

> Before Core-1 production, add focused tests for cross-workspace access, forged OAuth state, duplicate/out-of-order billing events, concurrent quota reservations, invalid uploads, ambiguous posting timeouts, token revocation, timezone transitions, and budget enforcement. Trial/demo guards must not be used as production access control.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-001

Exact source heading: 16. Feature coverage checklist

Source lines: 481.

> Use this matrix during review. A check means the UI requirements and applicable interaction states are implemented, not that future integrations are live.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-002

Exact source heading: 16. Feature coverage checklist

Source lines: 485.

> | Landing/acquisition | WEB-01 through WEB-16; homepage, pricing, 19 tools, use cases, editorial/docs/company routes |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-003

Exact source heading: 16. Feature coverage checklist

Source lines: 486.

> | Signup and brand setup | APP-01/02/17 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-004

Exact source heading: 16. Feature coverage checklist

Source lines: 487.

> | Workspace/trial/upgrade shell | APP-00/15/20/22/23 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-005

Exact source heading: 16. Feature coverage checklist

Source lines: 488.

> | Blitz and angles | APP-04/17 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-006

Exact source heading: 16. Feature coverage checklist

Source lines: 489.

> | Inspiration search/remix references | APP-05; DISC-01 through DISC-04 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-007

Exact source heading: 16. Feature coverage checklist

Source lines: 490.

> | Campaign automation | APP-06; POST-01 through POST-06 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-008

Exact source heading: 16. Feature coverage checklist

Source lines: 491.

> | AI Studio generation/editing/animation | APP-07; CORE-05 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-009

Exact source heading: 16. Feature coverage checklist

Source lines: 492.

> | Persistent influencers and base characters | APP-08; ADM-15 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-010

Exact source heading: 16. Feature coverage checklist

Source lines: 493.

> | Four base content formats and UGC/avatar presets | APP-09/10; EDIT-01 through EDIT-05 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-011

Exact source heading: 16. Feature coverage checklist

Source lines: 494.

> | Uploaded/shared media, audio and UGC library | APP-11; ADM-09/10 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-012

Exact source heading: 16. Feature coverage checklist

Source lines: 495.

> | Calendar and direct publishing | APP-12/21; POST-01 through POST-06 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-013

Exact source heading: 16. Feature coverage checklist

Source lines: 496.

> | Social analytics and traffic comparison | APP-13; ADM-01/11 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-014

Exact source heading: 16. Feature coverage checklist

Source lines: 497.

> | Warmed accounts | APP-14; OFFER-01; ADM-18 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-015

Exact source heading: 16. Feature coverage checklist

Source lines: 498.

> | Plans/allowances/credits/billing | WEB-03/16; APP-15/22; ADM-04/05 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-016

Exact source heading: 16. Feature coverage checklist

Source lines: 499.

> | Referral/affiliate | WEB-11; APP-16; ADM-20 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-017

Exact source heading: 16. Feature coverage checklist

Source lines: 500.

> | Guide/feedback/community | APP-18/19; APP-00 community; ADM-19/21 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-018

Exact source heading: 16. Feature coverage checklist

Source lines: 501.

> | REST API/MCP/developer access | WEB-10; APP-24; CORE-06 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-019

Exact source heading: 16. Feature coverage checklist

Source lines: 502.

> | Notifications and account health | APP-25; ADM-12/13 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-020

Exact source heading: 16. Feature coverage checklist

Source lines: 503.

> | Users/companies/operations | ADM-02/03/06/07/08/12/13/14/24 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-021

Exact source heading: 16. Feature coverage checklist

Source lines: 504.

> | Copilot/RAG/knowledge | ADM-16/17 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-022

Exact source heading: 16. Feature coverage checklist

Source lines: 505.

> | Media quality/zero-view diagnostics | ADM-10/11 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-023

Exact source heading: 16. Feature coverage checklist

Source lines: 506.

> | Roadmap/status/changelog/release playbooks | WEB-13; ADM-21/22 |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-024

Exact source heading: 16. Feature coverage checklist

Source lines: 507.

> | Experimental engagement references | APP-26 as exploratory preview; not marketed as confirmed parity |

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-16-025

Exact source heading: 16. Feature coverage checklist

Source lines: 509.

> LinkedIn/Reddit callback references and newer experimental surfaces were found in the original investigation but not verified as released offerings. Keep these in a documented backlog; do not advertise them as working integrations. Unknown private features cannot be specified as recovered facts.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-17-001

Exact source heading: UI-A1: Foundation and design system

Source lines: 515.

> Inspect repository; establish route/config conventions; implement tokens, shared primitives, demo fixtures and responsive shell. Gate: app and marketing builds run, no required external keys, sidebar/mobile interactions work.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-17-002

Exact source heading: UI-A2: Landing website

Source lines: 519.

> Implement WEB-01 first, then public templates/directory, calculators, pricing, auth/onboarding entry screens. Gate: complete responsive landing page, meaningful tool/detail routes, no invented proof or broken CTAs.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-17-003

Exact source heading: UI-B1: First-product dashboard

Source lines: 523.

> Implement Home, Inspiration/Collections, Content/basic composer, Library, Connections, Calendar, Brand, Upgrade/Billing, Settings, Guide/Feedback. Gate: a coherent local browse → save → upload/draft → approve/schedule → inspect calendar flow with all relevant states.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-17-004

Exact source heading: UI-B2: Remaining customer coverage

Source lines: 527.

> Implement Blitz, full content editor previews, Automations, AI Studio, Influencers, Analytics, Warmed Accounts, Referrals, Developers, Notifications, exploratory Engagement. Gate: every module has purpose-built forms/detail views and meaningful simulation; future actions are labeled.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-17-005

Exact source heading: UI-C: Admin panel

Source lines: 531.

> Implement overview and Core-1 operations first, then all remaining admin families. Gate: list/detail/edit flows work; fixture changes propagate; privileged operations require mock confirmations/reasons and produce demo audit entries.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-17-006

Exact source heading: UI-QA: Reviewable frontend handoff

Source lines: 535.

> Complete route/coverage matrix, responsive checks, accessibility fixes, fixtures, demo reset, README and environment example documentation. Report what is demo and what remains unimplemented. Gate: user can review the complete website, customer UI and admin UI without credentials.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-17-007

Exact source heading: Core-1 and beyond

Source lines: 539.

> After the UI milestone, implement real auth/data, ingestion, media, one approved posting route, billing and operational checks in that order. Disable live production demo shortcuts. Final vendor credentials, prices, platform approvals and service fulfillment details are resolved when those integrations are being activated; they must not block frontend progress.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-18-001

Exact source heading: 18. Expected repository deliverables from Codex

Source lines: 543.

> - Complete marketing/customer/admin UI source with the route coverage above.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-18-002

Exact source heading: 18. Expected repository deliverables from Codex

Source lines: 544.

> - Shared design tokens and reusable primitives; no duplicate inconsistent plan/availability definitions.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-18-003

Exact source heading: 18. Expected repository deliverables from Codex

Source lines: 545.

> - Typed fixture data, connected local interactions and a reset mechanism.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-18-004

Exact source heading: 18. Expected repository deliverables from Codex

Source lines: 546.

> - README with verified install/dev/build/check commands and exact local entry URLs.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-18-005

Exact source heading: 18. Expected repository deliverables from Codex

Source lines: 547.

> - `.env.example` containing names/descriptions only for actually required configuration; no secrets or invented credentials.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-18-006

Exact source heading: 18. Expected repository deliverables from Codex

Source lines: 548.

> - A short `IMPLEMENTATION_STATUS.md` tracking requirement IDs, demo completion, live integration status and genuine blockers.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-18-007

Exact source heading: 18. Expected repository deliverables from Codex

Source lines: 549.

> - Focused checks and representative responsive screenshots from UI QA.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-18-008

Exact source heading: 18. Expected repository deliverables from Codex

Source lines: 550.

> - Clear final handoff stating which milestones passed and which core features remain simulated.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-18-009

Exact source heading: 18. Expected repository deliverables from Codex

Source lines: 552.

> Do not claim that core integrations are finished because their mock UI works. Do not leave the whole product as screenshots or a single static HTML mockup.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-19-001

Exact source heading: 19. First prompt to use with Codex

Source lines: 556.

> > Read requirements.md completely, inspect this repository, and implement UI-A1 and UI-A2 for NicheGen. Build a polished responsive landing website and the shared design system, using the stated budget-conscious stack and original NicheGen branding. Use local fixture data and no live external services. Establish the customer/admin route shells without pretending those modules are complete. Follow the screenshot-derived visual direction, implement real local interactions for the public pages, and verify builds plus mobile/desktop behavior. Update IMPLEMENTATION_STATUS.md by requirement ID. Do not begin backend integrations yet. After this batch, report completed routes/checks and proceed to the customer-dashboard UI when instructed.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-19-002

Exact source heading: 19. First prompt to use with Codex

Source lines: 558.

> Then request UI-B1, UI-B2 and UI-C in order. The full UI milestone is only complete after the coverage matrix and UI-QA gates pass.

Owner(s): [Application composition and delivery boundaries](../apps/dashboard/src/shared/application-composition/FEATURE.md).

## DOC-20-001

Exact source heading: 20. Reference material

Source lines: 562.

> References inform feature coverage and implementation constraints; they are not runtime dependencies. This file is self-contained and does not require another report to be present in VS Code.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-20-002

Exact source heading: 20. Reference material

Source lines: 564.

> - User-supplied screenshots dated 6 September 2026: warmed-account page and complete customer navigation. Geometry and interaction interpretation are documented in Section 5.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-20-003

Exact source heading: 20. Reference material

Source lines: 565.

> - [Fastlane homepage](https://www.usefastlane.ai/) and [tool directory](https://www.usefastlane.ai/tools): public feature/acquisition inventory, checked 6 September 2026.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-20-004

Exact source heading: 20. Reference material

Source lines: 566.

> - [Fastlane developer documentation](https://developers.usefastlane.ai/): content, scheduling, campaign and developer concepts from the earlier investigation.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-20-005

Exact source heading: 20. Reference material

Source lines: 567.

> - [Fastlane application](https://app.usefastlane.ai/): public delivered frontend examined in the earlier technical teardown; private backend unavailable.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-20-006

Exact source heading: 20. Reference material

Source lines: 568.

> - [Cloudflare React deployment](https://developers.cloudflare.com/pages/framework-guides/deploy-a-react-site/) and [static Next.js deployment](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/).

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-20-007

Exact source heading: 20. Reference material

Source lines: 569.

> - [Convex with Clerk](https://docs.convex.dev/auth/clerk) and [scheduler guarantees](https://docs.convex.dev/api/interfaces/server.Scheduler).

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-20-008

Exact source heading: 20. Reference material

Source lines: 570.

> - [Apify webhooks](https://docs.apify.com/integrations/webhooks), [TikTok scraper](https://apify.com/clockworks/tiktok-scraper), [Instagram scraper](https://apify.com/apify/instagram-scraper).

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-20-009

Exact source heading: 20. Reference material

Source lines: 571.

> - [Instagram publishing](https://developers.facebook.com/documentation/instagram-platform/content-publishing), [TikTok sharing requirements](https://developers.tiktok.com/docs/en/content-sharing-guidelines), [YouTube uploads](https://developers.google.com/youtube/v3/docs/videos/insert).

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-20-010

Exact source heading: 20. Reference material

Source lines: 572.

> - [Lemon Squeezy signatures](https://docs.lemonsqueezy.com/help/webhooks/signing-requests) and [event types](https://docs.lemonsqueezy.com/help/webhooks/event-types).

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## DOC-20-011

Exact source heading: 20. Reference material

Source lines: 573.

> - [DeepSeek API](https://api-docs.deepseek.com/): optional future text functionality.

Owner(s): [Shared design tokens and primitives](../packages/ui/FEATURE.md).

## TOOL-01

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 238.

> engagement-rate-calculator — Engagement rate calculator; shared WEB-15 family behavior applies.

Owner(s): [Engagement rate calculator](../apps/marketing/src/features/tool-engagement-rate-calculator/FEATURE.md).

## TOOL-02

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 238.

> tiktok-engagement-calculator — TikTok engagement calculator; shared WEB-15 family behavior applies.

Owner(s): [TikTok engagement calculator](../apps/marketing/src/features/tool-tiktok-engagement-calculator/FEATURE.md).

## TOOL-03

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 238.

> instagram-engagement-calculator — Instagram engagement calculator; shared WEB-15 family behavior applies.

Owner(s): [Instagram engagement calculator](../apps/marketing/src/features/tool-instagram-engagement-calculator/FEATURE.md).

## TOOL-04

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 238.

> tiktok-earnings-calculator — TikTok earnings estimate; shared WEB-15 family behavior applies.

Owner(s): [TikTok earnings estimate](../apps/marketing/src/features/tool-tiktok-earnings-calculator/FEATURE.md).

## TOOL-05

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 239.

> ai-influencer-generator — AI influencer generator preview; shared WEB-15 family behavior applies.

Owner(s): [AI influencer generator preview](../apps/marketing/src/features/tool-ai-influencer-generator/FEATURE.md).

## TOOL-06

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 239.

> ai-ugc-video-generator — AI UGC video preview; shared WEB-15 family behavior applies.

Owner(s): [AI UGC video preview](../apps/marketing/src/features/tool-ai-ugc-video-generator/FEATURE.md).

## TOOL-07

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 239.

> ugc-ads — UGC advertising preview; shared WEB-15 family behavior applies.

Owner(s): [UGC advertising preview](../apps/marketing/src/features/tool-ugc-ads/FEATURE.md).

## TOOL-08

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 239.

> tiktok-video-generator — TikTok video preview; shared WEB-15 family behavior applies.

Owner(s): [TikTok video preview](../apps/marketing/src/features/tool-tiktok-video-generator/FEATURE.md).

## TOOL-09

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 239.

> slideshow-maker — Slideshow maker preview; shared WEB-15 family behavior applies.

Owner(s): [Slideshow maker preview](../apps/marketing/src/features/tool-slideshow-maker/FEATURE.md).

## TOOL-10

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 239.

> meme-generator — Meme and wall-of-text preview; shared WEB-15 family behavior applies.

Owner(s): [Meme and wall-of-text preview](../apps/marketing/src/features/tool-meme-generator/FEATURE.md).

## TOOL-11

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 239.

> hook-generator — Hook generator preview; shared WEB-15 family behavior applies.

Owner(s): [Hook generator preview](../apps/marketing/src/features/tool-hook-generator/FEATURE.md).

## TOOL-12

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 239.

> faceless-video-generator — Faceless video preview; shared WEB-15 family behavior applies.

Owner(s): [Faceless video preview](../apps/marketing/src/features/tool-faceless-video-generator/FEATURE.md).

## TOOL-13

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 239.

> avatar-video-generator — Avatar video preview; shared WEB-15 family behavior applies.

Owner(s): [Avatar video preview](../apps/marketing/src/features/tool-avatar-video-generator/FEATURE.md).

## TOOL-14

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 239.

> instagram-reels-maker — Instagram Reels preview; shared WEB-15 family behavior applies.

Owner(s): [Instagram Reels preview](../apps/marketing/src/features/tool-instagram-reels-maker/FEATURE.md).

## TOOL-15

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 240.

> tiktok-scheduler — TikTok scheduling guide; shared WEB-15 family behavior applies.

Owner(s): [TikTok scheduling guide](../apps/marketing/src/features/tool-tiktok-scheduler/FEATURE.md).

## TOOL-16

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 240.

> social-media-scheduler — Social scheduling guide; shared WEB-15 family behavior applies.

Owner(s): [Social scheduling guide](../apps/marketing/src/features/tool-social-media-scheduler/FEATURE.md).

## TOOL-17

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 241.

> warmed-accounts — Managed accounts preview; shared WEB-15 family behavior applies.

Owner(s): [Managed accounts preview](../apps/marketing/src/features/tool-warmed-accounts/FEATURE.md).

## TOOL-18

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 241.

> aged-accounts-guide — Aged accounts guide; shared WEB-15 family behavior applies.

Owner(s): [Aged accounts guide](../apps/marketing/src/features/tool-aged-accounts-guide/FEATURE.md).

## TOOL-19

Exact source heading: 7.3 Tool directory coverage — WEB-15

Source lines: 241.

> followers-guide — Followers education guide; shared WEB-15 family behavior applies.

Owner(s): [Followers education guide](../apps/marketing/src/features/tool-followers-guide/FEATURE.md).

## UC-01

Exact source heading: 7.2 Public route inventory

Source lines: 219.

> Mobile apps variant of WEB-05; proposed slug /use-cases/mobile-apps.

Owner(s): [Mobile apps use case](../apps/marketing/src/features/use-case-mobile-apps/FEATURE.md).

## UC-02

Exact source heading: 7.2 Public route inventory

Source lines: 219.

> SaaS variant of WEB-05; proposed slug /use-cases/saas.

Owner(s): [SaaS use case](../apps/marketing/src/features/use-case-saas/FEATURE.md).

## UC-03

Exact source heading: 7.2 Public route inventory

Source lines: 219.

> E-commerce variant of WEB-05; proposed slug /use-cases/e-commerce.

Owner(s): [E-commerce use case](../apps/marketing/src/features/use-case-e-commerce/FEATURE.md).

## UC-04

Exact source heading: 7.2 Public route inventory

Source lines: 219.

> Dropshipping variant of WEB-05; proposed slug /use-cases/dropshipping.

Owner(s): [Dropshipping use case](../apps/marketing/src/features/use-case-dropshipping/FEATURE.md).

## UC-05

Exact source heading: 7.2 Public route inventory

Source lines: 219.

> Agencies variant of WEB-05; proposed slug /use-cases/agencies.

Owner(s): [Agencies use case](../apps/marketing/src/features/use-case-agencies/FEATURE.md).

## UC-06

Exact source heading: 7.2 Public route inventory

Source lines: 219.

> TikTok Shop variant of WEB-05; proposed slug /use-cases/tiktok-shop.

Owner(s): [TikTok Shop use case](../apps/marketing/src/features/use-case-tiktok-shop/FEATURE.md).

## UC-07

Exact source heading: 7.2 Public route inventory

Source lines: 219.

> UGC advertising variant of WEB-05; proposed slug /use-cases/ugc-advertising.

Owner(s): [UGC advertising use case](../apps/marketing/src/features/use-case-ugc-advertising/FEATURE.md).

## EDVAR-01

Exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05

Source lines: 298.

> Slideshow variant of EDIT-01; shared editor requirements also apply.

Owner(s): [Slideshow editor](../apps/dashboard/src/features/customer/editor-slideshow/FEATURE.md).

## EDVAR-02

Exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05

Source lines: 299.

> Wall of text / meme variant of EDIT-02; shared editor requirements also apply.

Owner(s): [Wall of text / meme editor](../apps/dashboard/src/features/customer/editor-wall-text/FEATURE.md).

## EDVAR-03

Exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05

Source lines: 300.

> Video hook + demo variant of EDIT-03; shared editor requirements also apply.

Owner(s): [Video hook + demo editor](../apps/dashboard/src/features/customer/editor-hook-demo/FEATURE.md).

## EDVAR-04

Exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05

Source lines: 301.

> Green-screen variant of EDIT-04; shared editor requirements also apply.

Owner(s): [Green-screen editor](../apps/dashboard/src/features/customer/editor-green-screen/FEATURE.md).

## EDVAR-05

Exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05

Source lines: 302.

> UGC preset variant of EDIT-05; shared editor requirements also apply.

Owner(s): [UGC preset editor](../apps/dashboard/src/features/customer/editor-ugc/FEATURE.md).

## EDVAR-06

Exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05

Source lines: 302.

> Avatar preset variant of EDIT-05; shared editor requirements also apply.

Owner(s): [Avatar preset editor](../apps/dashboard/src/features/customer/editor-avatar/FEATURE.md).

## EDVAR-07

Exact source heading: 8.3 Content editors — EDIT-01 through EDIT-05

Source lines: 302.

> Faceless preset variant of EDIT-05; shared editor requirements also apply.

Owner(s): [Faceless preset editor](../apps/dashboard/src/features/customer/editor-faceless/FEATURE.md).
