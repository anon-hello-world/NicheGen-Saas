import { Badge, ArrowRight } from "@nichegen/ui";
import { PublicHeading } from "../landing/marketing-shell";
export interface Article {
  slug: string;
  title: string;
  summary: string;
  category: string;
  sections: { title: string; body: string }[];
}
export const articles: Record<string, Article[]> = {
  blog: [
    {
      slug: "a-thoughtful-content-week",
      title: "Plan a content week with room to breathe",
      summary:
        "A practical way to turn a few useful ideas into a coherent publishing plan.",
      category: "Workflow",
      sections: [
        {
          title: "Start with one useful idea",
          body: "Choose one question your audience asks. Save a few references that approach it differently. Write down what makes each useful, rather than treating a popular example as a script to copy.",
        },
        {
          title: "Keep your assets yours",
          body: "Choose original footage, product images or media you have permission to use. A bookmarked social reference is a source of inspiration, not a license to repost its media.",
        },
        {
          title: "Review, then schedule",
          body: "Make a draft, inspect the caption and media, choose an eligible account and review that destination. Keep the exact approved version visible in your calendar.",
        },
      ],
    },
    {
      slug: "references-not-reposts",
      title: "A saved reference is a starting point",
      summary:
        "Separate the idea you learn from and the media you can actually publish.",
      category: "Creative practice",
      sections: [
        {
          title: "Keep the source in context",
          body: "The creator, publication date and measurement time help explain a reference. Unknown metrics stay unavailable; a lack of data is not a zero.",
        },
        {
          title: "Make something original",
          body: "Describe the pattern in your own words. Choose your own audience, angle and assets. Preserve the reference link without importing someone else’s file.",
        },
      ],
    },
  ],
  compare: [
    {
      slug: "planning-vs-publishing",
      title: "Planning a post and publishing it are different jobs",
      summary: "An original workflow comparison, not a competitor benchmark.",
      category: "Comparison draft",
      sections: [
        {
          title: "Planning organizes intent",
          body: "A draft and a calendar help a team agree on a story, media, destination and time. In this demo, those decisions are local changes.",
        },
        {
          title: "Publishing needs confirmation",
          body: "A live publisher must check account eligibility, preserve approved settings and inspect the destination’s response. A timeout can require reconciliation rather than an immediate re-upload.",
        },
      ],
    },
  ],
  alternatives: [
    {
      slug: "a-simpler-content-workflow",
      title: "Alternatives to a scattered content workflow",
      summary:
        "Compare a notes-first, calendar-first and workspace-first approach.",
      category: "Editorial draft",
      sections: [
        {
          title: "Notes-first",
          body: "A notebook makes it easy to capture an idea. Keep source links and permissions alongside it, and define a separate review process before posting.",
        },
        {
          title: "Calendar-first",
          body: "A calendar gives ideas a date. Leave space for drafts and canceled plans so a time slot does not become a promise to publish unchecked media.",
        },
        {
          title: "Workspace-first",
          body: "Bring ideas, assets, content and destination status together. NicheGen’s demo illustrates that arrangement without claiming live integration or comparative performance.",
        },
      ],
    },
  ],
  reviews: [
    {
      slug: "nichegen-demo",
      title: "What to review in the NicheGen demo",
      summary: "A transparent walkthrough of the current local frontend.",
      category: "Review guide",
      sections: [
        {
          title: "Explore the connected flow",
          body: "Save a reference, create an original draft, review a destination and inspect the calendar. Visit admin curation to see a local visibility change reflected in the customer library.",
        },
        {
          title: "Know the limits",
          body: "Metrics and records are synthetic. Authentication, providers, checkout, uploading to a server and external publishing are not connected. No production security boundary is claimed.",
        },
      ],
    },
  ],
  "pricing-guides": [
    {
      slug: "understanding-content-costs",
      title: "Understand the parts of a content budget",
      summary: "A planning guide without invented current vendor prices.",
      category: "Pricing guide draft",
      sections: [
        {
          title: "Separate recurring and usage costs",
          body: "Workspace allowances, storage, optional generation credits and managed services measure different things. Ask what each allowance counts and how annual grants behave.",
        },
        {
          title: "Make assumptions explicit",
          body: "The demo plan table uses illustrative USD amounts. Before any production purchase, consult current provider pricing and owner-approved NicheGen terms. No external price comparison has been published here.",
        },
      ],
    },
  ],
  models: [
    {
      slug: "text-and-media-models",
      title: "Text models and media models have different roles",
      summary:
        "Why a copy suggestion is not a scraped metric or a published video.",
      category: "Model explainer draft",
      sections: [
        {
          title: "Text from supplied context",
          body: "NicheGen plans optional text assistance for supplied metadata, tags and copy. A text model does not retrieve verified social metrics or publish a post by itself.",
        },
        {
          title: "Media needs its own review",
          body: "Media generation requires selected models, permitted references, explicit settings, quotes and output checks. The Studio here uses bundled illustrations and simulated jobs; no model is integrated.",
        },
      ],
    },
  ],
  docs: [
    {
      slug: "getting-started",
      title: "Your first thoughtful content workflow",
      summary: "Explore NicheGen without an account or API key.",
      category: "Quickstart",
      sections: [
        {
          title: "Choose your workspace",
          body: "Open the demo and select Sunday Studio or Bloom & Co. Set your niche and brand context in onboarding or Brand.",
        },
        {
          title: "Save, create and review",
          body: "Browse Inspiration, bookmark a reference and start an inspired draft. Choose your own or a licensed demo asset in Content. Open scheduling review and explicitly approve each eligible demo account.",
        },
        {
          title: "Inspect the result",
          body: "Preview schedule to add a local destination record. See it in Calendar, Content and Home. Use developer demo controls to inspect failures or reset the data.",
        },
      ],
    },
    {
      slug: "integration-overview",
      title: "What is simulated and what comes later",
      summary:
        "A clear boundary between the local UI and future live services.",
      category: "Integration guide",
      sections: [
        {
          title: "No keys required",
          body: "The frontend runs with deterministic fixtures and local browser state. No database, paid service, social OAuth, email delivery or publishing worker is contacted.",
        },
        {
          title: "Staged live availability",
          body: "Core-1 is planned around Clerk, Convex, Apify, R2, direct eligible Instagram publishing and Lemon Squeezy. TikTok and YouTube follow in Core-2. Media AI and managed fulfillment are later.",
        },
      ],
    },
    {
      slug: "developer-access",
      title: "REST and MCP: planned developer access",
      summary:
        "Explore key scopes and connection previews without creating a real credential.",
      category: "Developer guide",
      sections: [
        {
          title: "One authorized operation model",
          body: "The planned REST and MCP interfaces must enforce the same workspace access, consent, account eligibility and allowance checks as the UI. Long jobs return inspectable job IDs.",
        },
        {
          title: "Safe local preview",
          body: "Settings → Developers contains masked demo key records, scope selection and illustrative snippets. There is no live endpoint, API secret or working MCP transport in this frontend.",
        },
      ],
    },
  ],
};
export function ArticleFrame({ article: a }: { article: Article }) {
  return (
    <>
      <PublicHeading
        label={a.category}
        title={a.title}
        description={a.summary}
      />
      <div className="article-layout">
        <aside>
          <strong>In this guide</strong>
          {a.sections.map((s, i) => (
            <a key={s.title} href={`#section-${i}`}>
              {s.title}
            </a>
          ))}
          <a href="/resources">All resources →</a>
        </aside>
        <article>
          <div className="article-meta">
            <Badge>Original sample editorial</Badge>{" "}
            <span>6 September 2026 · NicheGen demo team</span>
          </div>
          {a.sections.map((s, i) => (
            <section id={`section-${i}`} key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.body}</p>
            </section>
          ))}
          <hr className="divider" />
          <p className="note">
            This is original sample content for frontend review. Third-party
            comparisons, prices and model claims require dated source review
            before publication.
          </p>
          <a href="/docs/getting-started" className="text-link">
            Follow the quickstart <ArrowRight size={14} />
          </a>
        </article>
      </div>
    </>
  );
}
