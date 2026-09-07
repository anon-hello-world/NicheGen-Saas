import { useState } from "react";
import { useDemo, useWorkspace, canEdit } from "@nichegen/demo-data/react";
import {
  PageHeader,
  Alert,
  SearchInput,
  Field,
  Select,
  Input,
  DataTable,
  Status,
  Dialog,
  Textarea,
  Button,
} from "@nichegen/ui";
export default function Engagement() {
  const { data, act } = useDemo();
  const w = useWorkspace();
  const [q, setQ] = useState("");
  const [platform, setPlatform] = useState("All platforms");
  const [date, setDate] = useState("2026-09-01");
  const [status, setStatus] = useState("All states");
  const [id, setId] = useState("");
  const [reply, setReply] = useState("");
  const rows = data.records.engagement.filter(
    (r) =>
      r.workspaceId === w.id &&
      `${r.title} ${r.details.comment}`
        .toLowerCase()
        .includes(q.toLowerCase()) &&
      (platform === "All platforms" || r.details.platform === platform) &&
      r.details.date >= date &&
      (status === "All states" || r.status === status),
  );
  const selected = rows.find((r) => r.id === id);
  return (
    <>
      <PageHeader
        title="Keep the conversation thoughtful."
        description="An exploratory preview of interaction triage and reply drafting."
      />
      <Alert>
        Backlog exploration only. Platform access and release scope are
        unverified. Replies remain local drafts and cannot be sent.
      </Alert>
      <div className="filter-bar" style={{ marginTop: 20 }}>
        <SearchInput
          value={q}
          onChange={setQ}
          placeholder="Search interactions…"
        />
        <Field label="Platform">
          <Select
            options={["All platforms", "Instagram", "TikTok", "YouTube"]}
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
          />
        </Field>
        <Field label="Since">
          <Input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </Field>
        <Field label="Status">
          <Select
            options={["All states", "unread", "drafted", "reviewed"]}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          />
        </Field>
      </div>
      <DataTable
        rows={rows}
        onRow={(r) => {
          setId(r.id);
          setReply(r.details.reply);
        }}
        columns={[
          { label: "Comment", render: (r) => r.details.comment },
          {
            label: "Account",
            render: (r) => `${r.details.platform} ${r.details.account}`,
          },
          { label: "Observed views", render: (r) => r.details.views },
          { label: "Status", render: (r) => <Status value={r.status} /> },
        ]}
      />
      <Dialog
        open={!!selected}
        onClose={() => setId("")}
        title="Interaction preview"
      >
        {selected && (
          <div className="stack">
            <h3>{selected.title}</h3>
            <blockquote>{selected.details.comment}</blockquote>
            <p>
              {selected.details.platform} · {selected.details.account} ·{" "}
              {selected.details.date}
            </p>
            <Field label="Local reply draft">
              <Textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                disabled={!canEdit(data)}
              />
            </Field>
            <Button
              disabled={!canEdit(data) || !reply.trim()}
              onClick={() =>
                act("Reply draft saved. Nothing was sent.", (s) => {
                  const r = s.records.engagement.find((r) => r.id === id)!;
                  r.details.reply = reply;
                  r.status = "drafted";
                })
              }
            >
              Save reply draft
            </Button>
            <Button variant="secondary" disabled>
              Live replies unavailable
            </Button>
          </div>
        )}
      </Dialog>
    </>
  );
}
