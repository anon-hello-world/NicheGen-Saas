import { useState } from "react";
import { useDemo } from "@nichegen/demo-data/react";
import {
  PageHeader,
  Field,
  Select,
  SearchInput,
  DataTable,
  Dialog,
  Media,
  Status,
} from "@nichegen/ui";
export default function MediaUsage() {
  const { data } = useDemo();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("Most used");
  const [id, setId] = useState("");
  const rows = data.assets
    .map((a) => ({
      ...a,
      uses: data.content.filter(
        (c) => !c.archived && c.assetIds.includes(a.id),
      ),
      posts: data.posts.filter((p) => p.approvedAssetIds.includes(a.id)),
    }))
    .filter(
      (a) =>
        a.title.toLowerCase().includes(q.toLowerCase()) &&
        (filter !== "Unused" || (a.uses.length === 0 && a.posts.length === 0)),
    )
    .sort((a, b) => b.uses.length - a.uses.length);
  const selected = rows.find((a) => a.id === id);
  return (
    <>
      <PageHeader
        title="Media reuse and quality."
        description="Trace asset references before reusing, replacing or deleting media."
      />
      <div className="filter-bar">
        <SearchInput
          value={q}
          onChange={setQ}
          placeholder="Search asset usage…"
        />
        <Field label="Usage">
          <Select
            options={["Most used", "Unused"]}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </Field>
      </div>
      <DataTable
        rows={rows}
        onRow={(a) => setId(a.id)}
        columns={[
          { label: "Asset", render: (a) => a.title },
          { label: "Content references", render: (a) => a.uses.length },
          { label: "Destination references", render: (a) => a.posts.length },
          { label: "Quality flags", render: (a) => a.tags },
          { label: "Status", render: (a) => <Status value={a.status} /> },
        ]}
      />
      <Dialog
        open={!!selected}
        onClose={() => setId("")}
        title={selected?.title ?? "Usage"}
      >
        {selected && (
          <div className="stack">
            <Media src={selected.poster} alt={selected.title} />
            <h3>Content references</h3>
            {selected.uses.map((c) => (
              <p key={c.id}>
                {c.id} · {c.title} · revision {c.revision}
              </p>
            ))}
            <h3>Approved destination snapshots</h3>
            {selected.posts.map((p) => (
              <p key={p.id}>
                {p.id} · revision {p.approvedRevision} · {p.status}
              </p>
            ))}
            {!selected.uses.length && !selected.posts.length && (
              <p>
                This asset is unused and can be reviewed for safe deletion in
                Media.
              </p>
            )}
          </div>
        )}
      </Dialog>
    </>
  );
}
