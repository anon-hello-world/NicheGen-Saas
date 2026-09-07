"use client";
import { useState, type ReactNode } from "react";
import { Logo, Dialog, Menu, ArrowRight, IconButton } from "@nichegen/ui";
import { dashboardUrl, useCases } from "@nichegen/product-config";
export function MarketingShell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  const links = [
    ["Product", "/features"],
    ["Tools", "/tools"],
    ["Pricing", "/pricing"],
    ["Resources", "/resources"],
  ];
  return (
    <div className="marketing">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="marketing-header">
        <a href="/" aria-label="NicheGen home">
          <Logo />
        </a>
        <nav className="marketing-nav" aria-label="Main navigation">
          {links.map(([name, path]) => (
            <a key={path} href={path}>
              {name}
            </a>
          ))}
        </nav>
        <div className="row">
          <a
            className="desktop-only signin-link"
            href={`${dashboardUrl}/sign-in`}
          >
            Sign in
          </a>
          <a
            className="btn btn-primary desktop-only"
            href={`${dashboardUrl}/onboarding`}
          >
            Explore NicheGen <ArrowRight size={15} />
          </a>
          <IconButton
            className="mobile-only"
            label="Open navigation"
            onClick={() => setMenu(true)}
          >
            <Menu size={22} />
          </IconButton>
        </div>
      </header>
      <Dialog
        open={menu}
        onClose={() => setMenu(false)}
        title="Explore NicheGen"
        description="Find your next idea, your tools, and your workspace."
      >
        <nav className="mobile-nav">
          {links.map(([name, path]) => (
            <a key={path} href={path}>
              {name}
              <ArrowRight size={18} />
            </a>
          ))}
          <a href={`${dashboardUrl}/sign-in`}>Sign in</a>
          <a href={`${dashboardUrl}/app`}>Open demo workspace</a>
        </nav>
      </Dialog>
      <main id="main">{children}</main>
      <section className="marketing-cta">
        <p className="eyebrow">Make room for your next idea</p>
        <h2>
          A little inspiration.
          <br />A lot of possibilities.
        </h2>
        <p>Bring your ideas, your brand, and your original content together.</p>
        <a className="btn btn-primary" href={`${dashboardUrl}/app`}>
          Explore the demo <ArrowRight size={16} />
        </a>
        <small>No account or API keys needed for this local preview.</small>
      </section>
      <footer className="marketing-footer">
        <div className="footer-brand">
          <a href="/">
            <Logo />
          </a>
          <p>
            A thoughtful home for
            <br />
            your next great post.
          </p>
          <span className="badge">Frontend demo · September 2026</span>
        </div>
        {[
          [
            "Product",
            ["Features", "/features"],
            ["Pricing", "/pricing"],
            ["Tools", "/tools"],
            ["Roadmap", "/roadmap"],
            ["Changelog", "/changelog"],
          ],
          [
            "Resources",
            ["Guides", "/docs"],
            ["Blog", "/blog"],
            ["All resources", "/resources"],
            ["Developer docs", "/docs/developer-access"],
            ["System status", "/status"],
          ],
          [
            "Company",
            ["Contact", "/contact"],
            ["Affiliates", "/affiliates"],
            ["Careers", "/careers"],
            ["Privacy draft", "/privacy"],
            ["Terms draft", "/terms"],
            ["Data deletion", "/data-deletion"],
          ],
        ].map(([title, ...items]) => (
          <div className="footer-column" key={String(title)}>
            <h3>{title as string}</h3>
            {(items as string[][]).map(([label, path]) => (
              <a key={path} href={path}>
                {label}
              </a>
            ))}
          </div>
        ))}
        <div className="footer-bottom">
          <span>© 2026 NicheGen · Original demo content</span>
          <div className="row">
            {useCases.slice(0, 4).map(([slug, title]) => (
              <a key={slug} href={`/use-cases/${slug}`}>
                {title}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
export function PublicHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <header className="public-heading">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}
export function FAQ() {
  return (
    <section className="faq-section marketing-container">
      <div>
        <p className="eyebrow">A few good questions</p>
        <h2>
          Before you
          <br />
          make your next move.
        </h2>
        <p className="muted">
          A clearer picture of how NicheGen fits your work.
        </p>
        <a href="/docs" className="text-link">
          Explore the guides <ArrowRight size={14} />
        </a>
      </div>
      <div>
        {[
          [
            "Where does inspiration come from?",
            "This preview uses original illustrations and fictional reference records. The first live library is planned around admin-managed, bounded acquisition of relevant public references. Browsing will not trigger a paid scrape.",
          ],
          [
            "Does saving a reference give me permission to repost it?",
            "No. Inspiration stays separate from publishable assets. Upload your own or licensed media, and use references to inform an original idea.",
          ],
          [
            "Can I connect my social accounts?",
            "You can simulate eligible, expired and disconnected accounts here. Real Instagram integration is planned for Core-1, with TikTok and YouTube following after their eligibility and permission requirements are met.",
          ],
          [
            "Are AI Studio and managed accounts available?",
            "Their full interfaces can be explored in this demo. Live generation and fulfillment remain planned, and no payment will unlock an unlaunched capability.",
          ],
          [
            "Does the calendar publish posts?",
            "The local calendar lets you review, schedule, reschedule and inspect simulated status. It does not contact a social platform or run a publishing worker.",
          ],
          [
            "How do credits and pricing work?",
            "All prices and allowances in this preview are illustrative. Credits model optional future generation. Final pricing and annual allowance policies will be confirmed before billing is activated.",
          ],
          [
            "Can I cancel a plan?",
            "You can preview cancellation and paid-through dates in demo billing. No subscription is purchased or canceled with a provider.",
          ],
          [
            "Who owns uploaded content?",
            "Your original or licensed content remains distinct from shared inspiration. Local file previews last for this browser session; no files are uploaded to a server.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <span>+</span>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
