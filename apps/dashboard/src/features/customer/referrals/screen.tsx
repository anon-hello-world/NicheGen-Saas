import { useState } from "react";
import { useDemo, useWorkspace } from "@nichegen/demo-data/react";
import { money } from "@nichegen/product-config";
import {
  PageHeader,
  StatCard,
  Button,
  Input,
  Field,
  DataTable,
  Status,
  Dialog,
  Alert,
  copyText,
} from "@nichegen/ui";
export default function Referrals() {
  const { data, notify } = useDemo();
  const w = useWorkspace();
  const [id, setId] = useState("");
  const rows = data.records.referrals.filter((r) => r.workspaceId === w.id);
  const selected = rows.find((r) => r.id === id);
  const url = `https://example.com/nichegen?ref=${w.id}-demo`;
  return (
    <>
      <PageHeader
        title="Good things are worth sharing."
        description="Explore the referral dashboard and how rewards move from pending to paid."
      />
      <Alert>
        Referral program preview. Terms, eligibility, rewards and payouts are
        illustrative; no live tracking or payout service is connected.
      </Alert>
      <section className="card stack" style={{ marginTop: 20 }}>
        <Field label="Fictional referral link">
          <Input readOnly value={url} />
        </Field>
        <Button onClick={() => copyText(url, notify)}>Copy demo link</Button>
      </section>
      <div className="grid-4" style={{ marginTop: 20 }}>
        <StatCard
          label="Illustrative clicks"
          value={rows.reduce((n, r) => n + Number(r.details.clicks), 0)}
        />
        <StatCard
          label="Conversions"
          value={rows.reduce((n, r) => n + Number(r.details.conversions), 0)}
        />
        <StatCard
          label="Approved rewards"
          value={money(
            rows
              .filter((r) => r.status === "approved")
              .reduce((n, r) => n + Number(r.details.reward), 0),
          )}
        />
        <StatCard
          label="Paid rewards"
          value={money(
            rows
              .filter((r) => r.status === "paid")
              .reduce((n, r) => n + Number(r.details.reward), 0),
          )}
        />
      </div>
      <div className="section-title">
        <h2>Referral activity</h2>
      </div>
      <DataTable
        rows={rows}
        onRow={(r) => setId(r.id)}
        columns={[
          { label: "Referral", render: (r) => r.title },
          { label: "Clicks", render: (r) => r.details.clicks },
          { label: "Reward", render: (r) => money(Number(r.details.reward)) },
          { label: "State", render: (r) => <Status value={r.status} /> },
        ]}
      />
      <section className="card" style={{ marginTop: 20 }}>
        <h2>How the preview works</h2>
        <p>
          Pending rewards await validation. Approved rewards have passed the
          simulated review. Reversed rewards are excluded from payable totals.
          Paid means a local status change, not a money transfer.
        </p>
      </section>
      <Dialog
        open={!!selected}
        onClose={() => setId("")}
        title={selected?.title ?? "Referral"}
      >
        {selected && (
          <div className="stack">
            <Status value={selected.status} />
            <p>{selected.details.terms}</p>
            <p>
              Reward: {money(Number(selected.details.reward))} · payout:{" "}
              {selected.details.payout}
            </p>
            <ul>
              {selected.history.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
        )}
      </Dialog>
    </>
  );
}
