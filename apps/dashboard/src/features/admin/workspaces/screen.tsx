import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDemo } from "@nichegen/demo-data/react";
import { audit } from "@nichegen/demo-data";
import {
  PageHeader,
  SearchInput,
  DataTable,
  Status,
  Dialog,
  Tabs,
  StatCard,
  Field,
  Select,
  Textarea,
  Button,
  Alert,
} from "@nichegen/ui";
export default function Workspaces() {
  const { data, act } = useDemo();
  const { id } = useParams();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("Overview");
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState("active");
  const w = data.workspaces.find((w) => w.id === id);
  return (
    <>
      <PageHeader
        title="Workspace operations."
        description="Inspect ownership, shared billing, content, accounts and storage references."
      />
      <SearchInput value={q} onChange={setQ} placeholder="Search workspaces…" />
      <DataTable
        rows={data.workspaces.filter((w) =>
          (w.name + " " + w.niche).toLowerCase().includes(q.toLowerCase()),
        )}
        onRow={(w) => {
          setReason("");
          setStatus(w.status);
          navigate("/admin/workspaces/" + w.id);
        }}
        columns={[
          { label: "Workspace", render: (w) => w.name },
          {
            label: "Owner",
            render: (w) =>
              data.members.find(
                (m) => m.workspaceId === w.id && m.role === "owner",
              )?.name,
          },
          {
            label: "Plan",
            render: (w) =>
              data.subscriptions.find((s) => s.billingId === w.billingId)?.plan,
          },
          { label: "State", render: (w) => <Status value={w.status} /> },
        ]}
      />
      {id && !w && <Alert tone="error">Workspace not found.</Alert>}
      <Dialog
        open={!!w}
        onClose={() => navigate("/admin/workspaces")}
        title={w?.name ?? "Workspace"}
        wide
      >
        {w && (
          <div className="stack">
            <Tabs
              items={["Overview", "Content & accounts", "History"]}
              value={tab}
              onChange={setTab}
            />
            {tab === "Overview" ? (
              <>
                <div className="grid-3">
                  <StatCard
                    label="Content"
                    value={
                      data.content.filter((c) => c.workspaceId === w.id).length
                    }
                  />
                  <StatCard
                    label="Accounts"
                    value={
                      data.connections.filter((c) => c.workspaceId === w.id)
                        .length
                    }
                  />
                  <StatCard
                    label="Asset metadata size"
                    value={`${(data.assets.filter((a) => a.workspaceId === w.id).reduce((n, a) => n + a.bytes, 0) / 1024).toFixed(1)} KB`}
                  />
                </div>
                <p>
                  {w.niche} · {w.timezone} · billing {w.billingId}
                </p>
                <p>{w.brand.products}</p>
                <form
                  className="stack"
                  onSubmit={(e) => {
                    e.preventDefault();
                    act("Workspace state updated.", (s) => {
                      s.workspaces.find((x) => x.id === w.id)!.status = status;
                      audit(s, "Workspace " + status, w.id, reason);
                    });
                  }}
                >
                  <Field label="Workspace state">
                    <Select
                      value={status}
                      options={["active", "restricted", "archived"]}
                      onChange={(e) => setStatus(e.target.value)}
                    />
                  </Field>
                  <Field label="Reason">
                    <Textarea
                      required
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                    />
                  </Field>
                  <Button type="submit">Apply local state</Button>
                </form>
              </>
            ) : tab === "Content & accounts" ? (
              <>
                <DataTable
                  rows={data.content.filter((c) => c.workspaceId === w.id)}
                  columns={[
                    { label: "Content", render: (c) => c.title },
                    { label: "Revision", render: (c) => c.revision },
                    {
                      label: "State",
                      render: (c) => <Status value={c.status} />,
                    },
                  ]}
                />
                <DataTable
                  rows={data.connections.filter((c) => c.workspaceId === w.id)}
                  columns={[
                    {
                      label: "Account",
                      render: (c) => `${c.platform} ${c.name}`,
                    },
                    {
                      label: "State",
                      render: (c) => <Status value={c.status} />,
                    },
                  ]}
                />
              </>
            ) : (
              <div>
                {data.audit
                  .filter((a) => a.target === w.id)
                  .map((a) => (
                    <p key={a.id}>
                      {a.action} · {a.reason}
                    </p>
                  ))}
                <small>Only local operational changes are shown.</small>
              </div>
            )}
          </div>
        )}
      </Dialog>
    </>
  );
}
