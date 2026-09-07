import { useState } from "react";
import { useDemo } from "@nichegen/demo-data/react";
import { audit, removeAsset, type Asset } from "@nichegen/demo-data";
import {
  PageHeader,
  SearchInput,
  Field,
  Select,
  Input,
  Textarea,
  DataTable,
  Status,
  Dialog,
  Media,
  Button,
  Confirm,
  Alert,
} from "@nichegen/ui";
import { UploadAssets } from "../../customer/library/screen";
export default function MediaAdmin() {
  const { data, act } = useDemo();
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("All categories");
  const [upload, setUpload] = useState(false);
  const [draft, setDraft] = useState<Asset | null>(null);
  const [reason, setReason] = useState("");
  const rows = data.assets.filter(
    (a) =>
      `${a.title} ${a.tags}`.toLowerCase().includes(q.toLowerCase()) &&
      (kind === "All categories" || a.kind === kind || a.tags.includes(kind)),
  );
  return (
    <>
      <PageHeader
        title="Media and provenance."
        description="Review owned asset metadata, permitted usage and references before deletion."
        action={
          <Button onClick={() => setUpload(true)}>
            Upload to selected workspace
          </Button>
        }
      />
      <div className="filter-bar">
        <SearchInput value={q} onChange={setQ} placeholder="Search media…" />
        <Field label="Category">
          <Select
            options={[
              "All categories",
              "image",
              "video",
              "audio",
              "UGC",
              "background",
              "green-screen",
            ]}
            value={kind}
            onChange={(e) => setKind(e.target.value)}
          />
        </Field>
      </div>
      <DataTable
        rows={rows}
        onRow={(a) => {
          setDraft({ ...a });
          setReason("");
        }}
        columns={[
          { label: "Asset", render: (a) => a.title },
          { label: "Workspace", render: (a) => a.workspaceId },
          { label: "Type / origin", render: (a) => `${a.kind} · ${a.origin}` },
          {
            label: "References",
            render: (a) =>
              data.content.filter(
                (c) => !c.archived && c.assetIds.includes(a.id),
              ).length,
          },
          { label: "Review", render: (a) => <Status value={a.status} /> },
        ]}
      />
      <Dialog
        open={upload}
        onClose={() => setUpload(false)}
        title="Local media upload"
      >
        <UploadAssets onUploaded={() => setUpload(false)} />
      </Dialog>
      <Dialog
        open={!!draft}
        onClose={() => setDraft(null)}
        title="Asset review"
        wide
      >
        {draft && (
          <div className="grid-2">
            <div className="stack">
              <Media src={draft.poster} alt={draft.title} />
              <p>
                {draft.mime} · {draft.bytes} bytes · {draft.width} ×{" "}
                {draft.height} · {draft.duration ?? "—"} seconds
              </p>
              <h3>Linked content</h3>
              {data.content
                .filter((c) => c.assetIds.includes(draft.id))
                .map((c) => (
                  <p key={c.id}>
                    {c.title} · revision {c.revision}{" "}
                    {c.archived ? "(archived)" : ""}
                  </p>
                ))}
              <Alert>
                Fixture videos provide an illustration preview only. Uploaded
                media is session-only. Asset bytes are never stored in
                localStorage.
              </Alert>
            </div>
            <form
              className="stack"
              onSubmit={(e) => {
                e.preventDefault();
                if (
                  act("Asset review saved and audited.", (s) => {
                    Object.assign(
                      s.assets.find((a) => a.id === draft.id)!,
                      draft,
                    );
                    audit(s, "Review asset", draft.id, reason);
                  })
                )
                  setDraft(null);
              }}
            >
              <Field label="Title">
                <Input
                  required
                  value={draft.title}
                  onChange={(e) =>
                    setDraft({ ...draft, title: e.target.value })
                  }
                />
              </Field>
              <Field label="Provenance / license">
                <Textarea
                  required
                  value={draft.license}
                  onChange={(e) =>
                    setDraft({ ...draft, license: e.target.value })
                  }
                />
              </Field>
              <Field label="Categories and quality flags">
                <Input
                  value={draft.tags}
                  onChange={(e) => setDraft({ ...draft, tags: e.target.value })}
                />
              </Field>
              <Field label="Review state">
                <Select
                  options={[
                    "ready",
                    "needs review",
                    "restricted",
                    "Session preview expired",
                  ]}
                  value={draft.status}
                  onChange={(e) =>
                    setDraft({ ...draft, status: e.target.value })
                  }
                />
              </Field>
              <Field label="Reason">
                <Textarea
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </Field>
              <Button type="submit">Save asset review</Button>
              <Confirm
                title="Delete unreferenced asset?"
                message="Deletion is blocked if content or an approved destination still references this media."
                onConfirm={() => {
                  if (
                    act("Unused asset removed.", (s) => {
                      if (!reason.trim())
                        throw Error("Enter a deletion reason first.");
                      removeAsset(s, draft.id);
                      audit(s, "Delete asset", draft.id, reason);
                    })
                  )
                    setDraft(null);
                }}
              >
                <Button variant="danger" disabled={!reason.trim()}>
                  Delete safely
                </Button>
              </Confirm>
            </form>
          </div>
        )}
      </Dialog>
    </>
  );
}
