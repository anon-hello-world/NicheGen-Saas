import { useState } from "react";
import { useDemo } from "@nichegen/demo-data/react";
import { audit, metric, type Trend } from "@nichegen/demo-data";
import {
  PageHeader,
  SearchInput,
  DataTable,
  Status,
  Dialog,
  Field,
  Input,
  Textarea,
  Select,
  Button,
  Media,
  Alert,
  Tabs,
} from "@nichegen/ui";
export default function TrendingContent() {
  const { data, act } = useDemo();
  const [q, setQ] = useState("");
  const [visibility, setVisibility] = useState("All states");
  const [view, setView] = useState("Table");
  const [draft, setDraft] = useState<Trend | null>(null);
  const [reason, setReason] = useState("");
  const rows = data.trends.filter(
    (t) =>
      `${t.title} ${t.creator} ${t.tags}`
        .toLowerCase()
        .includes(q.toLowerCase()) &&
      (visibility === "All states" || t.visibility === visibility),
  );
  const open = (t: Trend) => {
    setDraft({ ...t });
    setReason("");
  };
  return (
    <>
      <PageHeader
        title="Shared inspiration records."
        description="Moderate fictional source metadata without changing private bookmarks or copying third-party media."
      />
      <div className="filter-bar">
        <SearchInput
          value={q}
          onChange={setQ}
          placeholder="Search source records…"
        />
        <Field label="Visibility">
          <Select
            options={["All states", "visible", "hidden", "removed"]}
            value={visibility}
            onChange={(e) => setVisibility(e.target.value)}
          />
        </Field>
        <Tabs value={view} onChange={setView} items={["Table", "Grid"]} />
      </div>
      {view === "Grid" ? (
        <div className="grid-4">
          {rows.map((t) => (
            <button className="card stack" key={t.id} onClick={() => open(t)}>
              <Media src={t.media} alt={t.title} />
              <h3>{t.title}</h3>
              <Status value={t.visibility} />
            </button>
          ))}
        </div>
      ) : (
        <DataTable
          rows={rows}
          onRow={open}
          columns={[
            { label: "Reference", render: (t) => t.title },
            { label: "Platform", render: (t) => t.platform },
            { label: "Niche", render: (t) => t.niche },
            { label: "Views", render: (t) => metric(t.views) },
            {
              label: "Visibility",
              render: (t) => <Status value={t.visibility} />,
            },
          ]}
        />
      )}
      <Dialog
        open={!!draft}
        onClose={() => setDraft(null)}
        title="Source metadata review"
        wide
      >
        {draft && (
          <form
            className="grid-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (
                act(
                  "Source moderation saved. The customer library reflects its visibility.",
                  (s) => {
                    Object.assign(
                      s.trends.find((t) => t.id === draft.id)!,
                      draft,
                    );
                    audit(s, "Moderate trend", draft.id, reason);
                  },
                )
              )
                setDraft(null);
            }}
          >
            <div className="stack">
              <Media src={draft.media} alt={draft.title} />
              <p>Source: {draft.source} · fictional example</p>
              <p>
                Observed {draft.observedAt} · published {draft.publishedAt}
              </p>
              <p>
                Views: {metric(draft.views)} · Previous:{" "}
                {metric(draft.previousViews)} at {draft.previousAt}
              </p>
              <Alert>
                Unknown counters remain unavailable. Media and metric values are
                synthetic fixtures.
              </Alert>
            </div>
            <div className="stack">
              <Field label="Title">
                <Input
                  required
                  value={draft.title}
                  onChange={(e) =>
                    setDraft({ ...draft, title: e.target.value })
                  }
                />
              </Field>
              <Field label="Caption">
                <Textarea
                  value={draft.caption}
                  onChange={(e) =>
                    setDraft({ ...draft, caption: e.target.value })
                  }
                />
              </Field>
              <Field label="Niche">
                <Select
                  options={["Productivity", "Wellness", "E-commerce"]}
                  value={draft.niche}
                  onChange={(e) =>
                    setDraft({ ...draft, niche: e.target.value })
                  }
                />
              </Field>
              <Field
                label="Tags and correction flags"
                hint="Use duplicate-review or correction-needed to flag the record."
              >
                <Input
                  value={draft.tags}
                  onChange={(e) => setDraft({ ...draft, tags: e.target.value })}
                />
              </Field>
              <Field label="Library visibility">
                <Select
                  options={["visible", "hidden", "removed"]}
                  value={draft.visibility}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      visibility: e.target.value as Trend["visibility"],
                    })
                  }
                />
              </Field>
              <Field label="Moderation reason">
                <Textarea
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </Field>
              <Button type="submit">Save moderation</Button>
            </div>
          </form>
        )}
      </Dialog>
    </>
  );
}
