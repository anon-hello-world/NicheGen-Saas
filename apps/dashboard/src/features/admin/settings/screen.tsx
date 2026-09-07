import { useState } from "react";
import { useDemo } from "@nichegen/demo-data/react";
import { audit, nextId } from "@nichegen/demo-data";
import { plans, liveAvailability } from "@nichegen/product-config";
import {
  PageHeader,
  DataTable,
  Field,
  Select,
  Textarea,
  Button,
  Alert,
  Status,
} from "@nichegen/ui";
export default function AdminSettings() {
  const { data, act } = useDemo();
  const [notice, setNotice] = useState(
    data.preferences.applicationNotice ?? "",
  );
  const [maintenance, setMaintenance] = useState(
    data.preferences.maintenance ?? "off",
  );
  const [reason, setReason] = useState("");
  return (
    <>
      <PageHeader
        title="Application configuration preview."
        description="Inspect plan quotas, availability and maintenance controls without activating providers."
      />
      <section className="card stack">
        <h2>Plan and quota reference</h2>
        <DataTable
          rows={plans}
          columns={[
            { label: "Plan", render: (p) => p.id },
            { label: "Workspaces", render: (p) => p.workspaces },
            { label: "Accounts", render: (p) => p.accounts },
            { label: "Posts", render: (p) => p.posts },
            { label: "AI credits", render: (p) => p.credits },
          ]}
        />
        <p className="note">
          Illustrative shared configuration. Edit a billing account under
          Subscriptions or use Credits for a reasoned allowance adjustment.
        </p>
      </section>
      <div className="grid-2" style={{ marginTop: 24 }}>
        <section className="card stack">
          <h2>Integration availability</h2>
          {Object.entries(liveAvailability).map(([k, v]) => (
            <div className="between" key={k}>
              <span>{k}</span>
              <Status value={v} />
            </div>
          ))}
          <Alert>
            Database, authentication, billing, object storage, acquisition,
            generation and publishing providers are unconfigured. Secret
            configured: No.
          </Alert>
          <p>
            Operator role: Platform admin demo. No live operator directory or
            privileged server session exists.
          </p>
        </section>
        <form
          className="card stack"
          onSubmit={(e) => {
            e.preventDefault();
            act("Application settings preview saved and audited.", (s) => {
              s.preferences.applicationNotice = notice;
              s.preferences.maintenance = maintenance;
              audit(s, "Update application settings", "application", reason);
              if (notice.trim())
                s.records["public-content"].unshift({
                  id: nextId(s, "notice-record"),
                  workspaceId: s.workspaceId,
                  title: "Application notice",
                  status: "published",
                  details: {
                    kind: "notice",
                    body: notice,
                    audience: "Workspace",
                    date: "2026-09-06",
                  },
                  version: 1,
                  history: ["Published through admin settings"],
                });
            });
          }}
        >
          <h2>Local maintenance controls</h2>
          <Field label="Maintenance preview">
            <Select
              value={maintenance}
              options={["off", "read-only preview"]}
              onChange={(e) => setMaintenance(e.target.value)}
            />
          </Field>
          <Field label="Application notice">
            <Textarea
              value={notice}
              onChange={(e) => setNotice(e.target.value)}
            />
          </Field>
          <Field label="Reason">
            <Textarea
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </Field>
          <Button type="submit">Save configuration preview</Button>
        </form>
      </div>
    </>
  );
}
