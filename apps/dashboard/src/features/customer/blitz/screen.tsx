import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDemo, useWorkspace, canEdit } from "@nichegen/demo-data/react";
import { nextId, toggleBookmark } from "@nichegen/demo-data";
import { formats, niches } from "@nichegen/product-config";
import {
  PageHeader,
  Button,
  Select,
  Field,
  Media,
  Textarea,
  Tabs,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Plus,
  Badge,
  EmptyState,
} from "@nichegen/ui";
export default function Blitz() {
  const { data, act } = useDemo();
  const w = useWorkspace();
  const navigate = useNavigate();
  const [niche, setNiche] = useState(w.niche);
  const [format, setFormat] = useState("All formats");
  const [view, setView] = useState("Focus");
  const [index, setIndex] = useState(0);
  const [skipped, setSkipped] = useState<string[]>([]);
  const [edited, setEdited] = useState<Record<string, string>>({});
  const rows = data.trends.filter(
    (t) =>
      t.visibility === "visible" &&
      t.niche === niche &&
      (format === "All formats" || t.format === format) &&
      !skipped.includes(t.id),
  );
  const t = rows[index % Math.max(1, rows.length)];
  const create = (id: string) => {
    const idea = data.trends.find((t) => t.id === id)!;
    let cid = "";
    if (
      act(
        "Idea turned into an original draft. Choose your own assets next.",
        (s) => {
          cid = nextId(s, "content");
          s.content.unshift({
            id: cid,
            workspaceId: w.id,
            title: edited[id] ?? idea.title,
            caption: w.brand.angles,
            format: idea.format,
            assetIds: [],
            revision: 1,
            status: "draft",
            scenes: [],
            settings: {},
            inspirationId: id,
            archived: false,
          });
        },
      )
    )
      navigate(`/app/content/${cid}/edit`);
  };
  return (
    <>
      <PageHeader
        eyebrow="BLITZ · A LITTLE CREATIVE MOMENTUM"
        title="One idea can change your direction."
        description={`A simulated suggestion queue shaped around ${w.name} and your selected niche.`}
      />
      <div className="toolbar">
        <Select
          aria-label="Suggestion niche"
          value={niche}
          options={niches}
          onChange={(e) => {
            setNiche(e.target.value);
            setIndex(0);
          }}
        />
        <Select
          aria-label="Suggestion format"
          value={format}
          options={[
            { value: "All formats", label: "All formats" },
            ...formats.map((f) => ({ value: f.id, label: f.name })),
          ]}
          onChange={(e) => setFormat(e.target.value)}
        />
        <Tabs value={view} onChange={setView} items={["Focus", "List"]} />
        <Button
          variant="ghost"
          onClick={() => {
            setSkipped([]);
            setIndex(0);
          }}
        >
          Reset queue
        </Button>
      </div>
      {!t ? (
        <EmptyState
          title="A little pause for fresh ideas"
          description="You’ve explored these suggestions. Reset the queue or try a different niche."
        />
      ) : view === "Focus" ? (
        <div className="blitz-layout">
          <div className="blitz-card media-card">
            <Media src={t.media} alt={t.title} />
            <div className="media-card-body">
              <Badge tone="orange">Simulated suggestion</Badge>
              <h3>{t.title}</h3>
            </div>
          </div>
          <div className="card stack">
            <p className="eyebrow">
              Idea {(index % rows.length) + 1} of {rows.length}
            </p>
            <h2>A starting point, in your voice.</h2>
            <p className="muted">
              Brand angle: {w.brand.angles}
              <br />
              Tone: {w.brand.tone}
            </p>
            <Field label="Edit this idea">
              <Textarea
                value={edited[t.id] ?? t.title}
                onChange={(e) =>
                  setEdited({ ...edited, [t.id]: e.target.value })
                }
              />
            </Field>
            <div className="row">
              <Button
                variant="secondary"
                onClick={() => setSkipped([...skipped, t.id])}
              >
                Skip idea
              </Button>
              <Button
                variant="secondary"
                disabled={!canEdit(data)}
                onClick={() =>
                  act("Reference save toggled.", (s) => toggleBookmark(s, t.id))
                }
              >
                <Bookmark size={14} /> Save reference
              </Button>
              <Button disabled={!canEdit(data)} onClick={() => create(t.id)}>
                <Plus size={14} /> Make a draft
              </Button>
            </div>
            <div className="blitz-actions">
              <Button
                variant="secondary"
                onClick={() =>
                  setIndex((index + rows.length - 1) % rows.length)
                }
              >
                <ChevronLeft size={15} /> Previous
              </Button>
              <Button variant="secondary" onClick={() => setIndex(index + 1)}>
                Next <ChevronRight size={15} />
              </Button>
            </div>
            <p className="note">
              No swiping is required. List view gives every idea a
              keyboard-accessible alternative.
            </p>
          </div>
        </div>
      ) : (
        <div className="stack">
          {rows.map((t) => (
            <div className="card between" key={t.id}>
              <div>
                <h3>{edited[t.id] ?? t.title}</h3>
                <small>
                  {t.niche} · {t.format} · {w.brand.tone}
                </small>
              </div>
              <div className="row">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setIndex(rows.indexOf(t));
                    setView("Focus");
                  }}
                >
                  Inspect / edit
                </Button>
                <Button disabled={!canEdit(data)} onClick={() => create(t.id)}>
                  Create draft
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
