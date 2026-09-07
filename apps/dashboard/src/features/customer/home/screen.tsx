import { Link } from "react-router-dom";
import { useDemo, useWorkspace } from "@nichegen/demo-data/react";
import { plans } from "@nichegen/product-config";
import {
  PageHeader,
  Plus,
  ArrowRight,
  Check,
  StatCard,
  Chart,
  Status,
  Media,
  Compass,
  CalendarDays,
} from "@nichegen/ui";
export default function Home() {
  const { data } = useDemo();
  const w = useWorkspace();
  const content = data.content.filter(
    (c) => c.workspaceId === w.id && !c.archived,
  );
  const posts = data.posts
    .filter((p) => p.workspaceId === w.id && p.status !== "canceled")
    .sort((a, b) => a.at.localeCompare(b.at));
  const accounts = data.connections.filter(
    (a) => a.workspaceId === w.id && a.status === "connected",
  );
  const plan = plans.find(
    (p) =>
      p.id ===
      data.subscriptions.find((s) => s.billingId === w.billingId)?.plan,
  )!;
  const saved = data.bookmarks.filter((b) => b.workspaceId === w.id).length;
  return (
    <>
      <PageHeader
        eyebrow="YOUR CREATIVE WORKSPACE"
        title="A fresh perspective starts here."
        description={`Welcome back to ${w.name}. A little inspiration for what comes next.`}
        action={
          <Link className="btn btn-primary" to="/app/content/new">
            <Plus size={14} /> Create content
          </Link>
        }
      />
      <section className="welcome-card">
        <div>
          <span className="eyebrow">One good idea is all it takes</span>
          <h2>Make a little room for your next story.</h2>
          <p>
            Explore what’s catching your eye, save a useful reference, and turn
            it into something that feels like you.
          </p>
          <Link to="/app/inspiration" className="btn btn-primary">
            <Compass size={14} /> Find inspiration <ArrowRight size={13} />
          </Link>
        </div>
        <img
          className="welcome-art"
          src="/media/concept-3.svg"
          alt="Fresh perspective original illustration"
        />
      </section>
      <div className="grid-4" style={{ marginTop: 23 }}>
        <StatCard
          label="Saved inspiration"
          value={saved}
          detail={`${plan.saved} reference allowance · demo`}
        />
        <StatCard
          label="Your content"
          value={content.length}
          detail="Original drafts and reviewed content"
        />
        <StatCard
          label="Upcoming destinations"
          value={posts.filter((p) => p.status !== "published").length}
          detail="Scheduled locally · no external posting"
        />
        <StatCard
          label="Connected accounts"
          value={accounts.length}
          detail="Simulated connections only"
        />
      </div>
      <div className="overview-split" style={{ marginTop: 24 }}>
        <section className="card">
          <div className="between">
            <h3>Your seven-day rhythm</h3>
            <span className="badge">Synthetic metrics</span>
          </div>
          <Chart values={[18, 30, 27, 49, 35, 67, 52]} />
          <p className="note" style={{ marginTop: 16 }}>
            A fictional activity pattern, anchored to 6 September 2026.
          </p>
        </section>
        <section className="card">
          <h3>A few thoughtful first steps</h3>
          {[
            [Boolean(w.brand.products), "Add your brand context", "/app/brand"],
            [saved > 0, "Save an inspiration reference", "/app/inspiration"],
            [
              content.length > 0,
              "Create an original draft",
              "/app/content/new",
            ],
            [
              accounts.length > 0,
              "Inspect account eligibility",
              "/app/settings/connections",
            ],
            [posts.length > 0, "Review your calendar", "/app/calendar"],
          ].map(([done, title, path], i) => (
            <div
              className={`checklist-row ${done ? "complete" : ""}`}
              key={String(title)}
            >
              <span>{done ? <Check size={12} /> : i + 1}</span>
              <span>{String(title)}</span>
              <Link to={String(path)} aria-label={String(title)}>
                <ArrowRight size={13} />
              </Link>
            </div>
          ))}
        </section>
      </div>
      <div className="grid-2" style={{ marginTop: 24 }}>
        <section className="card">
          <div className="between">
            <h3>Coming up on your calendar</h3>
            <Link to="/app/calendar" className="text-link">
              <CalendarDays size={14} /> View all
            </Link>
          </div>
          {posts.slice(0, 4).map((p) => {
            const c = data.content.find((c) => c.id === p.contentId);
            return (
              <Link
                key={p.id}
                className="list-row"
                to={`/app/content/${p.contentId}?panel=schedule`}
              >
                <div>
                  <h3 style={{ fontSize: 12 }}>{c?.title}</h3>
                  <small>
                    {new Date(p.at).toLocaleString("en-US", {
                      timeZone: w.timezone,
                      month: "short",
                      day: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}{" "}
                    · {w.timezone}
                  </small>
                </div>
                <Status value={p.status} />
              </Link>
            );
          })}
          {!posts.length && (
            <p className="muted">
              Your first reviewed draft will find its place here.
            </p>
          )}
        </section>
        <section className="card">
          <div className="between">
            <h3>Recent content</h3>
            <Link to="/app/content" className="text-link">
              Your drafts <ArrowRight size={13} />
            </Link>
          </div>
          {content.slice(0, 4).map((c) => (
            <Link
              to={`/app/content/${c.id}`}
              key={c.id}
              className="list-row compact-record"
            >
              <Media
                src={data.assets.find((a) => a.id === c.assetIds[0])?.poster}
                alt={c.title}
              />
              <div>
                <h3>{c.title}</h3>
                <small>
                  {c.format} · revision {c.revision}
                </small>
              </div>
              <Status value={c.status} />
            </Link>
          ))}
        </section>
      </div>
      <div className="section-title">
        <h2>A little inspiration for {w.niche.toLowerCase()}</h2>
        <Link to="/app/inspiration" className="text-link">
          Explore the library <ArrowRight size={13} />
        </Link>
      </div>
      <div className="media-grid">
        {data.trends
          .filter((t) => t.visibility === "visible" && t.niche === w.niche)
          .slice(0, 4)
          .map((t) => (
            <Link
              to={`/app/inspiration?trend=${t.id}`}
              key={t.id}
              className="media-card"
            >
              <Media src={t.media} alt={t.title} />
              <div className="media-card-body">
                <small>
                  {t.platform} · {t.format}
                </small>
                <h3>{t.title}</h3>
              </div>
            </Link>
          ))}
      </div>
      <p className="footer-note">Your ideas deserve a thoughtful next step.</p>
    </>
  );
}
