import { Link } from "react-router-dom";
import { useState } from "react";
import { useDemo } from "@nichegen/demo-data/react";
import {
  audit,
  nextId,
  type RecordItem,
  type DemoState,
} from "@nichegen/demo-data";
import {
  PageHeader,
  SearchInput,
  Select,
  Field,
  Input,
  Textarea,
  Button,
  DataTable,
  Status,
  Dialog,
  Alert,
  Media,
  Tabs,
  Pagination,
} from "@nichegen/ui";
export interface RecordConfig {
  collection: string;
  title: string;
  description: string;
  fields: {
    key: string;
    label: string;
    options?: string[];
    type?: "text" | "number" | "long";
    required?: boolean;
  }[];
  statuses: string[];
  notice?: string;
  gallery?: boolean;
  create?: boolean;
  action?: { label: string; run: (s: DemoState, r: RecordItem) => void };
}
export default function RecordScreen({ config: c }: { config: RecordConfig }) {
  const { data, act } = useDemo();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All states");
  const [ws, setWs] = useState("All workspaces");
  const [view, setView] = useState("Table");
  const [page, setPage] = useState(1);
  const [draft, setDraft] = useState<RecordItem | null>(null);
  const [reason, setReason] = useState("");
  const rows = (data.records[c.collection] ?? []).filter(
    (r) =>
      (r.title + " " + Object.values(r.details).join(" "))
        .toLowerCase()
        .includes(q.toLowerCase()) &&
      (status === "All states" || r.status === status) &&
      (ws === "All workspaces" || r.workspaceId === ws),
  );
  const open = (r: RecordItem) => {
    setDraft(structuredClone(r));
    setReason("");
  };
  return (
    <>
      <PageHeader
        eyebrow="PLATFORM ADMIN / LOCAL OPERATIONS"
        title={c.title}
        description={c.description}
        action={
          c.create !== false && (
            <Button
              onClick={() =>
                open({
                  id: "",
                  workspaceId: "w1",
                  title: "",
                  status: c.statuses[0],
                  details: Object.fromEntries(
                    c.fields.map((f) => [
                      f.key,
                      f.options?.[0] ?? (f.type === "number" ? "0" : ""),
                    ]),
                  ),
                  history: [],
                  version: 0,
                })
              }
            >
              Create record
            </Button>
          )
        }
      />
      {c.notice && <Alert>{c.notice}</Alert>}
      <div className="filter-bar" style={{ marginTop: 18 }}>
        <SearchInput
          value={q}
          onChange={(v) => {
            setQ(v);
            setPage(1);
          }}
          placeholder={`Search ${c.title.toLowerCase()}…`}
        />
        <Field label="State">
          <Select
            options={["All states", ...c.statuses]}
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
          />
        </Field>
        <Field label="Workspace">
          <Select
            options={[
              "All workspaces",
              ...data.workspaces.map((w) => ({ value: w.id, label: w.name })),
            ]}
            value={ws}
            onChange={(e) => {
              setWs(e.target.value);
              setPage(1);
            }}
          />
        </Field>
        {c.gallery && (
          <Tabs value={view} onChange={setView} items={["Table", "Gallery"]} />
        )}
      </div>
      {view === "Gallery" ? (
        <div className="grid-3">
          {rows.slice((page - 1) * 10, page * 10).map((r) => (
            <button className="card stack" key={r.id} onClick={() => open(r)}>
              <Media src={r.image} alt={r.title} />
              <h3>{r.title}</h3>
              <Status value={r.status} />
            </button>
          ))}
        </div>
      ) : (
        <DataTable
          rows={rows.slice((page - 1) * 10, page * 10)}
          onRow={open}
          columns={[
            {
              label: "Record",
              render: (r) => (
                <>
                  <strong>{r.title}</strong>
                  <small className="muted" style={{ display: "block" }}>
                    {r.id} · {r.workspaceId}
                  </small>
                </>
              ),
            },
            {
              label: c.fields[0]?.label ?? "Context",
              render: (r) => r.details[c.fields[0]?.key] ?? "—",
            },
            { label: "Version", render: (r) => `v${r.version}` },
            { label: "State", render: (r) => <Status value={r.status} /> },
          ]}
        />
      )}
      <Pagination
        page={page}
        total={rows.length}
        pageSize={10}
        onChange={setPage}
      />
      <Dialog
        open={!!draft}
        onClose={() => setDraft(null)}
        title={draft?.id ? draft.title : "Create operational record"}
        wide
      >
        {draft && (
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              if (
                act("Operational record saved locally and audited.", (s) => {
                  if (!reason.trim())
                    throw Error(
                      "A reason is required for operational changes.",
                    );
                  if (!draft.title.trim())
                    throw Error("A record title is required.");
                  const saved = {
                    ...draft,
                    id: draft.id || nextId(s, c.collection),
                    version: draft.version + 1,
                    history: [
                      ...draft.history,
                      `v${draft.version + 1} · ${draft.status} · ${reason}`,
                    ],
                  };
                  const list = (s.records[c.collection] ??= []);
                  const index = list.findIndex((r) => r.id === saved.id);
                  if (index < 0) list.unshift(saved);
                  else list[index] = saved;
                  audit(s, "Update " + c.collection, saved.id, reason);
                })
              )
                setDraft(null);
            }}
          >
            <div className="grid-2">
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
                <Field label="Workspace">
                  <Select
                    value={draft.workspaceId}
                    options={data.workspaces.map((w) => ({
                      value: w.id,
                      label: w.name,
                    }))}
                    onChange={(e) =>
                      setDraft({ ...draft, workspaceId: e.target.value })
                    }
                  />
                </Field>
                <Field label="Status">
                  <Select
                    value={draft.status}
                    options={c.statuses}
                    onChange={(e) =>
                      setDraft({ ...draft, status: e.target.value })
                    }
                  />
                </Field>
                {c.fields.map((f) => (
                  <Field key={f.key} label={f.label}>
                    {f.options ? (
                      <Select
                        options={f.options}
                        value={draft.details[f.key] ?? ""}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            details: {
                              ...draft.details,
                              [f.key]: e.target.value,
                            },
                          })
                        }
                      />
                    ) : f.type === "long" ? (
                      <Textarea
                        required={f.required}
                        value={draft.details[f.key] ?? ""}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            details: {
                              ...draft.details,
                              [f.key]: e.target.value,
                            },
                          })
                        }
                      />
                    ) : (
                      <Input
                        required={f.required}
                        type={f.type === "number" ? "number" : "text"}
                        min={f.type === "number" ? 0 : undefined}
                        value={draft.details[f.key] ?? ""}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            details: {
                              ...draft.details,
                              [f.key]: e.target.value,
                            },
                          })
                        }
                      />
                    )}
                  </Field>
                ))}
              </div>
              <aside className="card stack">
                <h3>Record preview</h3>
                {draft.image && <Media src={draft.image} alt={draft.title} />}
                <h2>{draft.title || "Untitled record"}</h2>
                <Status value={draft.status} />
                {c.fields
                  .filter((f) => f.type === "long")
                  .map((f) => (
                    <p key={f.key} style={{ whiteSpace: "pre-wrap" }}>
                      {draft.details[f.key]}
                    </p>
                  ))}
                {c.collection === "base-characters" &&
                  draft.details.influencer && (
                    <Link
                      className="text-link"
                      to={`/app/influencers/${draft.details.influencer}`}
                    >
                      Open related influencer →
                    </Link>
                  )}
                {c.collection === "templates" && (
                  <p className="note">
                    Format: {draft.details.format} · matching asset:{" "}
                    {draft.details.asset}. Visible templates are selectable in
                    that workspace’s composer.
                  </p>
                )}
                <h3>Version history</h3>
                {draft.history.length ? (
                  <ul>
                    {draft.history.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No changes yet.</p>
                )}
                <small>
                  Local simulation · provider actions are unavailable.
                </small>
              </aside>
            </div>
            <Field label="Reason for change">
              <Textarea
                required
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Explain the operational decision…"
              />
            </Field>
            <div className="row">
              <Button type="submit">Save local change</Button>
              {draft.id && c.action && (
                <Button
                  variant="secondary"
                  disabled={!reason.trim()}
                  onClick={() => {
                    if (
                      act(c.action!.label + " completed locally.", (s) => {
                        const r = s.records[c.collection].find(
                          (r) => r.id === draft.id,
                        )!;
                        c.action!.run(s, r);
                        r.version++;
                        r.history.push(c.action!.label + " · " + reason);
                        audit(s, c.action!.label, r.id, reason);
                      })
                    )
                      setDraft(null);
                  }}
                >
                  {c.action.label}
                </Button>
              )}
            </div>
          </form>
        )}
      </Dialog>
    </>
  );
}
