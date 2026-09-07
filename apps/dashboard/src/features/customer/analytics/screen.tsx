import { useState } from "react";
import { useDemo, useWorkspace } from "@nichegen/demo-data/react";
import { metric, postObservation } from "@nichegen/demo-data";
import {
  PageHeader,
  Field,
  Input,
  Select,
  Button,
  StatCard,
  Chart,
  DataTable,
  Alert,
  Dialog,
  downloadText,
} from "@nichegen/ui";
export default function Analytics() {
  const { data } = useDemo();
  const w = useWorkspace();
  const [from, setFrom] = useState("2026-08-01");
  const [to, setTo] = useState("2026-09-30");
  const [account, setAccount] = useState("All accounts");
  const [platform, setPlatform] = useState("All platforms");
  const [content, setContent] = useState("All content");
  const [detail, setDetail] = useState("");
  const posts = data.posts
    .filter((p) => p.workspaceId === w.id && p.status === "published")
    .filter(
      (p) =>
        p.at.slice(0, 10) >= from &&
        p.at.slice(0, 10) <= to &&
        (account === "All accounts" || p.connectionId === account) &&
        (platform === "All platforms" ||
          data.connections.find((a) => a.id === p.connectionId)?.platform ===
            platform) &&
        (content === "All content" || p.contentId === content),
    );
  const rows = posts.map((p) => ({
    id: p.id,
    title:
      data.content.find((c) => c.id === p.contentId)?.title ??
      "Archived content",
    format: data.content.find((c) => c.id === p.contentId)?.format ?? "—",
    ...postObservation(p.id),
    account:
      data.connections.find((a) => a.id === p.connectionId)?.name ??
      "Unavailable",
  }));
  const totalViews = rows.reduce((n, r) => n + (r.views ?? 0), 0);
  const daily = [0.08, 0.12, 0.1, 0.17, 0.14, 0.2, 0.19].map((f) =>
    Math.round(totalViews * f),
  );
  const selected = rows.find((r) => r.id === detail);
  return (
    <>
      <PageHeader
        title="See what resonates."
        description="A useful picture of your publishing, with room for what the data cannot tell you."
        action={
          <Button
            variant="secondary"
            disabled={from > to || !rows.length}
            onClick={() =>
              downloadText(
                "nichegen-synthetic-analytics.csv",
                "Title,Format,Views,Likes,Comments\n" +
                  rows
                    .map((r) =>
                      [
                        r.title,
                        r.format,
                        r.views ?? "Unavailable",
                        r.likes ?? "Unavailable",
                        r.comments ?? "Unavailable",
                      ]
                        .map((v) => '"' + String(v).replaceAll('"', '""') + '"')
                        .join(","),
                    )
                    .join("\n"),
                "text/csv",
              )
            }
          >
            Export current view
          </Button>
        }
      />
      <Alert>
        All measurements below are synthetic. Missing observations are shown as
        unavailable and are excluded from totals; a known zero remains zero.
      </Alert>
      <div className="filter-bar" style={{ marginTop: 20 }}>
        <Field label="From">
          <Input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
        </Field>
        <Field label="To">
          <Input
            type="date"
            min={from}
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </Field>
        <Field label="Account">
          <Select
            value={account}
            onChange={(e) => setAccount(e.target.value)}
            options={[
              "All accounts",
              ...data.connections
                .filter((a) => a.workspaceId === w.id)
                .map((a) => ({
                  value: a.id,
                  label: a.platform + " " + a.name,
                })),
            ]}
          />
        </Field>
        <Field label="Platform">
          <Select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            options={["All platforms", "Instagram", "TikTok", "YouTube"]}
          />
        </Field>
        <Field label="Content">
          <Select
            value={content}
            onChange={(e) => setContent(e.target.value)}
            options={[
              "All content",
              ...data.content
                .filter((c) => c.workspaceId === w.id)
                .map((c) => ({ value: c.id, label: c.title })),
            ]}
          />
        </Field>
      </div>
      {from > to ? (
        <Alert tone="error">End date must be on or after the start date.</Alert>
      ) : (
        <>
          <div className="grid-4">
            <StatCard label="Published destinations" value={rows.length} />
            <StatCard
              label="Observed views"
              value={
                rows.length
                  ? metric(rows.reduce((n, r) => n + (r.views ?? 0), 0))
                  : "Unavailable"
              }
            />
            <StatCard
              label="Observed likes"
              value={
                rows.length
                  ? rows.reduce((n, r) => n + (r.likes ?? 0), 0)
                  : "Unavailable"
              }
            />
            <StatCard
              label="Missing observations"
              value={rows.filter((r) => r.views === null).length}
            />
          </div>
          <div className="grid-2" style={{ marginTop: 24 }}>
            <section className="card">
              <h2>Seven-day view trend</h2>
              <Chart
                values={daily}
                label={`Synthetic daily views: ${daily.join(", ")}`}
              />
              <p className="note">
                Illustrative daily distribution for the selected records.
              </p>
            </section>
            <section className="card">
              <h2>Traffic comparison</h2>
              <Chart
                values={daily.map((v) => Math.round(v * 0.17))}
                label="Synthetic website sessions"
              />
              <p className="note">
                Correlation only. Concurrent changes in website sessions do not
                establish that a social post caused a visit or sale. No
                analytics provider is connected.
              </p>
            </section>
          </div>
          <div className="section-title">
            <h2>Top content</h2>
          </div>
          <DataTable
            rows={rows}
            onRow={(r) => setDetail(r.id)}
            columns={[
              { label: "Content", render: (r) => r.title },
              { label: "Format", render: (r) => r.format },
              { label: "Views", render: (r) => metric(r.views) },
              { label: "Likes", render: (r) => metric(r.likes) },
              { label: "Comments", render: (r) => metric(r.comments) },
            ]}
          />
          <div className="section-title">
            <h2>Format comparison</h2>
          </div>
          <DataTable
            rows={[...new Set(rows.map((r) => r.format))].map((format) => ({
              id: format,
              count: rows.filter((r) => r.format === format).length,
              views: rows
                .filter((r) => r.format === format && r.views !== null)
                .reduce((n, r) => n + r.views!, 0),
            }))}
            columns={[
              { label: "Format", render: (r) => r.id },
              { label: "Published destinations", render: (r) => r.count },
              { label: "Observed views", render: (r) => metric(r.views) },
            ]}
          />
        </>
      )}
      <Dialog
        open={!!selected}
        onClose={() => setDetail("")}
        title={selected?.title ?? "Performance"}
      >
        {selected && (
          <div className="stack">
            <p>
              {selected.account} · {selected.format}
            </p>
            <p>
              {metric(selected.views)} views · {metric(selected.likes)} likes ·{" "}
              {metric(selected.comments)} comments
            </p>
            <Alert>
              Synthetic observation; source time September 6, 2026. No causal
              attribution or guaranteed outcome.
            </Alert>
          </div>
        )}
      </Dialog>
    </>
  );
}
