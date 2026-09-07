import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDemo, useWorkspace, canEdit } from "@nichegen/demo-data/react";
import {
  type Campaign,
  nextId,
  scheduleContent,
  setPostStatus,
} from "@nichegen/demo-data";
import { formats, money } from "@nichegen/product-config";
import {
  PageHeader,
  Button,
  Plus,
  SearchInput,
  Select,
  Input,
  Field,
  Dialog,
  Status,
  Badge,
  DataTable,
  Confirm,
  Alert,
  Textarea,
} from "@nichegen/ui";
import { reserveJob } from "../../../shared/ai-jobs/job-contract";
export default function Automations() {
  const { data, act } = useDemo();
  const w = useWorkspace();
  const { id } = useParams();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [account, setAccount] = useState("All accounts");
  const [budget, setBudget] = useState("");
  const [edit, setEdit] = useState<Campaign | null>(null);
  const [approved, setApproved] = useState(false);
  const rows = data.campaigns.filter(
    (c) =>
      c.workspaceId === w.id &&
      c.title.toLowerCase().includes(q.toLowerCase()) &&
      (status === "All statuses" || c.status === status) &&
      (account === "All accounts" || c.connectionIds.includes(account)) &&
      (!budget || c.budget <= Number(budget) * 100),
  );
  const c = data.campaigns.find((c) => c.id === id && c.workspaceId === w.id);
  const accounts = data.connections.filter((a) => a.workspaceId === w.id);
  const content = data.content.filter(
    (c) => c.workspaceId === w.id && !c.archived,
  );
  const update = (patch: Partial<Campaign>) =>
    setEdit(edit ? { ...edit, ...patch } : null);
  const launch = (c: Campaign) => {
    if (!approved) {
      act("", () => {
        throw Error(
          "Review and approve the selected content before launching the preview.",
        );
      });
      return;
    }
    act(
      "Campaign launch simulated. Inspect the timeline and Calendar.",
      (s) => {
        const row = s.campaigns.find((x) => x.id === c.id)!;
        if (row.mode === "Existing media") {
          if (!row.contentIds.length)
            throw Error("Select existing content to schedule.");
          const days =
            Math.floor(
              (Date.parse(row.end) - Date.parse(row.start)) / 86400000,
            ) + 1;
          const slots = Math.min(20, days * row.frequency);
          for (let i = 0; i < slots; i++) {
            const day = new Date(row.start + "T12:00:00Z");
            day.setUTCDate(day.getUTCDate() + Math.floor(i / row.frequency));
            const date = day.toISOString().slice(0, 10);
            if (date > row.end) break;
            scheduleContent(
              s,
              row.contentIds[i % row.contentIds.length],
              row.connectionIds,
              `${date}T${String(9 + (i % row.frequency)).padStart(2, "0")}:00`,
              row.timezone,
              {
                consent: "approved",
                campaignId: row.id,
                placement: "Reel",
                privacy: "public",
                disclosure: "Original content",
              },
            );
          }
        }
        if (row.mode === "AI preview") {
          if (!row.prompt?.trim())
            throw Error(
              "Add a generation brief before launching this preview.",
            );
          const quote = Math.max(1, row.formats.length) * 12;
          if (quote * 10 > row.budget)
            throw Error(
              "The illustrative generation estimate exceeds this campaign budget.",
            );
          const job = reserveJob(s, {
            title: row.title + " · campaign concepts",
            kind: "generation",
            prompt: row.prompt + "\nFormats: " + row.formats.join(", "),
            model: row.model || "Studio preview",
            quote,
          });
          row.history.push(
            `Generation job ${job} queued. Review and save its bundled output before scheduling any destination.`,
          );
        }
        row.status = row.mode === "AI preview" ? "review required" : "running";
        row.history.push(
          row.mode === "Existing media"
            ? "Preview launched: reviewed existing media scheduled locally."
            : "AI campaign preview launched; generation is simulated.",
        );
      },
    );
  };
  return (
    <>
      <PageHeader
        eyebrow="AUTOMATIONS · A CONSIDERED RHYTHM"
        title={c ? c.title : "Make consistency feel a little simpler."}
        description="Plan dates, accounts, content and budgets. Review before a local launch; no workers run in the background."
        action={
          <Button
            disabled={!canEdit(data)}
            onClick={() => {
              setEdit({
                id: "",
                workspaceId: w.id,
                title: "",
                status: "draft",
                start: "2026-09-10",
                end: "2026-09-17",
                timezone: w.timezone,
                frequency: 1,
                connectionIds: [],
                formats: ["slideshow"],
                contentIds: [],
                budget: 2500,
                mode: "Existing media",
                history: [],
              });
              setApproved(false);
            }}
          >
            <Plus size={14} /> New campaign
          </Button>
        }
      />
      {c ? (
        <div className="stack">
          <Link to="/app/automations" className="text-link">
            ← All campaigns
          </Link>
          <div className="grid-2">
            <div className="card stack">
              <div className="row">
                <Status value={c.status} />
                <Badge>{c.mode}</Badge>
              </div>
              <p>
                {c.start} → {c.end}
                <br />
                {c.timezone} · {c.frequency} slots/day
                <br />
                {money(c.budget)} illustrative budget
              </p>
              <h3>Content review</h3>
              {c.contentIds.map((id) => (
                <Link key={id} to={`/app/content/${id}`} className="text-link">
                  {content.find((x) => x.id === id)?.title ??
                    "Content unavailable"}{" "}
                  →
                </Link>
              ))}
              {c.mode === "AI preview" && (
                <div className="stack">
                  <p>
                    {c.prompt || "Add a creative brief through Edit campaign."}
                  </p>
                  <Alert>
                    {c.model || "Studio preview"} ·{" "}
                    {Math.max(1, c.formats.length) * 12} illustrative credits. A
                    launch queues a local generation job for review. It does not
                    approve or publish generated content.
                  </Alert>
                  <Link className="text-link" to="/app/ai-studio">
                    Review generation jobs →
                  </Link>
                </div>
              )}
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={approved}
                  onChange={(e) => setApproved(e.target.checked)}
                />
                I reviewed the content, destinations and illustrative budget.
              </label>
              <div className="row">
                <Button
                  disabled={!canEdit(data) || c.status === "running"}
                  onClick={() => launch(c)}
                >
                  Preview launch
                </Button>
                <Button
                  variant="secondary"
                  disabled={!canEdit(data)}
                  onClick={() => {
                    setEdit(structuredClone(c));
                    setApproved(false);
                  }}
                >
                  Edit campaign
                </Button>
                <Button
                  variant="secondary"
                  disabled={!canEdit(data)}
                  onClick={() =>
                    act("Campaign state updated locally.", (s) => {
                      const row = s.campaigns.find((x) => x.id === c.id)!;
                      row.status =
                        row.status === "paused" ? "running" : "paused";
                      row.history.push(
                        `${row.status} locally · no worker affected`,
                      );
                    })
                  }
                >
                  {c.status === "paused" ? "Resume preview" : "Pause preview"}
                </Button>
                <Confirm
                  title="Cancel this campaign?"
                  message="Pending local destinations created by this campaign are canceled. Published destinations retain their terminal state."
                  onConfirm={() =>
                    act("Campaign canceled locally.", (s) => {
                      const row = s.campaigns.find((x) => x.id === c.id)!;
                      row.status = "canceled";
                      row.history.push("Canceled by demo reviewer");
                      s.posts
                        .filter(
                          (p) =>
                            p.settings.campaignId === c.id &&
                            p.status !== "published",
                        )
                        .forEach((p) => setPostStatus(s, p.id, "canceled"));
                    })
                  }
                >
                  <Button variant="danger" disabled={!canEdit(data)}>
                    Cancel
                  </Button>
                </Confirm>
              </div>
            </div>
            <div className="card">
              <h3>Timeline and run history</h3>
              <ul className="status-history">
                {c.history.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
              {data.posts
                .filter((p) => p.settings.campaignId === c.id)
                .map((p) => (
                  <Link
                    to={`/app/calendar?post=${p.id}`}
                    key={p.id}
                    className="list-row"
                  >
                    <small>{p.at}</small>
                    <Status value={p.status} />
                  </Link>
                ))}
              <p className="note">
                Failures are represented by local post/job states. No recurring
                tasks or real generation are running.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="toolbar">
            <SearchInput
              value={q}
              onChange={setQ}
              placeholder="Search campaigns…"
            />
            <Select
              aria-label="Campaign status"
              value={status}
              options={[
                "All statuses",
                "review required",
                "draft",
                "running",
                "paused",
                "canceled",
                "failed",
              ]}
              onChange={(e) => setStatus(e.target.value)}
            />
            <Select
              aria-label="Campaign account"
              value={account}
              options={[
                { value: "All accounts", label: "All accounts" },
                ...accounts.map((a) => ({ value: a.id, label: a.platform })),
              ]}
              onChange={(e) => setAccount(e.target.value)}
            />
            <Input
              aria-label="Maximum campaign budget USD"
              placeholder="Max budget USD"
              type="number"
              min={0}
              value={budget}
              style={{ width: 160 }}
              onChange={(e) => setBudget(e.target.value)}
            />
          </div>
          <DataTable
            rows={rows}
            onRow={(c) => navigate(`/app/automations/${c.id}`)}
            columns={[
              { label: "Campaign", render: (c) => c.title },
              { label: "Dates", render: (c) => c.start + " → " + c.end },
              { label: "Budget", render: (c) => money(c.budget) },
              { label: "Content mode", render: (c) => c.mode },
              { label: "Status", render: (c) => <Status value={c.status} /> },
            ]}
          />
          {id && !c && (
            <Alert tone="error">
              That campaign is not available in this workspace.
            </Alert>
          )}
        </>
      )}
      <Dialog
        open={Boolean(edit)}
        onClose={() => setEdit(null)}
        title={edit?.id ? "Edit campaign" : "Plan a new campaign"}
        wide
      >
        {edit && (
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              if (
                act("Campaign saved locally.", (s) => {
                  if (edit.end < edit.start)
                    throw Error("The end date must follow the start date.");
                  if (!edit.formats.length)
                    throw Error("Choose at least one content format.");
                  if (!edit.connectionIds.length)
                    throw Error("Choose at least one destination account.");
                  const item = {
                    ...edit,
                    id: edit.id || nextId(s, "campaign"),
                    history: [...edit.history, "Configuration saved locally"],
                  };
                  const i = s.campaigns.findIndex((c) => c.id === item.id);
                  if (i < 0) s.campaigns.unshift(item);
                  else s.campaigns[i] = item;
                  setEdit(null);
                  navigate(`/app/automations/${item.id}`);
                })
              )
                setApproved(false);
            }}
          >
            <div className="form-grid">
              <Field label="Campaign name">
                <Input
                  required
                  value={edit.title}
                  onChange={(e) => update({ title: e.target.value })}
                />
              </Field>
              <Field label="Content mode">
                <Select
                  value={edit.mode}
                  options={["Existing media", "AI preview"]}
                  onChange={(e) => update({ mode: e.target.value })}
                />
              </Field>
              <Field label="Start date">
                <Input
                  required
                  type="date"
                  value={edit.start}
                  onChange={(e) => update({ start: e.target.value })}
                />
              </Field>
              <Field label="End date">
                <Input
                  required
                  type="date"
                  min={edit.start}
                  value={edit.end}
                  onChange={(e) => update({ end: e.target.value })}
                />
              </Field>
              <Field label="Timezone">
                <Select
                  value={edit.timezone}
                  options={[
                    "America/Los_Angeles",
                    "Europe/London",
                    "Asia/Dhaka",
                    "UTC",
                  ]}
                  onChange={(e) => update({ timezone: e.target.value })}
                />
              </Field>
              <Field label="Slots per local day">
                <Input
                  type="number"
                  min={1}
                  max={3}
                  required
                  value={edit.frequency}
                  onChange={(e) =>
                    update({ frequency: Number(e.target.value) })
                  }
                />
              </Field>
              <Field label="Illustrative budget (USD)">
                <Input
                  type="number"
                  min={0}
                  step="0.01"
                  required
                  value={edit.budget / 100}
                  onChange={(e) =>
                    update({ budget: Math.round(Number(e.target.value) * 100) })
                  }
                />
              </Field>
            </div>
            <h3>Destination accounts</h3>
            <div className="row">
              {accounts.map((a) => (
                <label className="checkbox" key={a.id}>
                  <input
                    type="checkbox"
                    checked={edit.connectionIds.includes(a.id)}
                    onChange={() =>
                      update({
                        connectionIds: edit.connectionIds.includes(a.id)
                          ? edit.connectionIds.filter((id) => id !== a.id)
                          : [...edit.connectionIds, a.id],
                      })
                    }
                  />
                  {a.platform} · {a.status}
                </label>
              ))}
            </div>
            <h3>Formats</h3>
            <div className="row">
              {formats.map((f) => (
                <label className="checkbox" key={f.id}>
                  <input
                    type="checkbox"
                    checked={edit.formats.includes(f.id)}
                    onChange={() =>
                      update({
                        formats: edit.formats.includes(f.id)
                          ? edit.formats.filter((id) => id !== f.id)
                          : [...edit.formats, f.id],
                      })
                    }
                  />
                  {f.name}
                </label>
              ))}
            </div>
            <h3>
              {edit.mode === "Existing media"
                ? "Select existing content"
                : "Content direction and references"}
            </h3>
            {edit.mode === "AI preview" && (
              <div className="stack">
                <Field label="Generation brief">
                  <Textarea
                    required
                    value={edit.prompt ?? ""}
                    onChange={(e) => update({ prompt: e.target.value })}
                    placeholder="Describe the original scenes and message to explore…"
                  />
                </Field>
                <Field label="Campaign model preview">
                  <Select
                    options={[
                      "Studio preview",
                      "Editorial preview",
                      "Motion preview",
                    ]}
                    value={edit.model ?? "Studio preview"}
                    onChange={(e) => update({ model: e.target.value })}
                  />
                </Field>
                <Alert>
                  {Math.max(1, edit.formats.length) * 12} credits for a local
                  concept job · estimated{" "}
                  {money(Math.max(1, edit.formats.length) * 120)} at an
                  illustrative $0.10/credit. Generated concepts require a
                  separate content review.
                </Alert>
              </div>
            )}
            {content.slice(0, 12).map((c) => (
              <label className="checkbox" key={c.id}>
                <input
                  type="checkbox"
                  checked={edit.contentIds.includes(c.id)}
                  onChange={() =>
                    update({
                      contentIds: edit.contentIds.includes(c.id)
                        ? edit.contentIds.filter((id) => id !== c.id)
                        : [...edit.contentIds, c.id],
                    })
                  }
                />
                {c.title} · {c.assetIds.length} asset(s)
              </label>
            ))}
            <Alert>
              Local launch previews at most 20 slots. Recurrence uses the
              selected local calendar date and timezone; ambiguous
              daylight-saving times require a different slot.
            </Alert>
            <Button type="submit">Save campaign</Button>
          </form>
        )}
      </Dialog>
    </>
  );
}
