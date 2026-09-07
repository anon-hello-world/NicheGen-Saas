import { useState } from "react";
import { Link } from "react-router-dom";
import { useDemo, useWorkspace } from "@nichegen/demo-data/react";
import { plans, money } from "@nichegen/product-config";
import {
  PageHeader,
  StatCard,
  Status,
  Button,
  Confirm,
  Alert,
  DataTable,
  Dialog,
  downloadText,
} from "@nichegen/ui";
export default function Billing() {
  const { data, act, notify } = useDemo();
  const w = useWorkspace();
  const sub = data.subscriptions.find((s) => s.billingId === w.billingId)!;
  const plan = plans.find((p) => p.id === sub.plan)!;
  const [invoice, setInvoice] = useState<number | null>(null);
  const credits = data.ledger
    .filter((l) => l.billingId === w.billingId && l.unit === "credits")
    .reduce((a, l) => a + l.amount, 0);
  const workspaces = data.workspaces.filter((x) => x.billingId === w.billingId);
  const ids = workspaces.map((w) => w.id);
  const invoices = [
    {
      id: "invoice-sep",
      month: "September 2026",
      amount: sub.interval === "annual" ? plan.annual : plan.monthly,
      status: sub.status === "failed payment" ? "failed" : "paid",
    },
    { id: "invoice-aug", month: "August 2026", amount: 4900, status: "paid" },
    { id: "invoice-jul", month: "July 2026", amount: 4900, status: "paid" },
  ];
  return (
    <>
      <PageHeader
        eyebrow="BILLING ACCOUNT / SUNDAY STUDIO"
        title="A clear view of your plan."
        description="One billing account can support multiple workspaces. Prices, invoices and allowances are illustrative."
        action={
          <Link className="btn btn-primary" to="/app/upgrade">
            Compare plans
          </Link>
        }
      />
      <section className="card">
        <div className="between">
          <div>
            <h2>
              {plan.id} · {sub.interval}
            </h2>
            <Status value={sub.status} />
            <p className="note" style={{ marginTop: 12 }}>
              {sub.status === "canceled"
                ? "Canceled in demo; access remains through"
                : "Next renewal / paid-through date:"}{" "}
              {sub.renewal}
              <br />
              Billing account {sub.billingId} ·{" "}
              {workspaces.map((w) => w.name).join(", ")}
            </p>
          </div>
          <div className="stack">
            <strong style={{ fontSize: 28 }}>
              {money(sub.interval === "annual" ? plan.annual : plan.monthly)}{" "}
              <small>/ {sub.interval === "annual" ? "year" : "month"}</small>
            </strong>
            <Button
              variant="secondary"
              onClick={() =>
                notify(
                  "Billing portal preview only. No Lemon Squeezy portal is connected.",
                )
              }
            >
              Preview billing portal
            </Button>
          </div>
        </div>
        <div className="row">
          {sub.status === "canceled" ? (
            <Button
              disabled={data.role !== "owner"}
              onClick={() =>
                act("Subscription resumed in the demo only.", (s) => {
                  s.subscriptions.find((x) => x.id === sub.id)!.status =
                    "active";
                })
              }
            >
              Resume demo subscription
            </Button>
          ) : (
            <Confirm
              title="Preview cancellation?"
              message={`The demo subscription becomes canceled but remains active through ${sub.renewal}. No provider is contacted.`}
              onConfirm={() =>
                act(
                  "Cancellation simulated. Paid-through access remains visible.",
                  (s) => {
                    s.subscriptions.find((x) => x.id === sub.id)!.status =
                      "canceled";
                  },
                )
              }
            >
              <Button variant="secondary" disabled={data.role !== "owner"}>
                Preview cancellation
              </Button>
            </Confirm>
          )}
        </div>
      </section>
      {sub.status === "failed payment" && (
        <Alert tone="error">
          Payment-failed state preview. No actual payment attempt took place.
        </Alert>
      )}
      <div className="grid-4" style={{ marginTop: 22 }}>
        <StatCard
          label="Workspaces"
          value={`${workspaces.length} / ${plan.workspaces}`}
        />
        <StatCard
          label="Connected accounts"
          value={`${data.connections.filter((a) => ids.includes(a.workspaceId) && a.status === "connected").length} / ${plan.accounts}`}
        />
        <StatCard
          label="Posting allowance"
          value={`${data.posts.filter((p) => ids.includes(p.workspaceId) && p.status !== "canceled").length} / ${plan.posts}`}
        />
        <StatCard
          label="Demo credits available"
          value={Math.max(0, Math.min(credits, sub.credits))}
          detail="Reservations and settlements are separate"
        />
      </div>
      <Alert>
        Storage allowance: {plan.storage} GB. Saved reference allowance:{" "}
        {plan.saved}. Annual plans currently preview monthly credit grants;
        production policy is not finalized.
      </Alert>
      <div className="section-title">
        <h2>Illustrative invoice history</h2>
      </div>
      <DataTable
        rows={invoices}
        onRow={(r) => setInvoice(invoices.findIndex((i) => i.id === r.id))}
        columns={[
          { label: "Period", render: (r) => r.month },
          { label: "Amount", render: (r) => money(r.amount) },
          { label: "State", render: (r) => <Status value={r.status} /> },
        ]}
      />
      <div className="section-title">
        <h2>Usage and credit history</h2>
      </div>
      <DataTable
        rows={data.ledger.filter((l) => l.billingId === sub.billingId)}
        columns={[
          { label: "Entry", render: (l) => l.kind },
          {
            label: "Amount",
            render: (l) => `${l.amount > 0 ? "+" : ""}${l.amount} ${l.unit}`,
          },
          { label: "Reason", render: (l) => l.reason },
          { label: "Job", render: (l) => l.jobId || "—" },
        ]}
      />
      <Dialog
        open={invoice !== null}
        onClose={() => setInvoice(null)}
        title="Illustrative invoice"
      >
        {invoice !== null && (
          <div className="stack">
            <h2>{invoices[invoice].month}</h2>
            <Status value={invoices[invoice].status} />
            <p>
              {money(invoices[invoice].amount)} USD · billing account{" "}
              {sub.billingId}
            </p>
            <Alert>
              This is a fictional invoice, not a tax receipt or proof of
              payment.
            </Alert>
            <Button
              onClick={() =>
                downloadText(
                  `${invoices[invoice].id}-demo.txt`,
                  `FICTIONAL DEMO INVOICE\n${invoices[invoice].month}\n${money(invoices[invoice].amount)}\nNo payment was collected.`,
                )
              }
            >
              Download demo text receipt
            </Button>
          </div>
        )}
      </Dialog>
    </>
  );
}
