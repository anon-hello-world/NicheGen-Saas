import { useState } from "react";
import { useDemo } from "@nichegen/demo-data/react";
import { audit, DEMO_NOW } from "@nichegen/demo-data";
import { finishJob, reserveJob } from "../../../shared/ai-jobs/job-contract";
import {
  PageHeader,
  Tabs,
  Field,
  Select,
  SearchInput,
  DataTable,
  Status,
  Dialog,
  Textarea,
  Button,
  Media,
  Alert,
} from "@nichegen/ui";
export default function Jobs() {
  const { data, act } = useDemo();
  const [kind, setKind] = useState("All jobs");
  const [status, setStatus] = useState("All states");
  const [q, setQ] = useState("");
  const [id, setId] = useState("");
  const [reason, setReason] = useState("");
  const j = data.jobs.find((j) => j.id === id);
  const rows = data.jobs.filter(
    (j) =>
      (kind === "All jobs" || j.kind === kind) &&
      (status === "All states" || j.status === status) &&
      `${j.title} ${j.id} ${j.workspaceId}`
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  return (
    <>
      <PageHeader
        title="Jobs and recovery."
        description="Inspect lifecycle, attempts, quotes, actual cost and input/output references."
      />
      <Tabs
        value={kind}
        onChange={setKind}
        items={["All jobs", "ingestion", "generation", "render", "publishing"]}
      />
      <div className="filter-bar">
        <SearchInput
          value={q}
          onChange={setQ}
          placeholder="Search jobs or workspace ID…"
        />
        <Field label="State">
          <Select
            options={[
              "All states",
              "queued",
              "running",
              "succeeded",
              "failed",
              "canceled",
              "uncertain",
            ]}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          />
        </Field>
      </div>
      <DataTable
        rows={rows}
        onRow={(j) => {
          setId(j.id);
          setReason("");
        }}
        columns={[
          { label: "Job", render: (j) => j.title },
          { label: "Kind", render: (j) => j.kind },
          { label: "Attempts", render: (j) => j.attempts },
          {
            label: "Quote / cost",
            render: (j) => `${j.quote} / ${j.cost} credits`,
          },
          { label: "State", render: (j) => <Status value={j.status} /> },
        ]}
      />
      <Dialog open={!!j} onClose={() => setId("")} title={j?.title ?? "Job"}>
        {j && (
          <div className="stack">
            <Status value={j.status} />
            <p>
              {j.id} · {j.workspaceId} · {j.model}
            </p>
            <p>
              Started: {j.startedAt}
              <br />
              Attempts: {j.attempts}
              <br />
              Quote: {j.quote} · recorded cost: {j.cost}
            </p>
            <Field label="Input / prompt">
              <Textarea readOnly value={j.input + "\n" + j.prompt} />
            </Field>
            {j.output.startsWith("/media/") ? (
              <Media src={j.output} alt="Bundled demonstration output" />
            ) : (
              <p>Output: {j.output || "Unavailable"}</p>
            )}
            {j.error && <Alert tone="error">{j.error}</Alert>}
            <Field label="Recovery reason">
              <Textarea
                required
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </Field>
            <div className="row">
              <Button
                variant="secondary"
                disabled={
                  !reason.trim() || !["failed", "canceled"].includes(j.status)
                }
                onClick={() =>
                  act(
                    "New retry queued locally; previous attempt remains inspectable.",
                    (s) => {
                      if (j.kind === "publishing")
                        throw Error(
                          "Use Publishing reconciliation before retrying a destination.",
                        );
                      const previous = s.workspaceId;
                      s.workspaceId = j.workspaceId;
                      reserveJob(s, {
                        title: j.title + " · retry",
                        kind: j.kind,
                        prompt: j.prompt,
                        model: j.model,
                        quote: j.quote,
                      });
                      s.workspaceId = previous;
                      audit(s, "Queue job retry", j.id, reason);
                    },
                  )
                }
              >
                Simulate retry
              </Button>
              <Button
                variant="danger"
                disabled={
                  !reason.trim() || !["queued", "running"].includes(j.status)
                }
                onClick={() =>
                  act("Job canceled locally.", (s) => {
                    if (
                      s.ledger.some(
                        (l) => l.jobId === j.id && l.kind === "reservation",
                      )
                    )
                      finishJob(s, j.id, "canceled");
                    else s.jobs.find((x) => x.id === j.id)!.status = "canceled";
                    audit(s, "Cancel job", j.id, reason);
                  })
                }
              >
                Cancel job
              </Button>
              <Button
                disabled={
                  !reason.trim() || !["queued", "running"].includes(j.status)
                }
                onClick={() =>
                  act("Job completion simulated.", (s) => {
                    if (
                      s.ledger.some(
                        (l) => l.jobId === j.id && l.kind === "reservation",
                      )
                    )
                      finishJob(s, j.id, "success");
                    else {
                      const x = s.jobs.find((x) => x.id === j.id)!;
                      x.status = "succeeded";
                      x.attempts++;
                      x.startedAt = DEMO_NOW;
                    }
                    audit(s, "Complete demo job", j.id, reason);
                  })
                }
              >
                Simulate completion
              </Button>
            </div>
            <Alert>
              Uncertain publishing jobs require reconciliation in Publishing.
              Retrying creates a new reservation; prior provider cost is
              retained.
            </Alert>
          </div>
        )}
      </Dialog>
    </>
  );
}
