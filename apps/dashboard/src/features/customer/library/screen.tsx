import { useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { useDemo, canEdit } from "@nichegen/demo-data/react";
import { type Asset, nextId, removeAsset } from "@nichegen/demo-data";
import {
  PageHeader,
  Button,
  SearchInput,
  Tabs,
  Select,
  Media,
  Badge,
  Dialog,
  Field,
  Input,
  Confirm,
  Pagination,
  DataTable,
  EmptyState,
  Upload,
  Alert,
} from "@nichegen/ui";
export function UploadAssets({
  onUploaded,
}: {
  onUploaded?: (id: string) => void;
}) {
  const { data, act, notify } = useDemo();
  const [error, setError] = useState("");
  const upload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    if (
      !/^(image|video|audio)\//.test(file.type) ||
      file.size > 50 * 1024 * 1024
    ) {
      setError(
        "For this local preview, choose an image, video or audio file up to 50 MB.",
      );
      return;
    }
    const src = URL.createObjectURL(file);
    let id = "";
    const kind = file.type.split("/")[0] as Asset["kind"];
    let width = 0,
      height = 0,
      duration: number | null = null;
    if (kind === "image") {
      try {
        const img = new Image();
        img.src = src;
        await img.decode();
        width = img.naturalWidth;
        height = img.naturalHeight;
      } catch {
        URL.revokeObjectURL(src);
        setError("This image could not be decoded. Try a different file.");
        return;
      }
    } else {
      const el = document.createElement(kind);
      el.preload = "metadata";
      el.src = src;
      await new Promise<void>((resolve) => {
        el.onloadedmetadata = () => {
          duration = Number.isFinite(el.duration) ? el.duration : null;
          if (el instanceof HTMLVideoElement) {
            width = el.videoWidth;
            height = el.videoHeight;
          }
          resolve();
        };
        el.onerror = () => resolve();
        setTimeout(resolve, 1800);
      });
      el.removeAttribute("src");
      el.load();
    }
    const ok = act(
      "File added to the session. Nothing was uploaded to a server.",
      (s) => {
        id = nextId(s, "asset");
        s.assets.unshift({
          id,
          workspaceId: data.workspaceId,
          title: file.name,
          kind,
          origin: "uploaded",
          src,
          poster: kind === "image" ? src : null,
          sessionOnly: true,
          mime: file.type,
          bytes: file.size,
          width,
          height,
          duration,
          license: "User-selected file · confirm your rights before publishing",
          tags: "upload",
          status: "ready",
        });
      },
    );
    if (ok) onUploaded?.(id);
    else {
      URL.revokeObjectURL(src);
      notify("File could not be added.");
    }
    e.target.value = "";
  };
  return (
    <>
      <label className="upload-zone">
        <Upload size={23} />
        <b>Bring something original</b>
        <span className="note">
          Image, video or audio · 50 MB local demo limit
        </span>
        <input
          type="file"
          accept="image/*,video/*,audio/*"
          disabled={!canEdit(data)}
          onChange={upload}
        />
      </label>
      {error && <Alert tone="error">{error}</Alert>}
      <p className="note" style={{ marginTop: 10 }}>
        Files stay in this browser session. Refreshing keeps metadata, but
        releases the temporary preview. No media bytes are stored in
        localStorage.
      </p>
    </>
  );
}
export default function Library() {
  const { data, act } = useDemo();
  const [tab, setTab] = useState("All assets");
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("All tags");
  const [view, setView] = useState("Grid");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState("");
  const [upload, setUpload] = useState(false);
  const rows = data.assets.filter(
    (a) =>
      a.workspaceId === data.workspaceId &&
      (tab === "All assets" || a.origin === tab.toLowerCase()) &&
      `${a.title} ${a.tags}`.toLowerCase().includes(q.toLowerCase()) &&
      (tag === "All tags" || a.tags.includes(tag)),
  );
  const p = Math.min(page, Math.max(1, Math.ceil(rows.length / 12)));
  const a = data.assets.find((a) => a.id === selected);
  const usage = a
    ? data.content.filter((c) => !c.archived && c.assetIds.includes(a.id))
    : [];
  return (
    <>
      <PageHeader
        eyebrow="YOUR ORIGINALS, IN GOOD COMPANY"
        title="A home for your creative assets."
        description="Original uploads, licensed media and clearly labeled generation previews. Separate from saved inspiration."
        action={
          <Button onClick={() => setUpload(true)} disabled={!canEdit(data)}>
            <Upload size={14} /> Upload media
          </Button>
        }
      />
      <div className="toolbar">
        <Tabs
          value={tab}
          onChange={(v) => {
            setTab(v);
            setPage(1);
          }}
          items={["All assets", "Uploaded", "Licensed", "Generated"]}
        />
        <Tabs value={view} onChange={setView} items={["Grid", "List"]} />
      </div>
      <div className="toolbar">
        <SearchInput
          value={q}
          onChange={(v) => {
            setQ(v);
            setPage(1);
          }}
          placeholder="Search your asset library…"
        />
        <Select
          aria-label="Filter asset tags"
          value={tag}
          options={["All tags", "productivity", "brand", "lifestyle", "upload"]}
          onChange={(e) => setTag(e.target.value)}
        />
        <span className="note">
          {rows.length} assets · generated entries are bundled demo
          illustrations
        </span>
      </div>
      {view === "Grid" ? (
        <div className="media-grid">
          {rows.slice((p - 1) * 12, p * 12).map((a) => (
            <button
              className="media-card media-open"
              key={a.id}
              onClick={() => setSelected(a.id)}
            >
              <Media src={a.poster} alt={a.title} />
              <div className="media-card-body">
                <Badge>
                  {a.kind} · {a.origin}
                </Badge>
                <h3>{a.title}</h3>
                <small>
                  {(a.bytes / 1024).toFixed(0)} KB · {a.status}
                </small>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <DataTable
          rows={rows.slice((p - 1) * 12, p * 12)}
          onRow={(a) => setSelected(a.id)}
          columns={[
            { label: "Asset", render: (a) => a.title },
            { label: "Kind", render: (a) => a.kind },
            { label: "Origin", render: (a) => a.origin },
            { label: "Tags", render: (a) => a.tags },
            {
              label: "References",
              render: (a) =>
                data.content.filter(
                  (c) => !c.archived && c.assetIds.includes(a.id),
                ).length,
            },
          ]}
        />
      )}{" "}
      {!rows.length && (
        <EmptyState
          title="A fresh space for your media"
          description="Upload something you own, or try a different filter."
        />
      )}
      <Pagination
        page={p}
        total={rows.length}
        pageSize={12}
        onChange={setPage}
      />
      <Dialog
        open={upload}
        onClose={() => setUpload(false)}
        title="Add original media"
        description="Your file is previewed locally, never sent to a server."
      >
        <UploadAssets
          onUploaded={(id) => {
            setUpload(false);
            setSelected(id);
          }}
        />
      </Dialog>
      <Dialog
        open={Boolean(a)}
        onClose={() => setSelected("")}
        title={a?.title ?? "Asset"}
        wide
      >
        {a && (
          <div className="split-panel">
            <div>
              {a.src && a.kind === "video" ? (
                <video
                  controls
                  src={a.src}
                  style={{ width: "100%", maxHeight: 430 }}
                />
              ) : a.src && a.kind === "audio" ? (
                <audio controls src={a.src} />
              ) : (
                <Media src={a.poster} alt={a.title} className="detail-image" />
              )}
              {!a.src && a.kind !== "image" && (
                <Alert>
                  This fixture has an illustrated poster, not a downloadable{" "}
                  {a.kind}. Upload your own file for playback.
                </Alert>
              )}
            </div>
            <div className="stack">
              {a.sessionOnly && !a.src && <Alert>Session preview expired. File metadata is preserved; upload the file again to preview or schedule this media.</Alert>}
              <Field label="Asset name">
                <Input
                  key={a.id}
                  defaultValue={a.title}
                  disabled={!canEdit(data)}
                  onBlur={(e) => {
                    if (e.target.value.trim())
                      act("Asset renamed.", (s) => {
                        s.assets.find((x) => x.id === a.id)!.title =
                          e.target.value.trim();
                      });
                  }}
                />
              </Field>
              <Field label="Tags">
                <Input
                  key={a.id + "tags"}
                  defaultValue={a.tags}
                  disabled={!canEdit(data)}
                  onBlur={(e) =>
                    act("Tags saved.", (s) => {
                      s.assets.find((x) => x.id === a.id)!.tags =
                        e.target.value;
                    })
                  }
                />
              </Field>
              <p className="note">
                {a.mime} · {a.bytes.toLocaleString()} bytes
                <br />
                {a.width || "Unknown"} × {a.height || "Unknown"} · duration{" "}
                {a.duration === null ? "Unavailable" : a.duration + " seconds"}
                <br />
                {a.license}
              </p>
              <h3>Used in {usage.length} content records</h3>
              {usage.map((c) => (
                <Link
                  className="text-link"
                  key={c.id}
                  to={`/app/content/${c.id}`}
                >
                  {c.title} →
                </Link>
              ))}
              <Confirm
                title="Delete this asset?"
                message="Used assets cannot be deleted until their content and approved-post references are resolved. Reset demo data can recover deleted fixture assets."
                onConfirm={() => {
                  if (act("Asset removed.", (s) => removeAsset(s, a.id))) {
                    if (a.sessionOnly && a.src) URL.revokeObjectURL(a.src);
                    setSelected("");
                  }
                }}
              >
                <Button variant="danger" disabled={!canEdit(data)}>
                  Delete asset
                </Button>
              </Confirm>
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}
