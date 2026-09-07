import { Link } from "react-router-dom";
import { useDemo } from "@nichegen/demo-data/react";
import {
  PageHeader,
  StatCard,
  Chart,
  Alert,
  DataTable,
  Status,
} from "@nichegen/ui";
export default function Overview() {
  const { data } = useDemo();
  return (
    <>
      <PageHeader
        eyebrow="PLATFORM ADMIN"
        title="A clear view of operations."
        description="Fictional activity across the shared NicheGen demo. All amounts and performance measurements are synthetic."
      />
      <div className="grid-4">
        <StatCard label="Customers / members" value={data.members.length} />
        <StatCard label="Workspaces" value={data.workspaces.length} />
        <StatCard
          label="Active subscriptions"
          value={data.subscriptions.filter((s) => s.status === "active").length}
        />
        <StatCard
          label="Queued jobs"
          value={data.jobs.filter((j) => j.status === "queued").length}
        />
      </div>
      <div className="grid-2" style={{ marginTop: 24 }}>
        <section className="card">
          <h2>Publishing overview</h2>
          <Chart
            values={[4, 7, 5, 9, 6, 12, 8]}
            label="Illustrative weekly publishing volume"
          />
          <div className="between">
            <span>
              {data.posts.filter((p) => p.status === "published").length}{" "}
              confirmed demo posts
            </span>
            <span>
              {
                data.posts.filter((p) =>
                  /failure|uncertain|reconnect/.test(p.status),
                ).length
              }{" "}
              need attention
            </span>
          </div>
          <Link to="/admin/publishing" className="text-link">
            Inspect destination queue →
          </Link>
        </section>
        <section className="card stack">
          <h2>Operational attention</h2>
          <Alert>
            {data.connections.filter((c) => c.status === "expired").length} demo
            account connections are expired.
          </Alert>
          <Alert>
            {data.jobs.filter((j) => j.status === "failed").length} jobs have
            validation failures.
          </Alert>
          <p>
            Recorded generation cost:{" "}
            {data.jobs.reduce((n, j) => n + j.cost, 0)} synthetic credits.
            Reserved costs are separate from settled costs.
          </p>
          <Link to="/admin/credits" className="text-link">
            Review credit ledger →
          </Link>
          <Link to="/admin/ingestion" className="text-link">
            Inspect ingestion health →
          </Link>
        </section>
      </div>
      <div className="section-title">
        <h2>Recent job activity</h2>
        <Link to="/admin/jobs">All jobs →</Link>
      </div>
      <DataTable
        rows={data.jobs.slice(0, 5)}
        columns={[
          { label: "Job", render: (j) => j.title },
          { label: "Kind", render: (j) => j.kind },
          { label: "Workspace", render: (j) => j.workspaceId },
          { label: "State", render: (j) => <Status value={j.status} /> },
        ]}
      />
    </>
  );
}
