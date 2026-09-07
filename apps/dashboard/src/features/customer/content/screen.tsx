import { useState } from "react";
import {
  Link,
  useParams,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { useDemo, canEdit } from "@nichegen/demo-data/react";
import { nextId } from "@nichegen/demo-data";
import { formats } from "@nichegen/product-config";
import {
  PageHeader,
  Button,
  Plus,
  SearchInput,
  Select,
  Tabs,
  Media,
  Status,
  Confirm,
  DataTable,
  EmptyState,
  Badge,
  ArrowRight,
  Alert,
} from "@nichegen/ui";
import PublishingReview from "../publishing/review-dialog";
export default function ContentPage() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const { data, act } = useDemo();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [format, setFormat] = useState("All formats");
  const [view, setView] = useState("Grid");
  const [selected, setSelected] = useState<string[]>([]);
  const [review, setReview] = useState(params.get("panel") === "schedule");
  const rows = data.content.filter(
    (c) =>
      c.workspaceId === data.workspaceId &&
      !c.archived &&
      (status === "All statuses" || c.status === status) &&
      (format === "All formats" || c.format === format) &&
      `${c.title} ${c.caption}`.toLowerCase().includes(q.toLowerCase()),
  );
  const c = data.content.find(
    (c) => c.id === id && c.workspaceId === data.workspaceId,
  );
  const duplicate = (id: string) => {
    let newId = "";
    if (
      act(
        "A new draft copy was created. Publication records were not duplicated.",
        (s) => {
          const original = s.content.find((c) => c.id === id)!;
          newId = nextId(s, "content");
          s.content.unshift({
            ...structuredClone(original),
            id: newId,
            title: original.title + " · copy",
            status: "draft",
            revision: 1,
            archived: false,
          });
        },
      )
    )
      navigate(`/app/content/${newId}/edit`);
  };
  const archive = (ids: string[]) =>
    act(
      "Content archived locally. Reset can restore the fixture baseline.",
      (s) => {
        if (
          s.posts.some(
            (p) =>
              ids.includes(p.contentId) &&
              !["canceled", "published"].includes(p.status),
          )
        )
          throw Error(
            "Cancel or resolve active scheduled destinations before archiving this content.",
          );
        s.content
          .filter((c) => ids.includes(c.id))
          .forEach((c) => {
            c.archived = true;
          });
      },
    );
  if (id && !c)
    return (
      <Alert tone="error">
        This content is not available in the selected workspace.{" "}
        <Link to="/app/content">Back to content</Link>
      </Alert>
    );
  if (c)
    return (
      <>
        <PageHeader
          eyebrow={`CONTENT / REVISION ${c.revision}`}
          title={c.title}
          description="Draft creation, approval and publication are separate states."
          action={
            <Link className="btn btn-secondary" to="/app/content">
              All content
            </Link>
          }
        />
        <div className="content-detail">
          <Media
            src={data.assets.find((a) => a.id === c.assetIds[0])?.poster}
            alt={c.title}
            className="detail-image"
          />
          <div className="card stack">
            <div className="row">
              <Status value={c.status} />
              <Badge>
                {formats.find((f) => f.id === c.format)?.name ?? c.format}
              </Badge>
              {c.archived && <Badge>Archived</Badge>}
            </div>
            <h3>Your caption</h3>
            <p className="pre-wrap">
              {c.caption || "No caption yet. Open the editor to add one."}
            </p>
            {c.inspirationId && (
              <Link
                className="text-link"
                to={`/app/inspiration?trend=${c.inspirationId}`}
              >
                Original inspiration reference →
              </Link>
            )}
            <div className="row">
              <Link
                className="btn btn-primary"
                to={`/app/content/${c.id}/edit`}
              >
                Open editor <ArrowRight size={14} />
              </Link>
              <Button
                variant="secondary"
                disabled={!canEdit(data)}
                onClick={() => duplicate(c.id)}
              >
                Duplicate draft
              </Button>
              <Button
                variant="secondary"
                disabled={!canEdit(data) || c.archived}
                onClick={() => setReview(true)}
              >
                Review schedule
              </Button>
              <Confirm
                title="Archive this content?"
                message="This hides the content from active lists. Active destination posts must be resolved first."
                onConfirm={() => {
                  if (archive([c.id])) navigate("/app/content");
                }}
              >
                <Button variant="ghost" disabled={!canEdit(data)}>
                  Archive
                </Button>
              </Confirm>
            </div>
            <h3>Destination status</h3>
            {data.posts
              .filter((p) => p.contentId === c.id)
              .map((p) => (
                <Link
                  to={`/app/calendar?post=${p.id}`}
                  key={p.id}
                  className="list-row"
                >
                  <div>
                    <b>
                      {
                        data.connections.find((a) => a.id === p.connectionId)
                          ?.platform
                      }
                    </b>
                    <small style={{ display: "block" }}>
                      Approved revision {p.approvedRevision} · {p.at}
                    </small>
                  </div>
                  <Status value={p.status} />
                </Link>
              ))}
            {!data.posts.some((p) => p.contentId === c.id) && (
              <p className="muted">
                Not scheduled. Review the original assets and destination
                settings first.
              </p>
            )}
          </div>
        </div>
        <PublishingReview
          contentId={c.id}
          open={review}
          onClose={() => setReview(false)}
        />
      </>
    );
  return (
    <>
      <PageHeader
        eyebrow="YOUR ORIGINAL WORK, IN ONE PLACE"
        title="Ideas taking shape."
        description="A clear view of your drafts, approved revisions and destination outcomes."
        action={
          <Link className="btn btn-primary" to="/app/content/new">
            <Plus size={15} /> Create content
          </Link>
        }
      />
      <div className="toolbar">
        <SearchInput value={q} onChange={setQ} placeholder="Search content…" />
        <Select
          aria-label="Content status"
          value={status}
          options={[
            "All statuses",
            "draft",
            "approved",
            "scheduled",
            "published",
            "failed",
          ]}
          onChange={(e) => setStatus(e.target.value)}
        />
        <Select
          aria-label="Content format"
          value={format}
          options={[
            { value: "All formats", label: "All formats" },
            ...formats.map((f) => ({ value: f.id, label: f.name })),
          ]}
          onChange={(e) => setFormat(e.target.value)}
        />
        <Tabs value={view} onChange={setView} items={["Grid", "List"]} />
      </div>
      {selected.length > 0 && (
        <div className="toolbar">
          <Badge>{selected.length} selected</Badge>
          <Confirm
            title="Archive selected content?"
            message="Only content without active destinations can be archived. Reset can recover the original fixtures."
            onConfirm={() => {
              if (archive(selected)) setSelected([]);
            }}
          >
            <Button variant="secondary" disabled={!canEdit(data)}>
              Archive selected
            </Button>
          </Confirm>
          <Button variant="ghost" onClick={() => setSelected([])}>
            Clear selection
          </Button>
        </div>
      )}
      {view === "Grid" ? (
        <div className="media-grid">
          {rows.map((c) => (
            <article className="media-card" key={c.id}>
              <Link to={`/app/content/${c.id}`}>
                <Media
                  src={data.assets.find((a) => a.id === c.assetIds[0])?.poster}
                  alt={c.title}
                />
                <div className="media-card-body">
                  <Status value={c.status} />
                  <h3>{c.title}</h3>
                  <small>
                    {c.format} · revision {c.revision}
                  </small>
                </div>
              </Link>
              <label style={{ position: "absolute", top: 10, right: 10 }}>
                <input
                  type="checkbox"
                  aria-label={`Select ${c.title}`}
                  checked={selected.includes(c.id)}
                  onChange={() =>
                    setSelected(
                      selected.includes(c.id)
                        ? selected.filter((id) => id !== c.id)
                        : [...selected, c.id],
                    )
                  }
                />
              </label>
            </article>
          ))}
        </div>
      ) : (
        <DataTable
          rows={rows}
          onRow={(c) => navigate(`/app/content/${c.id}`)}
          columns={[
            { label: "Title", render: (c) => c.title },
            { label: "Format", render: (c) => c.format },
            { label: "Revision", render: (c) => c.revision },
            { label: "Status", render: (c) => <Status value={c.status} /> },
          ]}
        />
      )}
      {!rows.length && (
        <EmptyState
          title="Room for your next original idea"
          description="Create a draft from your own media, or try different search filters."
          action={
            <Link className="btn btn-primary" to="/app/content/new">
              Create a draft
            </Link>
          }
        />
      )}
    </>
  );
}
