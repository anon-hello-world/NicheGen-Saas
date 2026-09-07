import { useState } from "react";
import { useDemo } from "@nichegen/demo-data/react";
import { audit, nextId, DEMO_NOW } from "@nichegen/demo-data";
import {
  PageHeader,
  Field,
  Select,
  Input,
  Textarea,
  Button,
  Dialog,
  DataTable,
  StatCard,
  Alert,
} from "@nichegen/ui";
export default function Credits() {
  const { data, act } = useDemo();
  const [workspace, setWorkspace] = useState("All workspaces");
  const [kind, setKind] = useState("All entries");
  const [open, setOpen] = useState(false);
  const [id, setId] = useState("");
  const selected = data.ledger.find((l) => l.id === id);
  const rows = data.ledger.filter(
    (l) =>
      (workspace === "All workspaces" || l.workspaceId === workspace) &&
      (kind === "All entries" || l.kind === kind),
  );
  return (
    <>
      <PageHeader
        title="Credits, with a paper trail."
        description="Grants, reservations, settlements and releases stay distinct and traceable."
        action={<Button onClick={() => setOpen(true)}>Adjust credits</Button>}
      />
      <div className="grid-3">
        <StatCard
          label="Billing balance · b1"
          value={data.ledger
            .filter((l) => l.billingId === "b1")
            .reduce((n, l) => n + l.amount, 0)}
        />
        <StatCard
          label="Reserved credits"
          value={
            -data.ledger
              .filter((l) => l.kind === "reservation" || l.kind === "release")
              .reduce((n, l) => n + l.amount, 0)
          }
        />
        <StatCard
          label="Settled usage"
          value={
            -data.ledger
              .filter((l) => l.kind === "settlement")
              .reduce((n, l) => n + l.amount, 0)
          }
        />
      </div>
      <div className="filter-bar" style={{ marginTop: 20 }}>
        <Field label="Workspace">
          <Select
            options={[
              "All workspaces",
              ...data.workspaces.map((w) => ({ value: w.id, label: w.name })),
            ]}
            value={workspace}
            onChange={(e) => setWorkspace(e.target.value)}
          />
        </Field>
        <Field label="Entry kind">
          <Select
            options={[
              "All entries",
              "grant",
              "reservation",
              "settlement",
              "release",
              "adjustment",
            ]}
            value={kind}
            onChange={(e) => setKind(e.target.value)}
          />
        </Field>
      </div>
      <DataTable
        rows={rows}
        onRow={(l) => setId(l.id)}
        columns={[
          { label: "Entry", render: (l) => l.kind },
          {
            label: "Amount",
            render: (l) => `${l.amount > 0 ? "+" : ""}${l.amount}`,
          },
          { label: "Workspace", render: (l) => l.workspaceId },
          { label: "Reason", render: (l) => l.reason },
          { label: "Job", render: (l) => l.jobId || "—" },
        ]}
      />
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Signed credit adjustment"
      >
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            if (
              act("Credit adjustment recorded and audited.", (s) => {
                const amount = Number(f.get("amount"));
                if (!Number.isInteger(amount) || amount === 0)
                  throw Error(
                    "Enter a non-zero whole-number credit adjustment.",
                  );
                const w = s.workspaces.find(
                  (w) => w.id === f.get("workspace"),
                )!;
                const sub = s.subscriptions.find(
                  (x) => x.billingId === w.billingId,
                )!;
                const balance = s.ledger
                  .filter((l) => l.billingId === w.billingId)
                  .reduce((n, l) => n + l.amount, 0);
                if (balance + amount < 0)
                  throw Error(
                    "The adjustment cannot make the balance negative.",
                  );
                s.ledger.unshift({
                  id: nextId(s, "ledger"),
                  billingId: w.billingId,
                  workspaceId: w.id,
                  unit: "credits",
                  amount,
                  kind: "adjustment",
                  reason: String(f.get("reason")),
                  jobId: "",
                  at: DEMO_NOW,
                });
                sub.credits += amount;
                audit(
                  s,
                  "Adjust credits",
                  w.billingId,
                  String(f.get("reason")),
                );
              })
            )
              setOpen(false);
          }}
        >
          <Field label="Workspace">
            <Select
              name="workspace"
              options={data.workspaces.map((w) => ({
                value: w.id,
                label: w.name,
              }))}
            />
          </Field>
          <Field
            label="Signed credits"
            hint="Positive to grant; negative to debit."
          >
            <Input name="amount" required type="number" step="1" />
          </Field>
          <Field label="Reason">
            <Textarea name="reason" required minLength={5} />
          </Field>
          <Alert>
            Adjustments affect the shared billing account. Provider cost history
            is preserved.
          </Alert>
          <Button type="submit">Record local adjustment</Button>
        </form>
      </Dialog>
      <Dialog open={!!selected} onClose={() => setId("")} title="Ledger entry">
        {selected && (
          <div className="stack">
            {Object.entries(selected).map(([k, v]) => (
              <p key={k}>
                <strong>{k}: </strong>
                {v || "—"}
              </p>
            ))}
          </div>
        )}
      </Dialog>
    </>
  );
}
