# Frontend review decisions

The latest build request supersedes the original scaffold-only instruction. Requirements remain unchanged; this document records implementation choices for the local frontend.

- npm workspaces with a lockfile; Next.js static export for public pages and React + Vite for customer/admin. React Router owns dashboard deep links. No runtime application backend exists.
- Original cream, sage, ink and orange visual system, bundled Geist, Lucide icons and Radix dialogs. The visual references were [Fastlane SaaS](https://www.usefastlane.ai/for/saas) and [Viraloop](https://viraloop.io/). Copy, SVG illustrations, product previews and fictional records are original; no competitor endorsements or customer proof were imported.
- One persisted dashboard state, version 1, key `nichegen-demo-v1`. The demo clock is September 6, 2026, 12:00 UTC so fixture ordering, calendar examples and date validation are reproducible.
- USD amounts use integer cents. Free / Starter / Growth / Pro amounts, limits, credit prices, invoices, referral rewards and managed-account quotes are illustrative. Annual amounts are explicit; annual credit policy remains a product decision before billing integration.
- Customer and admin access is public demo navigation. Role and maintenance controls illustrate interface permissions, not production authorization. There is no impersonation or live authentication session.
- Marketing on port 3000 and dashboard on 5173 use explicit localhost links. Use `localhost` consistently: browser storage is origin-specific. The hidden `/demo-bridge` iframe sends only published public changelog, roadmap and status fields to the exact marketing origin. No private workspace, user, billing, notes, assets or audit data is projected. Standalone marketing has the bundled public baseline.
- Uploaded files use object URLs, never persisted bytes. Metadata survives refresh; session-only previews expire. Feedback saves an attachment note only. Bundled video illustrations are posters, not downloadable video files. Reset and deletion release applicable object URLs.
- Auth, contact, referrals, managed accounts, developer access, AI generation, rendering and publishing are explicit previews. No secret fields, provider keys, payment forms, usable API keys, email senders or external workers exist.
- Dates use UTC storage with IANA timezone context. Ambiguous and skipped daylight-saving times are rejected for explicit correction. Campaign recurrence follows local calendar dates and is bounded for review.
- Readable table scrolling and keyboard controls replace mandatory drag gestures. Demo controls provide loading, empty, error, locked, connection-required and unavailable states without destroying records.

Open production decisions are retained in [decisions-and-questions.md](decisions-and-questions.md) and [integrations.md](integrations.md). No production capability has been activated.
