import { nextId, DEMO_NOW, type DemoState } from "@nichegen/demo-data";
export function reserveJob(
  s: DemoState,
  input: {
    title: string;
    kind: string;
    prompt: string;
    model: string;
    quote: number;
  },
) {
  if (!Number.isSafeInteger(input.quote) || input.quote < 0)
    throw Error("A quote must be a non-negative whole number of credits.");
  const billing = s.workspaces.find((w) => w.id === s.workspaceId)!.billingId;
  const subscription = s.subscriptions.find((x) => x.billingId === billing)!;
  const balance = s.ledger
    .filter((l) => l.billingId === billing && l.unit === "credits")
    .reduce((n, l) => n + l.amount, 0);
  if (input.quote > Math.min(subscription.credits, balance))
    throw Error(
      "Not enough illustrative credits. Preview a plan or an admin credit adjustment.",
    );
  const id = nextId(s, "job");
  s.jobs.unshift({
    ...input,
    id,
    workspaceId: s.workspaceId,
    status: "queued",
    cost: 0,
    attempts: 0,
    error: "",
    input: input.prompt,
    output: "",
    startedAt: DEMO_NOW,
  });
  s.ledger.push({
    id: nextId(s, "ledger"),
    workspaceId: s.workspaceId,
    billingId: billing,
    unit: "credits",
    amount: -input.quote,
    kind: "reservation",
    reason: "Demo quote reserved",
    jobId: id,
    at: DEMO_NOW,
  });
  return id;
}
export function finishJob(
  s: DemoState,
  id: string,
  outcome: "success" | "failure" | "canceled",
) {
  const j = s.jobs.find((j) => j.id === id);
  if (!j || ["succeeded", "failed", "canceled"].includes(j.status)) return;
  const reservation = s.ledger.find(
    (l) => l.jobId === id && l.kind === "reservation",
  );
  if (!reservation) return;
  j.status =
    outcome === "success"
      ? "succeeded"
      : outcome === "failure"
        ? "failed"
        : "canceled";
  j.attempts++;
  j.cost = outcome === "canceled" ? 0 : j.quote;
  j.error =
    outcome === "failure"
      ? "Simulated output validation failed. Adjust the input and retry."
      : "";
  j.output = outcome === "success" ? "/media/concept-4.svg" : "";
  s.ledger.push({
    ...reservation,
    id: nextId(s, "ledger"),
    amount: j.quote,
    kind: "release",
    reason: "Release reserved quote exactly once",
  });
  if (outcome === "success")
    s.ledger.push({
      ...reservation,
      id: nextId(s, "ledger"),
      kind: "settlement",
      reason: "Settle successful demo job",
    });
}
