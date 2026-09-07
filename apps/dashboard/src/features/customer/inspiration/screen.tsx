import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDemo, canEdit } from "@nichegen/demo-data/react";
import {
  metric,
  toggleBookmark,
  nextId,
  type Trend,
} from "@nichegen/demo-data";
import { niches, platforms, formats } from "@nichegen/product-config";
import {
  PageHeader,
  Button,
  IconButton,
  SearchInput,
  Select,
  Input,
  Field,
  Media,
  Badge,
  Bookmark,
  Folder,
  Plus,
  Dialog,
  Textarea,
  Pagination,
  EmptyState,
  ExternalLink,
  Tabs,
  Alert,
} from "@nichegen/ui";
import Collections from "../collections/screen";
export default function Inspiration() {
  const { data, act } = useDemo();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [selected, setSelected] = useState(params.get("trend") ?? "");
  const [collectionDialog, setCollectionDialog] = useState(
    params.get("view") === "collections",
  );
  const [collectionTrend, setCollectionTrend] = useState<string | undefined>();
  const [q, setQ] = useState("");
  const [platform, setPlatform] = useState("All platforms");
  const [niche, setNiche] = useState("All niches");
  const [format, setFormat] = useState("All formats");
  const [sort, setSort] = useState("Relevance");
  const [view, setView] = useState("Discover");
  const [collection, setCollection] = useState("");
  const [from, setFrom] = useState("");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [page, setPage] = useState(1);
  const saved = (id: string) =>
    data.bookmarks.some(
      (b) => b.workspaceId === data.workspaceId && b.trendId === id,
    );
  const velocity = (t: Trend) =>
    t.views !== null && t.previousViews !== null
      ? (t.views - t.previousViews) /
        ((Date.parse(t.observedAt) - Date.parse(t.previousAt)) / 3600000)
      : null;
  const rows = data.trends
    .filter(
      (t) =>
        t.visibility === "visible" &&
        `${t.title} ${t.caption} ${t.creator} ${t.tags}`
          .toLowerCase()
          .includes(q.toLowerCase()) &&
        (platform === "All platforms" || t.platform === platform) &&
        (niche === "All niches" || t.niche === niche) &&
        (format === "All formats" || t.format === format) &&
        (view === "Discover" || saved(t.id)) &&
        (!collection ||
          data.collections
            .find((c) => c.id === collection)
            ?.trendIds.includes(t.id)) &&
        (!from || t.publishedAt >= from) &&
        (!min || (t.views !== null && t.views >= Number(min))) &&
        (!max || (t.views !== null && t.views <= Number(max))),
    )
    .sort((a, b) =>
      sort === "Popularity"
        ? (b.views ?? -1) - (a.views ?? -1)
        : sort === "Freshness"
          ? b.publishedAt.localeCompare(a.publishedAt)
          : sort === "Velocity"
            ? (velocity(b) ?? -Infinity) - (velocity(a) ?? -Infinity)
            : sort === "Engagement"
              ? (b.views && b.likes !== null ? b.likes / b.views : -1) -
                (a.views && a.likes !== null ? a.likes / a.views : -1)
              : 0,
    );
  const currentPage = Math.min(page, Math.max(1, Math.ceil(rows.length / 12)));
  const t = data.trends.find(
    (t) => t.id === selected && t.visibility === "visible",
  );
  const reset = () => {
    setQ("");
    setPlatform("All platforms");
    setNiche("All niches");
    setFormat("All formats");
    setSort("Relevance");
    setFrom("");
    setMin("");
    setMax("");
    setCollection("");
    setPage(1);
  };
  const draft = (t: Trend) => {
    let id = "";
    if (
      act(
        "Inspired draft created. Select your own or licensed assets next.",
        (s) => {
          id = nextId(s, "content");
          s.content.unshift({
            id,
            workspaceId: s.workspaceId,
            title: `Inspired by: ${t.title}`,
            caption: "",
            format: t.format,
            assetIds: [],
            revision: 1,
            status: "draft",
            scenes: [],
            settings: {},
            inspirationId: t.id,
            archived: false,
          });
        },
      )
    )
      navigate(`/app/content/${id}/edit`);
  };
  return (
    <>
      <PageHeader
        eyebrow="A LITTLE SPARK FOR YOUR NEXT POST"
        title="Good ideas are everywhere."
        description="Find a useful reference. Follow a fresh angle. Make the next story yours."
        action={
          <Button
            variant="secondary"
            onClick={() => {
              setCollectionTrend(undefined);
              setCollectionDialog(true);
            }}
          >
            <Folder size={14} /> Your collections
          </Button>
        }
      />
      <div className="toolbar">
        <Tabs
          value={view}
          onChange={(v) => {
            setView(v);
            setPage(1);
          }}
          items={["Discover", "Saved inspiration"]}
        />
        <span className="note">
          {data.trends.filter((t) => t.visibility === "visible").length}{" "}
          original sample references · no live scraping
        </span>
      </div>
      <div className="toolbar">
        <SearchInput
          value={q}
          onChange={(v) => {
            setQ(v);
            setPage(1);
          }}
          placeholder="Search ideas, captions or creators…"
        />
        <Select
          aria-label="Platform filter"
          value={platform}
          onChange={(e) => {
            setPlatform(e.target.value);
            setPage(1);
          }}
          options={["All platforms", ...platforms]}
        />
        <Select
          aria-label="Niche filter"
          value={niche}
          onChange={(e) => {
            setNiche(e.target.value);
            setPage(1);
          }}
          options={["All niches", ...niches]}
        />
        <Select
          aria-label="Format filter"
          value={format}
          onChange={(e) => {
            setFormat(e.target.value);
            setPage(1);
          }}
          options={[
            { value: "All formats", label: "All formats" },
            ...formats.map((f) => ({ value: f.id, label: f.name })),
          ]}
        />
        <Select
          aria-label="Sort inspiration"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          options={[
            "Relevance",
            "Popularity",
            "Freshness",
            "Engagement",
            "Velocity",
          ]}
        />
      </div>
      <details
        className="card"
        style={{ padding: "12px 16px", marginBottom: 22 }}
      >
        <summary className="note" style={{ cursor: "pointer" }}>
          Refine by age, views and collection
        </summary>
        <div className="form-grid" style={{ marginTop: 16 }}>
          <Field label="Published on or after">
            <Input
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </Field>
          <Field label="Collection">
            <Select
              value={collection}
              onChange={(e) => setCollection(e.target.value)}
              options={[
                { value: "", label: "All collections" },
                ...data.collections
                  .filter((c) => c.workspaceId === data.workspaceId)
                  .map((c) => ({ value: c.id, label: c.title })),
              ]}
            />
          </Field>
          <Field label="Minimum available views">
            <Input
              type="number"
              min={0}
              value={min}
              onChange={(e) => setMin(e.target.value)}
            />
          </Field>
          <Field label="Maximum available views">
            <Input
              type="number"
              min={min || 0}
              value={max}
              onChange={(e) => setMax(e.target.value)}
            />
          </Field>
        </div>
        <p className="note" style={{ marginTop: 12 }}>
          Velocity needs two dated measurements. Engagement sort uses supplied
          likes ÷ views; missing and zero denominators are excluded. No
          prediction of virality.
        </p>
      </details>
      {[
        q,
        platform !== "All platforms" && platform,
        niche !== "All niches" && niche,
        format !== "All formats" && format,
        from,
        min && `≥ ${min} views`,
        max && `≤ ${max} views`,
        collection && "Collection selected",
      ].some(Boolean) && (
        <div className="filter-chips">
          {[
            q,
            platform !== "All platforms" && platform,
            niche !== "All niches" && niche,
            format !== "All formats" && format,
            from,
            min && `≥ ${min} views`,
            max && `≤ ${max} views`,
            collection && "Collection selected",
          ]
            .filter(Boolean)
            .map((v, i) => (
              <Badge key={i} tone="orange">
                {v}
              </Badge>
            ))}
          <button onClick={reset}>Clear all filters ×</button>
        </div>
      )}
      <div className="media-grid">
        {rows.slice((currentPage - 1) * 12, currentPage * 12).map((t) => (
          <article className="media-card" key={t.id}>
            <button className="media-open" onClick={() => setSelected(t.id)}>
              <Media src={t.media} alt={t.title} />
              <div className="media-card-body">
                <small>@{t.creator}</small>
                <h3>{t.title}</h3>
                <div className="media-metrics">
                  <span>◉ {metric(t.views)}</span>
                  <span>♡ {metric(t.likes)}</span>
                  <span>{t.format}</span>
                </div>
              </div>
            </button>
            <div className="media-overlay">
              <Badge>{t.platform}</Badge>
              <IconButton
                label={saved(t.id) ? "Remove bookmark" : "Save inspiration"}
                className={saved(t.id) ? "saved" : ""}
                disabled={!canEdit(data)}
                onClick={() =>
                  act(
                    saved(t.id)
                      ? "Reference removed from saved inspiration."
                      : "Reference saved.",
                    (s) => toggleBookmark(s, t.id),
                  )
                }
              >
                <Bookmark
                  size={14}
                  fill={saved(t.id) ? "currentColor" : "none"}
                />
              </IconButton>
            </div>
          </article>
        ))}
      </div>
      {!rows.length && (
        <EmptyState
          title={
            view === "Discover"
              ? "No references match just yet"
              : "A little space for your favorite ideas"
          }
          description="Try different filters or save a reference from Discover."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                reset();
                setView("Discover");
              }}
            >
              Explore all inspiration
            </Button>
          }
        />
      )}
      <Pagination
        page={currentPage}
        total={rows.length}
        pageSize={12}
        onChange={setPage}
      />
      <Dialog
        open={Boolean(t)}
        onClose={() => setSelected("")}
        title={t?.title ?? "Inspiration detail"}
        description="Fictional source reference · original NicheGen media · metrics are synthetic"
        wide
      >
        {t && (
          <div className="split-panel">
            <Media src={t.media} alt={t.title} className="detail-image" />
            <div className="stack">
              <div className="row">
                <Badge>{t.platform}</Badge>
                <Badge>{t.niche}</Badge>
                <Badge>{t.format}</Badge>
              </div>
              <p>{t.caption}</p>
              <div className="grid-3">
                <div>
                  <small>Views</small>
                  <h3>{metric(t.views)}</h3>
                </div>
                <div>
                  <small>Likes</small>
                  <h3>{metric(t.likes)}</h3>
                </div>
                <div>
                  <small>Comments</small>
                  <h3>{metric(t.comments)}</h3>
                </div>
              </div>
              <small>
                Published {t.publishedAt.slice(0, 10)} · observed{" "}
                {t.observedAt.slice(0, 10)}
              </small>
              <details>
                <summary>Measurement snapshots</summary>
                <p className="note">
                  5 Sep: {metric(t.previousViews)} views
                  <br />6 Sep: {metric(t.views)} views
                  <br />
                  Velocity:{" "}
                  {velocity(t) === null
                    ? "Unavailable — two observations needed"
                    : `${velocity(t)!.toFixed(1)} views/hour (sample)`}
                </p>
              </details>
              <a
                href={t.source}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Fictional source placeholder (example.com){" "}
                <ExternalLink size={13} />
              </a>
              <Field label="Private workspace note">
                <Textarea
                  key={`${t.id}-${data.workspaceId}`}
                  defaultValue={
                    data.notes.find(
                      (n) =>
                        n.trendId === t.id &&
                        n.workspaceId === data.workspaceId,
                    )?.text ?? ""
                  }
                  disabled={!canEdit(data)}
                  onBlur={(e) =>
                    act("Note saved in this workspace.", (s) => {
                      s.notes = s.notes.filter(
                        (n) =>
                          !(
                            n.trendId === t.id &&
                            n.workspaceId === s.workspaceId
                          ),
                      );
                      s.notes.push({
                        workspaceId: s.workspaceId,
                        trendId: t.id,
                        text: e.target.value,
                      });
                    })
                  }
                />
              </Field>
              <div className="row">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setCollectionTrend(t.id);
                    setCollectionDialog(true);
                  }}
                >
                  <Folder size={14} /> Add to collection
                </Button>
                <Button disabled={!canEdit(data)} onClick={() => draft(t)}>
                  <Plus size={14} /> Create inspired draft
                </Button>
              </div>
              <Alert>
                Keep the idea, use your own media. Saving a reference never
                grants a license to repost it.
              </Alert>
            </div>
          </div>
        )}
      </Dialog>
      <Collections
        open={collectionDialog}
        onClose={() => setCollectionDialog(false)}
        trendId={collectionTrend}
      />
    </>
  );
}
