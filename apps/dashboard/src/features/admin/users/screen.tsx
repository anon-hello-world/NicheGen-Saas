import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDemo } from "@nichegen/demo-data/react";
import { audit } from "@nichegen/demo-data";
import {
  PageHeader,
  SearchInput,
  Field,
  Select,
  DataTable,
  Status,
  Dialog,
  Textarea,
  Button,
  Alert,
} from "@nichegen/ui";
export default function Users() {
  const { data, act } = useDemo();
  const { id } = useParams();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All states");
  const [reason, setReason] = useState("");
  const user = data.members.find((u) => u.id === id);
  const rows = data.members.filter(
    (u) =>
      `${u.name} ${u.email}`.toLowerCase().includes(q.toLowerCase()) &&
      (status === "All states" || u.status === status),
  );
  return (
    <>
      <PageHeader
        title="Users and access."
        description="Inspect fictional profiles, workspace memberships and account activity."
      />
      <div className="filter-bar">
        <SearchInput value={q} onChange={setQ} placeholder="Search users…" />
        <Field label="Account state">
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={[
              "All states",
              "active",
              "pending",
              "suspended",
              "revoked",
            ]}
          />
        </Field>
      </div>
      <DataTable
        rows={rows}
        onRow={(u) => {
          setReason("");
          navigate("/admin/users/" + u.id);
        }}
        columns={[
          {
            label: "User",
            render: (u) => (
              <>
                <strong>{u.name}</strong>
                <small style={{ display: "block" }}>{u.email}</small>
              </>
            ),
          },
          {
            label: "Workspace",
            render: (u) =>
              data.workspaces.find((w) => w.id === u.workspaceId)?.name,
          },
          { label: "Role", render: (u) => u.role },
          { label: "Status", render: (u) => <Status value={u.status} /> },
        ]}
      />
      {id && !user && (
        <Alert tone="error">
          User not found. Select a current record from the list.
        </Alert>
      )}
      <Dialog
        open={!!user}
        onClose={() => navigate("/admin/users")}
        title={user?.name ?? "User"}
      >
        {user && (
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              if (
                act("Account state updated and audited.", (s) => {
                  const u = s.members.find((u) => u.id === id)!;
                  u.status = u.status === "suspended" ? "active" : "suspended";
                  audit(s, u.status + " user", u.id, reason);
                })
              )
                navigate("/admin/users");
            }}
          >
            <p>
              {user.email} · {user.id}
            </p>
            <Status value={user.status} />
            <h3>Membership</h3>
            <p>
              {data.workspaces.find((w) => w.id === user.workspaceId)?.name} ·{" "}
              {user.role}
            </p>
            <p>
              Activity:{" "}
              {
                data.content.filter((c) => c.workspaceId === user.workspaceId)
                  .length
              }{" "}
              workspace drafts;{" "}
              {
                data.posts.filter((p) => p.workspaceId === user.workspaceId)
                  .length
              }{" "}
              destination records.
            </p>
            <Alert>
              Suspending a workspace owner also displays an access restriction
              in the corresponding customer workspace. This demo has no real
              user sessions or impersonation.
            </Alert>
            <Field label="Reason">
              <Textarea
                required
                minLength={5}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </Field>
            <Button
              type="submit"
              variant={user.status === "suspended" ? "primary" : "danger"}
            >
              {user.status === "suspended"
                ? "Reactivate demo user"
                : "Suspend demo user"}
            </Button>
            <h3>Operational history</h3>
            {data.audit
              .filter((a) => a.target === user.id)
              .map((a) => (
                <p key={a.id}>
                  {a.action} · {a.reason}
                </p>
              ))}
          </form>
        )}
      </Dialog>
    </>
  );
}
