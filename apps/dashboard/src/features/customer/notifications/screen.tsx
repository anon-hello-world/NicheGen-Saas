import { useState } from "react";
import { Link } from "react-router-dom";
import { useDemo, useWorkspace } from "@nichegen/demo-data/react";
import { PageHeader, Tabs, Button, EmptyState, Badge } from "@nichegen/ui";
export default function Notifications() {
  const { data, act } = useDemo();
  const w = useWorkspace();
  const [tab, setTab] = useState("All");
  const rows = data.notices.filter(
    (n) => n.workspaceId === w.id && (tab === "All" || !n.read),
  );
  return (
    <>
      <PageHeader
        title="You’re in the loop."
        description="Account changes, publishing updates and workspace notices in one place."
        action={
          <Button
            variant="secondary"
            onClick={() =>
              act("All workspace notifications marked read.", (s) => {
                s.notices
                  .filter((n) => n.workspaceId === w.id)
                  .forEach((n) => (n.read = true));
              })
            }
          >
            Mark all as read
          </Button>
        }
      />
      {data.records["public-content"]
        .filter(
          (r) =>
            r.details.kind === "notice" &&
            r.status === "published" &&
            r.workspaceId === w.id,
        )
        .map((r) => (
          <article className="card" key={r.id} style={{ marginBottom: 18 }}>
            <Badge>Workspace announcement</Badge>
            <h3 style={{ marginTop: 10 }}>{r.title}</h3>
            <p>{r.details.body}</p>
          </article>
        ))}
      <Tabs value={tab} onChange={setTab} items={["All", "Unread"]} />
      <div className="stack">
        {rows.map((n) => (
          <article className="card between" key={n.id}>
            <div>
              <Badge tone={n.read ? "neutral" : "orange"}>
                {n.type} · {n.read ? "Read" : "Unread"}
              </Badge>
              <h3 style={{ marginTop: 10 }}>{n.title}</h3>
              <small>{n.at.slice(0, 10)}</small>
            </div>
            <div className="row">
              <Link
                className="btn btn-secondary"
                to={n.path}
                onClick={() =>
                  act("", (s) => {
                    s.notices.find((x) => x.id === n.id)!.read = true;
                  })
                }
              >
                View update
              </Link>
              <Button
                variant="ghost"
                onClick={() =>
                  act("Notification updated.", (s) => {
                    s.notices.find((x) => x.id === n.id)!.read = !n.read;
                  })
                }
              >
                {n.read ? "Mark unread" : "Mark read"}
              </Button>
            </div>
          </article>
        ))}
      </div>
      {!rows.length && (
        <EmptyState
          title="All caught up"
          description="New local workspace events will appear here."
        />
      )}
    </>
  );
}
