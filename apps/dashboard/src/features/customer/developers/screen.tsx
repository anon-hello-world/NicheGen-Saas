import { useState } from "react";
import { useDemo, useWorkspace, canManage } from "@nichegen/demo-data/react";
import { marketingUrl } from "@nichegen/product-config";
import { nextId } from "@nichegen/demo-data";
import {
  PageHeader,
  Alert,
  DataTable,
  Status,
  Button,
  Dialog,
  Field,
  Input,
  Confirm,
} from "@nichegen/ui";
export default function Developers() {
  const { data, act } = useDemo();
  const w = useWorkspace();
  const [open, setOpen] = useState(false);
  const [id, setId] = useState("");
  const rows = data.records.developers.filter((r) => r.workspaceId === w.id);
  const record = rows.find((r) => r.id === id);
  return (
    <>
      <PageHeader
        title="Build around your workflow."
        description="Preview scoped developer access, usage and revocation."
        action={
          <Button disabled={!canManage(data)} onClick={() => setOpen(true)}>
            Create demo client
          </Button>
        }
      />
      <Alert>
        REST and MCP integrations are planned. Only masked identifiers are
        shown. No usable key is generated, stored or accepted.
      </Alert>
      <DataTable
        rows={rows}
        onRow={(r) => setId(r.id)}
        columns={[
          { label: "Client", render: (r) => r.title },
          {
            label: "Identifier",
            render: (r) => <code>{r.details.masked}</code>,
          },
          { label: "Scopes", render: (r) => r.details.scopes },
          { label: "Status", render: (r) => <Status value={r.status} /> },
        ]}
      />
      <section className="card stack" style={{ marginTop: 24 }}>
        <h2>Integration outline</h2>
        <a className="text-link" href={`${marketingUrl}/docs/developer-access`}>
          Read the developer access guide →
        </a>
        <p>
          A future client will act within an explicit workspace and a restricted
          set of scopes. Usage, revocation and audit history should remain
          inspectable.
        </p>
        <code>GET /v1/content — planned, not an active endpoint</code>
        <code>MCP list_content — planned, not an installed server</code>
        <small>
          Future server-side authorization must protect every operation. This
          role preview is not a security boundary.
        </small>
      </section>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Create a masked demo client"
      >
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const scopes = f.getAll("scope").map(String);
            if (!scopes.length) return;
            if (
              act("Masked client metadata created. No API key exists.", (s) => {
                s.records.developers.push({
                  id: nextId(s, "client"),
                  workspaceId: w.id,
                  title: String(f.get("name")),
                  status: "active",
                  details: {
                    masked: "demo_••••_metadata",
                    scopes: scopes.join(", "),
                    usage: "0 requests",
                    transport: "Not configured",
                  },
                  version: 1,
                  history: ["Created masked demo metadata"],
                });
              })
            )
              setOpen(false);
          }}
        >
          <Field label="Client name">
            <Input name="name" required />
          </Field>
          {["content:read", "posts:read", "content:write"].map((scope) => (
            <label className="row" key={scope}>
              <input
                type="checkbox"
                name="scope"
                value={scope}
                defaultChecked={scope === "content:read"}
              />
              {scope}
            </label>
          ))}
          <small>Select at least one scope.</small>
          <Button type="submit">Create masked metadata</Button>
        </form>
      </Dialog>
      <Dialog
        open={!!record}
        onClose={() => setId("")}
        title={record?.title ?? "Client"}
      >
        {record && (
          <div className="stack">
            <code>{record.details.masked}</code>
            <p>{record.details.scopes}</p>
            <p>{record.details.usage}</p>
            <Status value={record.status} />
            <Confirm
              title="Revoke demo client?"
              message="The local client metadata is marked revoked. No external credential exists."
              onConfirm={() =>
                act("Demo client revoked.", (s) => {
                  s.records.developers.find((r) => r.id === id)!.status =
                    "revoked";
                })
              }
            >
              <Button
                variant="danger"
                disabled={!canManage(data) || record.status === "revoked"}
              >
                Revoke client
              </Button>
            </Confirm>
          </div>
        )}
      </Dialog>
    </>
  );
}
