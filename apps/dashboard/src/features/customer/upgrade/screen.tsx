import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useDemo, useWorkspace } from "@nichegen/demo-data/react";
import {
  plans,
  money,
  type Interval,
  type PlanId,
} from "@nichegen/product-config";
import {
  PageHeader,
  Tabs,
  PlanComparison,
  Button,
  Dialog,
  Field,
  Input,
  Alert,
  Badge,
} from "@nichegen/ui";
export default function Upgrade() {
  const { data, act } = useDemo();
  const w = useWorkspace();
  const [params] = useSearchParams();
  const [interval, setInterval] = useState<Interval>(
    params.get("interval") === "annual" ? "annual" : "monthly",
  );
  const [selected, setSelected] = useState<PlanId | null>(
    plans.some((p) => p.id === params.get("plan"))
      ? (params.get("plan") as PlanId)
      : null,
  );
  const [credits, setCredits] = useState(0);
  const subscription = data.subscriptions.find(
    (s) => s.billingId === w.billingId,
  )!;
  const plan = plans.find((p) => p.id === selected);
  return (
    <>
      <PageHeader
        eyebrow="ROOM FOR YOUR NEXT CHAPTER"
        title="Find your creative rhythm."
        description="Illustrative plans shared with the website and admin previews. No checkout or payment occurs."
        action={
          <Link className="btn btn-secondary" to="/app/settings/billing">
            Billing & usage
          </Link>
        }
      />
      <div className="toolbar">
        <Tabs
          value={interval}
          onChange={setInterval}
          items={["monthly", "annual"]}
        />
        <Badge>USD · all amounts are illustrative</Badge>
      </div>
      <PlanComparison
        items={plans.map((p) => ({
          id: p.id,
          amount: money(interval === "annual" ? p.annual / 12 : p.monthly),
          total:
            interval === "annual"
              ? money(p.annual) + " annual total"
              : "Billed monthly · demo",
          description: p.description,
          current: p.id === subscription.plan,
          details: [
            `${p.workspaces} workspaces`,
            `${p.accounts} accounts`,
            `${p.saved} saved references`,
            `${p.posts} posts / month`,
            `${p.storage} GB storage`,
            `${p.credits} optional AI credits`,
            p.support,
          ],
          action: (
            <Button
              variant={p.id === "Growth" ? "primary" : "secondary"}
              onClick={() => setSelected(p.id)}
            >
              Preview {p.id}
            </Button>
          ),
        }))}
      />
      <Alert>
        Planned features stay planned on every tier. Your demo plan changes
        limits and display state only; it does not activate a live capability.
      </Alert>
      <Dialog
        open={Boolean(plan)}
        onClose={() => setSelected(null)}
        title={`${plan?.id ?? ""} order preview`}
        description="This changes the local plan preview. No payment is collected."
      >
        {plan && (
          <div className="stack">
            <div className="between">
              <h2>{plan.id}</h2>
              <strong>
                {money(interval === "annual" ? plan.annual : plan.monthly)} /{" "}
                {interval === "annual" ? "year" : "month"}
              </strong>
            </div>
            <Field label="Optional demo credit add-on (illustrative)">
              <Input
                type="number"
                min={0}
                max={1000}
                step={50}
                value={credits}
                onChange={(e) => setCredits(Number(e.target.value))}
              />
            </Field>
            <p className="note">
              Credits use an illustrative $1 per 10 credits for this order
              preview only. Annual plans preview a monthly grant; final
              allowance policy remains pending.
            </p>
            <p>
              Total preview:{" "}
              {money(
                (interval === "annual" ? plan.annual : plan.monthly) +
                  credits * 10,
              )}
            </p>
            <Button
              disabled={data.role !== "owner"}
              onClick={() => {
                if (
                  act("Demo plan changed. No payment was collected.", (s) => {
                    const sub = s.subscriptions.find(
                      (x) => x.billingId === w.billingId,
                    )!;
                    sub.plan = plan.id;
                    sub.interval = interval;
                    sub.status = "active";
                    sub.credits = plan.credits + credits;
                    s.planState = plan.id === "Free" ? "free" : "paid";
                    const balance = s.ledger
                      .filter(
                        (l) =>
                          l.billingId === w.billingId && l.unit === "credits",
                      )
                      .reduce((a, l) => a + l.amount, 0);
                    s.sequence++;
                    s.ledger.push({
                      id: `ledger-${s.sequence}`,
                      billingId: w.billingId,
                      workspaceId: w.id,
                      unit: "credits",
                      amount: plan.credits + credits - balance,
                      kind: "adjustment",
                      reason: "Plan preview allowance reset",
                      jobId: "",
                      at: "2026-09-06T12:00:00Z",
                    });
                  })
                ) {
                  setSelected(null);
                  setCredits(0);
                }
              }}
            >
              Apply demo plan
            </Button>
            {data.role !== "owner" && (
              <Alert tone="warning">
                Only the demo billing owner can change this plan.
              </Alert>
            )}
          </div>
        )}
      </Dialog>
    </>
  );
}
