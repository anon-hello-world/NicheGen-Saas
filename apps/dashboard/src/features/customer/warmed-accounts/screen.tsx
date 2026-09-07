import { useState } from "react";
import { Link } from "react-router-dom";
import { useDemo, useWorkspace, canManage } from "@nichegen/demo-data/react";
import { nextId } from "@nichegen/demo-data";
import { money, niches } from "@nichegen/product-config";
import {
  PageHeader,
  Badge,
  Field,
  Select,
  Input,
  Button,
  Check,
  DataTable,
  Status,
  Dialog,
  Alert,
} from "@nichegen/ui";
export default function WarmedAccounts() {
  const { data, act } = useDemo();
  const w = useWorkspace();
  const [quantity, setQuantity] = useState(1);
  const [platform, setPlatform] = useState("Instagram");
  const [country, setCountry] = useState("United States");
  const [niche, setNiche] = useState(w.niche);
  const [id, setId] = useState("");
  const order = data.records.orders.find((o) => o.id === id);
  return (
    <>
      <PageHeader
        eyebrow="MANAGED ACCOUNT PREVIEW"
        title="A little help getting started."
        description="Explore an illustrative managed-account offer and its fulfillment workflow."
      />
      <div className="offer-card card stack">
        <div className="between">
          <Badge tone="orange">Planned · not purchasable</Badge>
          <small>Illustrative pricing</small>
        </div>
        <div>
          <strong style={{ fontSize: 42 }}>{money(6000)}</strong>
          <span> / account / month</span>
          <p className="muted">
            Plus {money(200)} per upload. No activation, payment or
            provisioning.
          </p>
        </div>
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            act("Demo order intent created. No purchase was made.", (s) => {
              const item = {
                id: nextId(s, "order"),
                workspaceId: w.id,
                title: `${platform} · ${country}`,
                status: "requested",
                details: {
                  platform,
                  country,
                  niche,
                  quantity: String(quantity),
                  monthly: "6000",
                  uploadCharge: "200",
                  allowance: "20 uploads",
                  leadTime: "Illustrative 7–14 days",
                  provider: "Not selected",
                  incident: "None",
                  support: "Feedback",
                },
                history: ["Local order intent created; no payment"],
                version: 1,
              };
              s.records.orders.unshift(item);
              setId(item.id);
            });
          }}
        >
          <div className="grid-2">
            <Field label="Platform">
              <Select
                options={["Instagram", "TikTok", "YouTube"]}
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
              />
            </Field>
            <Field label="Country">
              <Select
                options={["United States", "United Kingdom", "Canada"]}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              />
            </Field>
            <Field label="Niche">
              <Select
                options={[...niches]}
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
              />
            </Field>
            <Field label="Quantity">
              <Input
                type="number"
                required
                min="1"
                max="25"
                step="1"
                value={quantity || ""}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
            </Field>
          </div>
          <ul className="check-list">
            {[
              "Account configuration preview",
              "Readiness and incident tracking",
              "Clear upload allowance and support handoff",
            ].map((x) => (
              <li key={x}>
                <Check size={17} />
                {x}
              </li>
            ))}
          </ul>
          <div className="card" style={{ background: "var(--surface-alt)" }}>
            <div className="between">
              <span>Monthly service</span>
              <strong>{money(6000 * Math.max(0, quantity))}</strong>
            </div>
            <div className="between">
              <span>Per upload (separate)</span>
              <strong>{money(200)}</strong>
            </div>
            <small>
              Actual provider, lead time, allowances and terms remain undecided.
            </small>
          </div>
          <Button type="submit" disabled={!canManage(data)}>
            Create demo order intent
          </Button>
        </form>
      </div>
      <div className="section-title">
        <h2>Demo orders</h2>
      </div>
      <DataTable
        rows={data.records.orders.filter((o) => o.workspaceId === w.id)}
        onRow={(o) => setId(o.id)}
        columns={[
          { label: "Order", render: (o) => o.title },
          { label: "Quantity", render: (o) => o.details.quantity },
          {
            label: "Monthly service",
            render: (o) =>
              money(Number(o.details.monthly) * Number(o.details.quantity)),
          },
          { label: "Status", render: (o) => <Status value={o.status} /> },
        ]}
      />
      <Dialog
        open={!!order}
        onClose={() => setId("")}
        title={order?.title ?? "Order"}
      >
        {order && (
          <div className="stack">
            <Status value={order.status} />
            {Object.entries(order.details).map(([key, value]) => (
              <p key={key}>
                <strong>{key}: </strong>
                {value}
              </p>
            ))}
            <Alert>
              Readiness is a demo state and does not indicate a real account has
              been delivered.
            </Alert>
            <Link to="/app/feedback" className="btn btn-secondary">
              Ask about this demo order
            </Link>
            <ul>
              {order.history.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          </div>
        )}
      </Dialog>
    </>
  );
}
