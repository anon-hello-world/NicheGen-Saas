import { useState } from "react";
import { useDemo } from "@nichegen/demo-data/react";
import {
  audit,
  setPostStatus,
  type PostStatus,
  DEMO_NOW,
} from "@nichegen/demo-data";
import {
  PageHeader,
  DataTable,
  Status,
  Dialog,
  Field,
  Select,
  Textarea,
  Button,
  Alert,
  SearchInput,
} from "@nichegen/ui";
export default function Publishing() {
  const { data, act } = useDemo();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All states");
  const [id, setId] = useState("");
  const [reason, setReason] = useState("");
  const [outcome, setOutcome] = useState("still uncertain");
  const p = data.posts.find((p) => p.id === id);
  const paused = data.preferences.publishingPaused === "yes";
  const change = (state: PostStatus) => {
    if (p)
      act("Destination recovery simulated and audited.", (s) => {
        setPostStatus(s, p.id, state);
        audit(s, "Publishing recovery: " + state, p.id, reason);
      });
  };
  return (
    <>
      <PageHeader
        title="Destination queue and recovery."
        description="Every destination has an independent approved revision and external outcome."
        action={
          <Button
            variant={paused ? "primary" : "secondary"}
            onClick={() =>
              act("Queue pause preview changed.", (s) => {
                s.preferences.publishingPaused = paused ? "no" : "yes";
                audit(
                  s,
                  paused ? "Resume queue preview" : "Pause queue preview",
                  "publishing",
                  "Operator toggled global demo dispatch state",
                );
              })
            }
          >
            {paused ? "Resume demo queue" : "Pause demo queue"}
          </Button>
        }
      />
      <Alert>
        {paused
          ? "Demo dispatch is paused. Scheduling records remain visible."
          : "No live dispatcher is running. Queue operations only change local records."}{" "}
        {data.connections.filter((c) => c.status === "expired").length}{" "}
        connections are expired.
      </Alert>
      <div className="filter-bar" style={{ marginTop: 20 }}>
        <SearchInput
          value={q}
          onChange={setQ}
          placeholder="Search content, account or workspace…"
        />
        <Field label="Destination status">
          <Select
            value={status}
            options={[
              "All states",
              "scheduled",
              "validating",
              "submitting",
              "processing",
              "published",
              "uncertain",
              "retryable failure",
              "reconnect required",
              "canceled",
            ]}
            onChange={(e) => setStatus(e.target.value)}
          />
        </Field>
      </div>
      <DataTable
        rows={data.posts.filter(
          (p) =>
            (status === "All states" || p.status === status) &&
            `${p.workspaceId} ${p.connectionId} ${data.content.find((c) => c.id === p.contentId)?.title}`
              .toLowerCase()
              .includes(q.toLowerCase()),
        )}
        onRow={(p) => {
          setId(p.id);
          setReason("");
          setOutcome("still uncertain");
        }}
        columns={[
          {
            label: "Content",
            render: (p) =>
              data.content.find((c) => c.id === p.contentId)?.title,
          },
          {
            label: "Destination",
            render: (p) =>
              data.connections.find((c) => c.id === p.connectionId)?.platform,
          },
          { label: "Approved revision", render: (p) => p.approvedRevision },
          { label: "Scheduled UTC", render: (p) => p.at },
          { label: "State", render: (p) => <Status value={p.status} /> },
        ]}
      />
      <Dialog
        open={!!p}
        onClose={() => setId("")}
        title="Destination recovery"
        wide
      >
        {p && (
          <div className="grid-2">
            <div className="stack">
              <Status value={p.status} />
              <p>
                {p.id} · {p.workspaceId}
                <br />
                External ID: {p.externalId ?? "No external confirmation"}
                <br />
                Approved revision: {p.approvedRevision}
              </p>
              <p style={{ whiteSpace: "pre-wrap" }}>{p.approvedCaption}</p>
              <p>Assets: {p.approvedAssetIds.join(", ")}</p>
              <h3>Platform settings snapshot</h3>
              {Object.entries(p.settings).map(([k, v]) => (
                <p key={k}>
                  {k}: {v}
                </p>
              ))}
              <h3>Attempt history</h3>
              {p.attempts.map((a, i) => (
                <p key={i}>
                  {a.at} · {a.result}
                </p>
              ))}
            </div>
            <div className="stack">
              <Alert>
                A timeout after submission is uncertain. Reconcile before
                retrying; a published terminal record cannot move backward.
              </Alert>
              <Field label="Recovery reason">
                <Textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  required
                />
              </Field>
              {p.status === "uncertain" ? (
                <>
                  <Field label="Simulated reconciliation evidence">
                    <Select
                      options={[
                        "still uncertain",
                        "demo publication confirmed",
                        "demo absence confirmed",
                      ]}
                      value={outcome}
                      onChange={(e) => setOutcome(e.target.value)}
                    />
                  </Field>
                  <Button
                    disabled={!reason.trim()}
                    onClick={() => {
                      if (outcome === "still uncertain")
                        act(
                          "Reconciliation remains uncertain; no retry queued.",
                          (s) => {
                            s.posts
                              .find((x) => x.id === p.id)!
                              .attempts.push({
                                at: DEMO_NOW,
                                result:
                                  "Reconciliation still uncertain · " + reason,
                              });
                            audit(
                              s,
                              "Reconcile uncertain destination",
                              p.id,
                              reason,
                            );
                          },
                        );
                      else
                        change(
                          outcome === "demo publication confirmed"
                            ? "published"
                            : "retryable failure",
                        );
                    }}
                  >
                    Simulate reconciliation
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    disabled={
                      !reason.trim() ||
                      p.status !== "retryable failure" ||
                      paused
                    }
                    onClick={() =>
                      act("Eligible retry scheduled locally.", (s) => {
                        const c = s.connections.find(
                          (c) => c.id === p.connectionId,
                        );
                        if (!c?.eligible || c.status !== "connected")
                          throw Error(
                            "Reconnect the eligible account before retrying.",
                          );
                        setPostStatus(s, p.id, "scheduled");
                        audit(s, "Retry reconciled destination", p.id, reason);
                      })
                    }
                  >
                    Queue reconciled retry
                  </Button>
                  <Button
                    variant="danger"
                    disabled={
                      !reason.trim() ||
                      ["published", "canceled"].includes(p.status)
                    }
                    onClick={() => change("canceled")}
                  >
                    Cancel this destination
                  </Button>
                </>
              )}
              <Button variant="secondary" disabled>
                Live publication unavailable
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}
