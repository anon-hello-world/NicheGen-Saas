import { useEffect, useState } from "react";
import { useDemo, useWorkspace, canEdit } from "@nichegen/demo-data/react";
import { nextId, DEMO_NOW } from "@nichegen/demo-data";
import {
  PageHeader,
  Field,
  Input,
  Select,
  Textarea,
  Button,
  DataTable,
  Status,
  Dialog,
  Alert,
} from "@nichegen/ui";
export default function Feedback() {
  const { data, act, notify } = useDemo();
  const w = useWorkspace();
  const [attachment, setAttachment] = useState("");
  const [busy, setBusy] = useState(false);
  const [id, setId] = useState("");
  const ticket = data.tickets.find((t) => t.id === id);
  useEffect(
    () => () => {
      if (attachment) URL.revokeObjectURL(attachment);
    },
    [attachment],
  );
  return (
    <>
      <PageHeader
        title="Help shape what comes next."
        description="Report a bug, suggest an improvement, or ask a question about the demo."
      />
      <div className="grid-2">
        <form
          className="card stack"
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const fields = new FormData(form);
            setBusy(true);
            setTimeout(() => {
              act(
                "Ticket saved to the local admin inbox. No external message sent.",
                (s) => {
                  s.tickets.unshift({
                    id: nextId(s, "ticket"),
                    workspaceId: w.id,
                    title: String(fields.get("title")).trim(),
                    category: String(fields.get("category")),
                    message: String(fields.get("message")).trim(),
                    status: "open",
                    severity: "normal",
                    assignee: "Unassigned",
                    response: "",
                    attachment: attachment
                      ? "Image attachment preview was added; file is session-only."
                      : "",
                    at: DEMO_NOW,
                  });
                },
              );
              setBusy(false);
              form.reset();
              setAttachment("");
            }, 500);
          }}
        >
          <Field label="Category">
            <Select name="category" options={["bug", "feature", "other"]} />
          </Field>
          <Field label="Subject">
            <Input name="title" required maxLength={120} />
          </Field>
          <Field label="Message">
            <Textarea name="message" required minLength={10} maxLength={3000} />
          </Field>
          <Field
            label="Optional screenshot"
            hint="Image up to 5 MB; preview stays in this tab, only an attachment note is saved."
          >
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                if (
                  !file.type.startsWith("image/") ||
                  file.size > 5 * 1024 * 1024
                ) {
                  notify("Choose an image smaller than 5 MB.");
                  e.target.value = "";
                  return;
                }
                setAttachment(URL.createObjectURL(file));
              }}
            />
          </Field>
          {attachment && (
            <>
              <img
                src={attachment}
                alt="Feedback attachment preview"
                style={{ maxHeight: 200, objectFit: "contain" }}
              />
              <Button variant="ghost" onClick={() => setAttachment("")}>
                Remove attachment
              </Button>
            </>
          )}
          <Button type="submit" disabled={busy || !canEdit(data)}>
            {busy ? "Saving demo ticket…" : "Submit demo feedback"}
          </Button>
        </form>
        <section className="card stack">
          <h2>A direct line to the demo inbox.</h2>
          <p>
            Tickets created here appear in Admin → Feedback. An operator can
            update the status and add a local response.
          </p>
          <Alert>
            No email, support request or attachment leaves your browser. Avoid
            entering real personal information in this review.
          </Alert>
        </section>
      </div>
      <div className="section-title">
        <h2>Your tickets</h2>
      </div>
      <DataTable
        rows={data.tickets.filter((t) => t.workspaceId === w.id)}
        onRow={(t) => setId(t.id)}
        columns={[
          { label: "Subject", render: (t) => t.title },
          { label: "Category", render: (t) => t.category },
          { label: "Status", render: (t) => <Status value={t.status} /> },
        ]}
      />
      <Dialog
        open={!!ticket}
        onClose={() => setId("")}
        title={ticket?.title ?? "Ticket"}
      >
        {ticket && (
          <div className="stack">
            <Status value={ticket.status} />
            <p>{ticket.message}</p>
            {ticket.attachment && <small>{ticket.attachment}</small>}
            <h3>Operator response</h3>
            <p>
              {ticket.response ||
                "No response yet. A demo operator can reply from the local admin inbox."}
            </p>
          </div>
        )}
      </Dialog>
    </>
  );
}
