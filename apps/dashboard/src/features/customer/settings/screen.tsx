import { useState } from "react";
import { Link } from "react-router-dom";
import { useDemo, useWorkspace, canManage } from "@nichegen/demo-data/react";
import {
  PageHeader,
  Field,
  Input,
  Select,
  Button,
  Alert,
  Confirm,
} from "@nichegen/ui";
export default function Settings() {
  const { data, act, reset } = useDemo();
  const w = useWorkspace();
  const [profile, setProfile] = useState({ ...data.preferences });
  const [workspace, setWorkspace] = useState({ ...w });
  return (
    <>
      <PageHeader
        title="Make yourself at home."
        description="Profile preferences and workspace settings stay in this browser."
      />
      <div className="tabs">
        {["Connections", "Members", "Billing", "Developers"].map((x) => (
          <Link
            key={x}
            className="btn btn-secondary"
            to={`/app/settings/${x.toLowerCase()}`}
          >
            {x}
          </Link>
        ))}
      </div>
      <div className="grid-2">
        <form
          className="card stack"
          onSubmit={(e) => {
            e.preventDefault();
            act("Profile preferences saved.", (s) => {
              s.preferences = profile;
            });
          }}
        >
          <h2>Your profile</h2>
          <Field label="Display name">
            <Input
              required
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            />
          </Field>
          <Field label="Email (demo only)">
            <Input
              type="email"
              required
              value={profile.email}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
            />
          </Field>
          <Field label="Notifications">
            <Select
              value={profile.notifications}
              options={["All notices", "Action required only", "None"]}
              onChange={(e) =>
                setProfile({ ...profile, notifications: e.target.value })
              }
            />
          </Field>
          <Field label="Language">
            <Select
              options={["English", "Spanish", "French"]}
              value={profile.language}
              onChange={(e) =>
                setProfile({ ...profile, language: e.target.value })
              }
            />
          </Field>
          <Button type="submit">Save profile</Button>
        </form>
        <form
          className="card stack"
          onSubmit={(e) => {
            e.preventDefault();
            act("Workspace settings saved.", (s) => {
              Object.assign(
                s.workspaces.find((x) => x.id === w.id)!,
                workspace,
              );
            });
          }}
        >
          <h2>Workspace settings</h2>
          <fieldset disabled={!canManage(data)} className="stack">
            <Field label="Workspace name">
              <Input
                required
                value={workspace.name}
                onChange={(e) =>
                  setWorkspace({ ...workspace, name: e.target.value })
                }
              />
            </Field>
            <Field label="Timezone">
              <Select
                options={[
                  "America/Los_Angeles",
                  "America/New_York",
                  "Europe/London",
                  "Asia/Dhaka",
                  "UTC",
                ]}
                value={workspace.timezone}
                onChange={(e) =>
                  setWorkspace({ ...workspace, timezone: e.target.value })
                }
              />
            </Field>
            <Field label="Country">
              <Input
                required
                value={workspace.country}
                onChange={(e) =>
                  setWorkspace({ ...workspace, country: e.target.value })
                }
              />
            </Field>
            <Field label="Primary goal">
              <Input
                value={workspace.goal}
                onChange={(e) =>
                  setWorkspace({ ...workspace, goal: e.target.value })
                }
              />
            </Field>
            <Button type="submit">Save workspace</Button>
          </fieldset>
          <small>Owners and admins manage workspace settings.</small>
        </form>
      </div>
      <section className="card" style={{ marginTop: 24 }}>
        <h2>Your local data</h2>
        <Alert>
          No authentication session, password, API key or uploaded file bytes
          are stored. Reset clears demo edits across customer and admin views.
        </Alert>
        <Confirm
          title="Reset the complete demo?"
          message="This restores the fictional baseline and clears local edits, schedules and uploads."
          onConfirm={reset}
        >
          <Button variant="danger">Reset demo data</Button>
        </Confirm>
      </section>
    </>
  );
}
