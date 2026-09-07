import { useState } from "react";
import { useDemo, useWorkspace, canManage } from "@nichegen/demo-data/react";
import { type Connection, nextId, DEMO_NOW } from "@nichegen/demo-data";
import {
  PageHeader,
  Status,
  Button,
  Dialog,
  Field,
  Input,
  Select,
  Confirm,
  Alert,
  LinkIcon,
} from "@nichegen/ui";
export default function Connections() {
  const { data, act } = useDemo();
  const w = useWorkspace();
  const [id, setId] = useState("");
  const selected = data.connections.find((c) => c.id === id);
  const update = (c: Connection, status: string) =>
    act(`Connection ${status} in the demo.`, (s) => {
      const a = s.connections.find((a) => a.id === c.id)!;
      a.status = status;
      a.eligible = status === "connected";
      s.notices.unshift({
        id: nextId(s, "notice"),
        workspaceId: w.id,
        type: "account",
        title: `${a.platform} connection ${status}`,
        read: false,
        path: "/app/settings/connections",
        at: DEMO_NOW,
      });
    });
  return (
    <>
      <PageHeader
        title="Your social accounts."
        description="One workspace, a clear view of every destination and its publishing permissions."
      />
      <Alert>
        Connections are simulated. No OAuth, credentials or platform requests
        are used. Live eligibility and scopes require verification.
      </Alert>
      <div className="grid-3" style={{ marginTop: 24 }}>
        {data.connections
          .filter((c) => c.workspaceId === w.id)
          .map((c) => (
            <section className="card stack" key={c.id}>
              <div className="between">
                <LinkIcon />
                <Status value={c.status} />
              </div>
              <h2>{c.platform}</h2>
              <p>{c.name}</p>
              <p className="note">{c.scopes}</p>
              <small>Expires: {c.expiresAt.slice(0, 10)}</small>
              <Button variant="secondary" onClick={() => setId(c.id)}>
                Inspect connection
              </Button>
            </section>
          ))}
      </div>
      <Dialog
        open={!!selected}
        onClose={() => setId("")}
        title={`${selected?.platform ?? "Social"} connection`}
      >
        {selected && (
          <div className="stack">
            <Status value={selected.status} />
            <Field label="Demo account label">
              <Input
                disabled={!canManage(data)}
                defaultValue={selected.name}
                onBlur={(e) => {
                  if (e.target.value.trim())
                    act("Account label updated.", (s) => {
                      s.connections.find((c) => c.id === id)!.name =
                        e.target.value;
                    });
                }}
              />
            </Field>
            <p>Requested scope: {selected.scopes}</p>
            <Alert>
              {selected.platform === "Instagram"
                ? "Preview requires an eligible professional account and authorized publishing access."
                : selected.platform === "TikTok"
                  ? "Creator privacy, disclosure, duration and publishing consent must be reviewed for each post."
                  : "Review channel authorization, title, audience and visibility before upload."}
            </Alert>
            <Field label="Simulated connection state">
              <Select
                disabled={!canManage(data)}
                value={selected.status}
                options={[
                  "connected",
                  "expired",
                  "disconnected",
                  "missing scopes",
                  "rate limited",
                ]}
                onChange={(e) => update(selected, e.target.value)}
              />
            </Field>
            <Button
              disabled={!canManage(data)}
              onClick={() => update(selected, "connected")}
            >
              {selected.status === "expired"
                ? "Simulate reconnect"
                : "Simulate eligible connection"}
            </Button>
            <Confirm
              title="Disconnect this demo account?"
              message="Scheduled posts remain inspectable, but new scheduling to this account is blocked until it is reconnected."
              onConfirm={() => update(selected, "disconnected")}
            >
              <Button variant="danger" disabled={!canManage(data)}>
                Disconnect
              </Button>
            </Confirm>
            <small>
              Owners and admins can manage account access. No password or token
              is requested.
            </small>
          </div>
        )}
      </Dialog>
    </>
  );
}
