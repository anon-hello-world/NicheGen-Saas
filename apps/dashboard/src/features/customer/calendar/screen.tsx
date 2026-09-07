import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useDemo, useWorkspace, canPublish } from "@nichegen/demo-data/react";
import {
  type Post,
  localToUtc,
  setPostStatus,
  DEMO_NOW,
} from "@nichegen/demo-data";
import {
  PageHeader,
  Button,
  Plus,
  Tabs,
  Select,
  Field,
  Input,
  Dialog,
  Status,
  Confirm,
  DataTable,
  EmptyState,
  ChevronLeft,
  ChevronRight,
  Alert,
} from "@nichegen/ui";
export function PostDetail({
  post,
  onClose,
}: {
  post: Post | undefined;
  onClose: () => void;
}) {
  const { data, act } = useDemo();
  const [time, setTime] = useState("");
  const [zone, setZone] = useState("");
  const p = post;
  return (
    <Dialog
      open={Boolean(p)}
      onClose={onClose}
      title={
        data.content.find((c) => c.id === p?.contentId)?.title ??
        "Destination details"
      }
      description="Exact approved revision and independent destination status."
    >
      {p && (
        <div className="stack">
          <div className="row">
            <Status value={p.status} />
            <span className="badge">Revision {p.approvedRevision}</span>
            <b>
              {data.connections.find((a) => a.id === p.connectionId)?.platform}
            </b>
          </div>
          <p className="pre-wrap">{p.approvedCaption}</p>
          <small>
            UTC: {p.at}
            <br />
            Timezone: {p.timezone}
            <br />
            External ID: {p.externalId ?? "None — demo only"}
          </small>
          <Link to={`/app/content/${p.contentId}/edit`} className="text-link">
            Edit source draft (approval snapshot stays unchanged) →
          </Link>
          <Field label="Reschedule local time">
            <Input
              type="datetime-local"
              disabled={
                p.status === "published" ||
                p.status === "canceled" ||
                !canPublish(data)
              }
              value={
                time ||
                new Date(p.at)
                  .toLocaleString("sv-SE", { timeZone: zone || p.timezone })
                  .replace(" ", "T")
                  .slice(0, 16)
              }
              onChange={(e) => setTime(e.target.value)}
            />
          </Field>
          <Field label="Display / scheduling timezone">
            <Select
              value={zone || p.timezone}
              options={[
                "America/Los_Angeles",
                "America/New_York",
                "Europe/London",
                "Asia/Dhaka",
                "Asia/Tokyo",
                "UTC",
              ]}
              onChange={(e) => {
                setZone(e.target.value);
                setTime("");
              }}
            />
          </Field>
          <div className="row">
            <Button
              disabled={
                !canPublish(data) ||
                ["published", "canceled"].includes(p.status)
              }
              onClick={() =>
                act("Post rescheduled locally.", (s) => {
                  const row = s.posts.find((x) => x.id === p.id)!;
                  const value =
                    time ||
                    new Date(p.at)
                      .toLocaleString("sv-SE", { timeZone: zone || p.timezone })
                      .replace(" ", "T")
                      .slice(0, 16);
                  const at = localToUtc(value, zone || p.timezone);
                  if (Date.parse(at) <= Date.parse(DEMO_NOW))
                    throw Error("Choose a time after the demo clock.");
                  if (
                    s.posts.some(
                      (x) =>
                        x.id !== p.id &&
                        x.connectionId === p.connectionId &&
                        x.at === at &&
                        !["canceled", "published"].includes(x.status),
                    )
                  )
                    throw Error(
                      "This account already has a destination at that time.",
                    );
                  row.at = at;
                  row.timezone = zone || p.timezone;
                  row.attempts.push({
                    at: DEMO_NOW,
                    result: "Rescheduled locally after review.",
                  });
                })
              }
            >
              Save new time
            </Button>
            <Confirm
              title="Cancel this destination?"
              message="This cancels only the selected local destination. Other accounts keep their own outcomes."
              onConfirm={() => {
                if (
                  act("Destination canceled locally.", (s) =>
                    setPostStatus(s, p.id, "canceled"),
                  )
                )
                  onClose();
              }}
            >
              <Button
                variant="danger"
                disabled={
                  !canPublish(data) ||
                  ["published", "canceled"].includes(p.status)
                }
              >
                Cancel destination
              </Button>
            </Confirm>
          </div>
          {p.status === "uncertain" && (
            <Alert tone="warning">
              This submission is uncertain. Inspect the attempt history and use
              the admin reconciliation preview before retrying. Do not blindly
              re-upload.
            </Alert>
          )}
          <h3>Attempt history</h3>
          <ul className="status-history">
            {p.attempts.map((a, i) => (
              <li key={i}>
                {a.result}
                <small style={{ display: "block" }}>{a.at}</small>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Dialog>
  );
}
export default function Calendar() {
  const { data } = useDemo();
  const w = useWorkspace();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [selected, setSelected] = useState(params.get("post") ?? "");
  const [view, setView] = useState(
    window.innerWidth < 768 ? "Agenda" : "Month",
  );
  const [anchor, setAnchor] = useState(new Date("2026-09-06T12:00:00Z"));
  const [account, setAccount] = useState("All accounts");
  const [status, setStatus] = useState("All statuses");
  const [zone, setZone] = useState(w.timezone);
  const accounts = data.connections.filter((a) => a.workspaceId === w.id);
  const rows = data.posts
    .filter(
      (p) =>
        p.workspaceId === w.id &&
        (account === "All accounts" || p.connectionId === account) &&
        (status === "All statuses" || p.status === status),
    )
    .sort((a, b) => a.at.localeCompare(b.at));
  const month = anchor.getUTCMonth(),
    year = anchor.getUTCFullYear();
  const first = new Date(Date.UTC(year, month, 1));
  const cells =
    view === "Week"
      ? Array.from(
          { length: 7 },
          (_, i) =>
            new Date(
              Date.UTC(
                year,
                month,
                anchor.getUTCDate() - anchor.getUTCDay() + i,
              ),
            ),
        )
      : Array.from(
          {
            length:
              Math.ceil(
                (first.getUTCDay() +
                  new Date(Date.UTC(year, month + 1, 0)).getUTCDate()) /
                  7,
              ) * 7,
          },
          (_, i) => new Date(Date.UTC(year, month, 1 - first.getUTCDay() + i)),
        );
  const dateKey = (at: string) =>
    new Date(at).toLocaleDateString("en-CA", { timeZone: zone });
  const inWindow = rows.filter(
    (p) =>
      view === "Agenda" ||
      cells.some((c) => c.toISOString().slice(0, 10) === dateKey(p.at)),
  );
  return (
    <>
      <PageHeader
        eyebrow="A PLACE FOR WHAT COMES NEXT"
        title="Your content, with a little rhythm."
        description="Review every destination. Keep its approved version and timezone in view."
        action={
          <Link className="btn btn-primary" to="/app/content/new">
            <Plus size={14} /> Plan a post
          </Link>
        }
      />
      <div className="toolbar">
        <Tabs
          value={view}
          onChange={setView}
          items={["Month", "Week", "Agenda"]}
        />
        <Select
          aria-label="Calendar account filter"
          value={account}
          onChange={(e) => setAccount(e.target.value)}
          options={[
            { value: "All accounts", label: "All accounts" },
            ...accounts.map((a) => ({
              value: a.id,
              label: a.platform + " " + a.name,
            })),
          ]}
        />
        <Select
          aria-label="Calendar status filter"
          value={status}
          options={[
            "All statuses",
            "scheduled",
            "published",
            "processing",
            "uncertain",
            "retryable failure",
            "reconnect required",
            "canceled",
          ]}
          onChange={(e) => setStatus(e.target.value)}
        />
        <Select
          aria-label="Calendar timezone"
          value={zone}
          options={[
            "America/Los_Angeles",
            "America/New_York",
            "Europe/London",
            "Asia/Dhaka",
            "Asia/Tokyo",
            "UTC",
          ]}
          onChange={(e) => setZone(e.target.value)}
        />
      </div>
      <div className="calendar-toolbar">
        <h2 style={{ fontSize: 21, margin: 0 }}>
          {anchor.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          })}
        </h2>
        <div className="row">
          <Button
            variant="secondary"
            aria-label="Previous calendar period"
            onClick={() =>
              setAnchor(
                new Date(
                  Date.UTC(
                    year,
                    view === "Week" ? month : month - 1,
                    view === "Week" ? anchor.getUTCDate() - 7 : 6,
                  ),
                ),
              )
            }
          >
            <ChevronLeft size={15} />
          </Button>
          <Button
            variant="secondary"
            onClick={() => setAnchor(new Date("2026-09-06T12:00:00Z"))}
          >
            Demo today
          </Button>
          <Button
            variant="secondary"
            aria-label="Next calendar period"
            onClick={() =>
              setAnchor(
                new Date(
                  Date.UTC(
                    year,
                    view === "Week" ? month : month + 1,
                    view === "Week" ? anchor.getUTCDate() + 7 : 6,
                  ),
                ),
              )
            }
          >
            <ChevronRight size={15} />
          </Button>
        </div>
      </div>
      {view === "Agenda" ? (
        <DataTable
          rows={rows}
          onRow={(p) => setSelected(p.id)}
          columns={[
            {
              label: "Content",
              render: (p) =>
                data.content.find((c) => c.id === p.contentId)?.title ??
                "Archived content",
            },
            {
              label: "When",
              render: (p) =>
                new Date(p.at).toLocaleString("en-US", {
                  timeZone: zone,
                  month: "short",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                }),
            },
            {
              label: "Account",
              render: (p) =>
                data.connections.find((a) => a.id === p.connectionId)?.platform,
            },
            { label: "Status", render: (p) => <Status value={p.status} /> },
          ]}
        />
      ) : (
        <div className="calendar-grid">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="calendar-day-name">
              {d}
            </div>
          ))}
          {cells.map((date) => {
            const key = date.toISOString().slice(0, 10);
            const dayPosts = inWindow.filter((p) => dateKey(p.at) === key);
            return (
              <div
                className="calendar-cell"
                key={key}
                style={{ opacity: date.getUTCMonth() !== month ? 0.5 : 1 }}
              >
                <button
                  aria-label={`Create post on ${key}`}
                  onClick={() => navigate(`/app/content/new?date=${key}`)}
                >
                  {date.getUTCDate()}{" "}
                  <span className="sr-only">Create post</span>
                </button>
                {dayPosts.map((p) => (
                  <button
                    key={p.id}
                    className={`calendar-post ${p.status === "published" ? "green" : p.status === "uncertain" ? "red" : ""}`}
                    onClick={() => setSelected(p.id)}
                  >
                    <span>
                      {data.content.find((c) => c.id === p.contentId)?.title}
                    </span>
                    <small>
                      {new Date(p.at).toLocaleTimeString("en-US", {
                        timeZone: zone,
                        hour: "numeric",
                        minute: "2-digit",
                      })}{" "}
                      · {p.status}
                    </small>
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      )}
      {!inWindow.length && (
        <EmptyState
          title="A little room in the calendar"
          description="No matching destinations in this view. Create an original draft and review a schedule."
        />
      )}
      <p className="note" style={{ marginTop: 17 }}>
        All dates are local simulations. Use the post detail form to reschedule
        with a keyboard; drag is not required. Narrow screens start in Agenda.
      </p>
      <PostDetail
        key={selected}
        post={data.posts.find((p) => p.id === selected)}
        onClose={() => setSelected("")}
      />
    </>
  );
}
