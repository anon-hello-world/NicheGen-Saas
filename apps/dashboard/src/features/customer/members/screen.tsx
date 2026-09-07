import { useState } from "react";
import { useDemo, useWorkspace, canManage } from "@nichegen/demo-data/react";
import { nextId, type Role } from "@nichegen/demo-data";
import {
  PageHeader,
  DataTable,
  Status,
  Button,
  Dialog,
  Field,
  Input,
  Select,
  Alert,
  Confirm,
} from "@nichegen/ui";
export default function Members() {
  const { data, act } = useDemo();
  const w = useWorkspace();
  const [open, setOpen] = useState(false);
  const [id, setId] = useState("");
  const member = data.members.find((m) => m.id === id);
  return (
    <>
      <PageHeader
        title="Good work, together."
        description="Manage workspace roles and local invitation previews."
        action={
          <Button disabled={!canManage(data)} onClick={() => setOpen(true)}>
            Invite a teammate
          </Button>
        }
      />
      <Alert>
        Owner: billing and workspace control. Admin: workspace management.
        Editor: drafts; publishing needs a separate grant. Viewer: read-only.
        Demo invitations send no email.
      </Alert>
      <DataTable
        rows={data.members.filter((m) => m.workspaceId === w.id)}
        onRow={(m) => setId(m.id)}
        columns={[
          { label: "Name", render: (m) => m.name },
          { label: "Email", render: (m) => m.email },
          { label: "Role", render: (m) => m.role },
          { label: "Status", render: (m) => <Status value={m.status} /> },
        ]}
      />
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Preview a teammate invitation"
      >
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            if (
              act("Demo invitation created. No email sent.", (s) => {
                const email = String(f.get("email")).trim().toLowerCase();
                if (
                  s.members.some(
                    (m) =>
                      m.workspaceId === w.id &&
                      m.email === email &&
                      m.status !== "revoked",
                  )
                )
                  throw Error("This email already belongs to the workspace.");
                s.members.push({
                  id: nextId(s, "member"),
                  workspaceId: w.id,
                  name: String(f.get("name")),
                  email,
                  role: f.get("role") as Role,
                  status: "pending",
                });
              })
            )
              setOpen(false);
          }}
        >
          <Field label="Name">
            <Input name="name" required />
          </Field>
          <Field label="Email">
            <Input name="email" type="email" required />
          </Field>
          <Field label="Role">
            <Select name="role" options={["editor", "viewer", "admin"]} />
          </Field>
          <Button type="submit">Create demo invitation</Button>
        </form>
      </Dialog>
      <Dialog
        open={!!member}
        onClose={() => setId("")}
        title={member?.name ?? "Member"}
      >
        {member && (
          <div className="stack">
            <p>{member.email}</p>
            <Status value={member.status} />
            <Field label="Workspace role">
              <Select
                disabled={!canManage(data) || member.role === "owner"}
                value={member.role}
                options={["owner", "admin", "editor", "viewer"]}
                onChange={(e) =>
                  act(
                    "Role updated. Use Demo controls to preview that role.",
                    (s) => {
                      if (e.target.value === "owner")
                        throw Error(
                          "Ownership transfer is not available in the demo.",
                        );
                      s.members.find((m) => m.id === id)!.role = e.target
                        .value as Role;
                    },
                  )
                }
              />
            </Field>
            {member.role === "owner" ? (
              <Alert>
                The last owner cannot be removed or demoted. Ownership transfer
                requires a verified live workflow.
              </Alert>
            ) : (
              <Confirm
                title="Revoke workspace access?"
                message="This removes access in the local membership preview and preserves the record."
                onConfirm={() =>
                  act("Membership revoked locally.", (s) => {
                    s.members.find((m) => m.id === id)!.status = "revoked";
                  })
                }
              >
                <Button variant="danger" disabled={!canManage(data)}>
                  Revoke access
                </Button>
              </Confirm>
            )}
          </div>
        )}
      </Dialog>
    </>
  );
}
