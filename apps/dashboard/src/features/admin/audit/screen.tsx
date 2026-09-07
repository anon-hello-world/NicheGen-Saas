import { useState } from "react";
import { useDemo } from "@nichegen/demo-data/react";
import {
  PageHeader,
  SearchInput,
  Field,
  Input,
  DataTable,
  Dialog,
  Alert,
} from "@nichegen/ui";
export default function Audit() {
  const { data } = useDemo();
  const [q, setQ] = useState("");
  const [date, setDate] = useState("2026-09-01");
  const [id, setId] = useState("");
  const entry = data.audit.find((a) => a.id === id);
  return (
    <>
      <PageHeader
        title="Operational audit trail."
        description="Actor, action, target, time, reason and result for local privileged changes."
      />
      <Alert>
        Read-only in this interface. Production audit records must be immutable
        and server-enforced. Resetting the demo restores the baseline.
      </Alert>
      <div className="filter-bar" style={{ marginTop: 20 }}>
        <SearchInput
          value={q}
          onChange={setQ}
          placeholder="Search actor, action, target or reason…"
        />
        <Field label="Since">
          <Input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </Field>
      </div>
      <DataTable
        rows={data.audit.filter(
          (a) =>
            Object.values(a)
              .join(" ")
              .toLowerCase()
              .includes(q.toLowerCase()) && a.at.slice(0, 10) >= date,
        )}
        onRow={(a) => setId(a.id)}
        columns={[
          { label: "Action", render: (a) => a.action },
          { label: "Actor", render: (a) => a.actor },
          { label: "Target", render: (a) => a.target },
          { label: "Time", render: (a) => a.at },
          { label: "Result", render: (a) => a.result },
        ]}
      />
      <Dialog open={!!entry} onClose={() => setId("")} title="Audit record">
        {entry && (
          <div className="stack">
            {Object.entries(entry).map(([k, v]) => (
              <p key={k}>
                <strong>{k}: </strong>
                {v}
              </p>
            ))}
          </div>
        )}
      </Dialog>
    </>
  );
}
