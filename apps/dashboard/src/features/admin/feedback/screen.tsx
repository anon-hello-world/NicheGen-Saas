import { useState } from "react";
import { useDemo } from "@nichegen/demo-data/react";
import { audit, type Ticket, nextId, DEMO_NOW } from "@nichegen/demo-data";
import {
  PageHeader,
  SearchInput,
  Field,
  Select,
  DataTable,
  Status,
  Dialog,
  Textarea,
  Input,
  Button,
  Alert,
} from "@nichegen/ui";
export default function FeedbackAdmin() {
  const { data, act } = useDemo();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All states");
  const [category, setCategory] = useState("All categories");
  const [draft, setDraft] = useState<Ticket | null>(null);
  return (
    <>
      <PageHeader
        title="Feedback inbox."
        description="Triage the same local tickets created by customer feedback."
      />
      <div className="filter-bar">
        <SearchInput value={q} onChange={setQ} placeholder="Search tickets…" />
        <Field label="Status">
          <Select
            options={[
              "All states",
              "open",
              "in progress",
              "resolved",
              "closed",
            ]}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          />
        </Field>
        <Field label="Category">
          <Select
            options={["All categories", "bug", "feature", "other"]}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </Field>
      </div>
      <DataTable
        rows={data.tickets.filter(
          (t) =>
            `${t.title} ${t.message}`.toLowerCase().includes(q.toLowerCase()) &&
            (status === "All states" || t.status === status) &&
            (category === "All categories" || t.category === category),
        )}
        onRow={(t) => setDraft({ ...t })}
        columns={[
          { label: "Ticket", render: (t) => t.title },
          { label: "Workspace", render: (t) => t.workspaceId },
          { label: "Severity", render: (t) => t.severity },
          { label: "Assignee", render: (t) => t.assignee },
          { label: "Status", render: (t) => <Status value={t.status} /> },
        ]}
      />
      <Dialog
        open={!!draft}
        onClose={() => setDraft(null)}
        title={draft?.title ?? "Ticket"}
      >
        {draft && (
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              if (
                act("Ticket triage and local response saved.", (s) => {
                  Object.assign(
                    s.tickets.find((t) => t.id === draft.id)!,
                    draft,
                  );
                  audit(
                    s,
                    "Triage feedback",
                    draft.id,
                    "Status: " + draft.status + "; assignee: " + draft.assignee,
                  );
                  s.notices.unshift({
                    id: nextId(s, "notice"),
                    workspaceId: draft.workspaceId,
                    title: `Feedback update: ${draft.title}`,
                    type: "feedback",
                    read: false,
                    path: "/app/feedback",
                    at: DEMO_NOW,
                  });
                })
              )
                setDraft(null);
            }}
          >
            <p>{draft.message}</p>
            <small>
              {draft.attachment || "No attachment"} · {draft.at}
            </small>
            <Field label="Severity">
              <Select
                options={["low", "normal", "high", "critical"]}
                value={draft.severity}
                onChange={(e) =>
                  setDraft({ ...draft, severity: e.target.value })
                }
              />
            </Field>
            <Field label="Assignee">
              <Input
                required
                value={draft.assignee}
                onChange={(e) =>
                  setDraft({ ...draft, assignee: e.target.value })
                }
              />
            </Field>
            <Field label="Status">
              <Select
                options={["open", "in progress", "resolved", "closed"]}
                value={draft.status}
                onChange={(e) => setDraft({ ...draft, status: e.target.value })}
              />
            </Field>
            <Field label="Local response draft">
              <Textarea
                value={draft.response}
                onChange={(e) =>
                  setDraft({ ...draft, response: e.target.value })
                }
              />
            </Field>
            <Alert>
              The saved response is visible in the customer ticket detail. No
              email or external support message is sent.
            </Alert>
            <Button type="submit">Save triage and local response</Button>
          </form>
        )}
      </Dialog>
    </>
  );
}
