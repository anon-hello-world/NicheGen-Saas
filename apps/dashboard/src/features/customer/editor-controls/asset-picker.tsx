import { useState } from "react";
import { useDemo } from "@nichegen/demo-data/react";
import {
  Dialog,
  Button,
  Media,
  SearchInput,
  Badge,
  EmptyState,
} from "@nichegen/ui";
export default function AssetPicker({
  selected,
  onChange,
  multiple = true,
  kind,
  label = "Choose owned media",
}: {
  selected: string[];
  onChange: (ids: string[]) => void;
  multiple?: boolean;
  kind?: "image" | "video" | "audio";
  label?: string;
}) {
  const { data } = useDemo();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const rows = data.assets.filter(
    (a) =>
      a.workspaceId === data.workspaceId &&
      (!kind || a.kind === kind) &&
      a.title.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        {label}
        {selected.length ? ` (${selected.length})` : ""}
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Your original and licensed media"
        description="External inspiration references are not publishable assets."
        wide
      >
        <SearchInput value={q} onChange={setQ} placeholder="Find an asset…" />
        <div className="grid-4" style={{ marginTop: 18 }}>
          {rows.map((a) => (
            <button
              key={a.id}
              className="media-card media-open"
              aria-pressed={selected.includes(a.id)}
              style={{
                borderColor: selected.includes(a.id) ? "#91ae70" : undefined,
              }}
              onClick={() => {
                onChange(
                  multiple
                    ? selected.includes(a.id)
                      ? selected.filter((id) => id !== a.id)
                      : [...selected, a.id]
                    : [a.id],
                );
                if (!multiple) setOpen(false);
              }}
            >
              <Media src={a.poster} alt={a.title} />
              <div className="media-card-body">
                <Badge tone={selected.includes(a.id) ? "green" : "neutral"}>
                  {selected.includes(a.id) ? "Selected" : a.kind}
                </Badge>
                <h3>{a.title}</h3>
              </div>
            </button>
          ))}
        </div>
        {!rows.length && <EmptyState title="No matching assets" />}
        <div className="dialog-actions">
          <Button onClick={() => setOpen(false)}>Use selected media</Button>
        </div>
      </Dialog>
    </>
  );
}
