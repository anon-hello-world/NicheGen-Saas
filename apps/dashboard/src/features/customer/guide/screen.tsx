import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDemo } from "@nichegen/demo-data/react";
import {
  PageHeader,
  SearchInput,
  EmptyState,
  BookOpen,
  Badge,
  Alert,
} from "@nichegen/ui";
export const guides = [
  {
    slug: "connecting-accounts",
    title: "Connect an eligible account",
    body: "Inspect each platform’s account requirements and requested permissions. A connection does not approve content for publication.",
    path: "/app/settings/connections",
    steps: [
      "Choose a platform and inspect its scopes.",
      "Simulate an eligible connection. No OAuth happens.",
      "Review per-post privacy, disclosure and consent separately.",
    ],
  },
  {
    slug: "finding-inspiration",
    title: "Find your first reference",
    body: "Learn from a useful reference while keeping its source and your original work separate.",
    path: "/app/inspiration",
    steps: [
      "Search by topic, niche, platform or format.",
      "Inspect observation dates and distinguish unknown counters from zero.",
      "Save a reference and private note, then create an original draft.",
    ],
  },
  {
    slug: "uploading-media",
    title: "Bring your own media",
    body: "Upload media you own or have permission to use. A source link is not a license.",
    path: "/app/library",
    steps: [
      "Choose an image, video or audio file up to 50 MB.",
      "Inspect metadata and preview before selecting it for a draft.",
      "Re-upload after refreshing: only metadata persists; file bytes stay in this tab.",
    ],
  },
  {
    slug: "scheduling-content",
    title: "Review your first schedule",
    body: "A destination stores the exact approved revision, its settings, UTC time and IANA timezone.",
    path: "/app/calendar",
    steps: [
      "Save an original draft with available owned assets.",
      "Choose eligible accounts, a valid future time and platform-specific settings.",
      "Approve the snapshot and preview the schedule. Inspect, reschedule or cancel it in Calendar.",
    ],
  },
  {
    slug: "billing-and-credits",
    title: "Understand plans and credits",
    body: "One billing account may support multiple workspaces. Plans, invoices, prices and rewards are illustrative.",
    path: "/app/settings/billing",
    steps: [
      "Compare the monthly and annual totals in Upgrade.",
      "Inspect the shared billing account’s allowance and ledger.",
      "AI previews reserve credits; success settles once, failure or cancellation releases the reservation.",
    ],
  },
  {
    slug: "planned-features",
    title: "Explore what is planned",
    body: "AI Studio, managed accounts, campaigns and developer access are previewable now. Their live integrations remain pending.",
    path: "/app/ai-studio",
    steps: [
      "Read the planned capability label and the simulation explanation.",
      "Try a local configuration or inspect a bundled output.",
      "Use Feedback to report a question. No generation, payment, publishing or external message occurs.",
    ],
  },
];
export default function Guide() {
  const { data, act } = useDemo();
  const { slug } = useParams();
  const [q, setQ] = useState("");
  const extras = data.records["public-content"]
    .filter(
      (r) =>
        r.details.kind === "guide" &&
        r.status === "published" &&
        r.workspaceId === data.workspaceId,
    )
    .map((r) => ({
      slug: r.id,
      title: r.title,
      body: r.details.body,
      path: "/app/settings/connections",
      steps: [r.details.body],
    }));
  const all = [...guides, ...extras];
  const rows = all.filter((r) =>
    (r.title + " " + r.body).toLowerCase().includes(q.toLowerCase()),
  );
  const selected = all.find((r) => r.slug === slug);
  if (slug && !selected)
    return (
      <EmptyState
        title="Guide not found"
        description="This article may be a draft or belong to another workspace."
        action={
          <Link className="btn btn-primary" to="/app/guide">
            Browse the guide
          </Link>
        }
      />
    );
  if (selected)
    return (
      <>
        <PageHeader
          eyebrow="YOUR FIELD GUIDE"
          title={selected.title}
          description={selected.body}
          action={
            <Link className="btn btn-secondary" to="/app/guide">
              All guides
            </Link>
          }
        />
        <article className="card stack">
          <h2>Your next steps</h2>
          {selected.steps.map((step, i) => {
            const key = `guide:${data.workspaceId}:${selected.slug}:${i}`;
            return (
              <label className="checkbox" key={key}>
                <input
                  type="checkbox"
                  checked={data.preferences[key] === "done"}
                  onChange={(e) =>
                    act("Guide progress saved locally.", (s) => {
                      s.preferences[key] = e.target.checked ? "done" : "";
                    })
                  }
                />
                <span>{step}</span>
              </label>
            );
          })}
          <Link className="btn btn-primary" to={selected.path}>
            Try this workflow →
          </Link>
          <Alert>
            Checklist progress is local. These steps do not create an external
            account or activate an integration.
          </Alert>
        </article>
      </>
    );
  return (
    <>
      <PageHeader
        eyebrow="YOUR FIELD GUIDE"
        title="A little clarity goes a long way."
        description="Practical steps for a thoughtful content workflow. Every walkthrough uses the local demo."
      />
      <SearchInput value={q} onChange={setQ} placeholder="Search guides…" />
      <div className="grid-2" style={{ marginTop: 24 }}>
        {rows.map((r) => (
          <article className="card stack" key={r.slug}>
            <BookOpen />
            <Badge>Getting started</Badge>
            <h2>{r.title}</h2>
            <p className="muted">{r.body}</p>
            <Link className="text-link" to={`/app/guide/${r.slug}`}>
              Read the walkthrough →
            </Link>
          </article>
        ))}
      </div>
      {!rows.length && (
        <EmptyState
          title="No guides found"
          description="Try a topic such as credits, media or scheduling."
        />
      )}
    </>
  );
}
