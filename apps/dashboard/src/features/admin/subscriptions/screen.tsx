import { useState } from "react";
import { useDemo } from "@nichegen/demo-data/react";
import { audit, type Subscription } from "@nichegen/demo-data";
import {
  plans,
  type PlanId,
  type Interval,
  money,
} from "@nichegen/product-config";
import {
  PageHeader,
  Field,
  Select,
  Input,
  Textarea,
  DataTable,
  Status,
  Dialog,
  Button,
  Alert,
} from "@nichegen/ui";
export default function Subscriptions() {
  const { data, act } = useDemo();
  const [plan, setPlan] = useState("All plans");
  const [status, setStatus] = useState("All states");
  const [draft, setDraft] = useState<Subscription | null>(null);
  const [reason, setReason] = useState("");
  return (
    <>
      <PageHeader
        title="Subscriptions and billing accounts."
        description="A subscription belongs to a billing account, which may contain more than one workspace."
      />
      <div className="filter-bar">
        <Field label="Plan">
          <Select
            value={plan}
            options={["All plans", ...plans.map((p) => p.id)]}
            onChange={(e) => setPlan(e.target.value)}
          />
        </Field>
        <Field label="Status">
          <Select
            value={status}
            options={[
              "All states",
              "active",
              "canceled",
              "failed payment",
              "expired",
              "trial",
            ]}
            onChange={(e) => setStatus(e.target.value)}
          />
        </Field>
      </div>
      <DataTable
        rows={data.subscriptions.filter(
          (s) =>
            (plan === "All plans" || s.plan === plan) &&
            (status === "All states" || s.status === status),
        )}
        onRow={(s) => {
          setDraft({ ...s });
          setReason("");
        }}
        columns={[
          { label: "Billing account", render: (s) => s.billingId },
          { label: "Plan", render: (s) => s.plan + " · " + s.interval },
          { label: "Renewal / paid through", render: (s) => s.renewal },
          { label: "Status", render: (s) => <Status value={s.status} /> },
        ]}
      />
      <Dialog
        open={!!draft}
        onClose={() => setDraft(null)}
        title="Subscription adjustment preview"
      >
        {draft && (
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              if (
                act(
                  "Subscription preview updated across its workspaces.",
                  (s) => {
                    Object.assign(
                      s.subscriptions.find((x) => x.id === draft.id)!,
                      draft,
                    );
                    audit(s, "Adjust subscription", draft.id, reason);
                  },
                )
              )
                setDraft(null);
            }}
          >
            <p>
              Billing account {draft.billingId}:{" "}
              {data.workspaces
                .filter((w) => w.billingId === draft.billingId)
                .map((w) => w.name)
                .join(", ")}
            </p>
            <Field label="Plan">
              <Select
                value={draft.plan}
                options={plans.map((p) => p.id)}
                onChange={(e) =>
                  setDraft({ ...draft, plan: e.target.value as PlanId })
                }
              />
            </Field>
            <Field label="Interval">
              <Select
                options={["monthly", "annual"]}
                value={draft.interval}
                onChange={(e) =>
                  setDraft({ ...draft, interval: e.target.value as Interval })
                }
              />
            </Field>
            <Field label="Status">
              <Select
                options={[
                  "active",
                  "canceled",
                  "failed payment",
                  "expired",
                  "trial",
                ]}
                value={draft.status}
                onChange={(e) => setDraft({ ...draft, status: e.target.value })}
              />
            </Field>
            <Field label="Renewal / paid-through date">
              <Input
                required
                type="date"
                value={draft.renewal}
                onChange={(e) =>
                  setDraft({ ...draft, renewal: e.target.value })
                }
              />
            </Field>
            <Alert>
              Illustrative amount:{" "}
              {money(plans.find((p) => p.id === draft.plan)![draft.interval])}.
              No checkout, refund or billing provider is contacted. Credit
              grants are adjusted separately in the ledger.
            </Alert>
            <Field label="Adjustment reason">
              <Textarea
                required
                minLength={5}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </Field>
            <Button type="submit">Apply demo adjustment</Button>
          </form>
        )}
      </Dialog>
    </>
  );
}
