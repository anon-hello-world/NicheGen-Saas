import { useState } from "react";
import { useDemo } from "@nichegen/demo-data/react";
import {
  PageHeader,
  Alert,
  Field,
  Select,
  Input,
  DataTable,
  Dialog,
  Media,
} from "@nichegen/ui";
export default function ZeroViews() {
  const { data } = useDemo();
  const [platform, setPlatform] = useState("All sources");
  const [before, setBefore] = useState("2026-09-06");
  const [id, setId] = useState("");
  const rows = data.trends.filter(
    (t) =>
      t.views === 0 &&
      t.publishedAt.slice(0, 10) <= before &&
      (platform === "All sources" || t.platform === platform),
  );
  const selected = rows.find((t) => t.id === id);
  return (
    <>
      <PageHeader
        title="Observed zero-view records."
        description="Investigate known zero measurements separately from missing observations."
      />
      <Alert>
        {data.trends.filter((t) => t.views === null).length} source records have
        unavailable view counts and are excluded. Fixture asset references have
        no independent view count; they are not classified as zero.
      </Alert>
      <div className="filter-bar" style={{ marginTop: 20 }}>
        <Field label="Source platform">
          <Select
            value={platform}
            options={["All sources", "Instagram", "TikTok", "YouTube"]}
            onChange={(e) => setPlatform(e.target.value)}
          />
        </Field>
        <Field label="Published on or before">
          <Input
            type="date"
            value={before}
            onChange={(e) => setBefore(e.target.value)}
          />
        </Field>
      </div>
      <DataTable
        rows={rows}
        onRow={(t) => setId(t.id)}
        columns={[
          { label: "Source record", render: (t) => t.title },
          { label: "Views", render: () => 0 },
          { label: "Platform", render: (t) => t.platform },
          { label: "Published", render: (t) => t.publishedAt.slice(0, 10) },
          { label: "Observed", render: (t) => t.observedAt.slice(0, 10) },
        ]}
      />
      <Dialog
        open={!!selected}
        onClose={() => setId("")}
        title="Zero-view observation"
      >
        {selected && (
          <div className="stack">
            <Media src={selected.media} alt={selected.title} />
            <h3>{selected.title}</h3>
            <p>
              0 observed views at {selected.observedAt}. Published{" "}
              {selected.publishedAt}.
            </p>
            <p>{selected.source} · fictional source</p>
            <Alert>
              A zero observation can be incomplete or time-dependent. It is not
              evidence that content can never perform.
            </Alert>
          </div>
        )}
      </Dialog>
    </>
  );
}
