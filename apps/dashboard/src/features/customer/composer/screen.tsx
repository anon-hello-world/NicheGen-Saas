import { useEffect, useState } from "react";
import {
  useParams,
  useSearchParams,
  useNavigate,
  Link,
} from "react-router-dom";
import { useDemo, canEdit } from "@nichegen/demo-data/react";
import { type Content, nextId, saveContent } from "@nichegen/demo-data";
import { formats } from "@nichegen/product-config";
import {
  PageHeader,
  Select,
  Field,
  Input,
  Textarea,
  Media,
  Alert,
  Clapperboard,
  Badge,
} from "@nichegen/ui";
import AssetPicker from "../editor-controls/asset-picker";
import EditorToolbar from "../editor-controls/editor-toolbar";
import Slideshow from "../editor-slideshow/screen";
import WallText from "../editor-wall-text/screen";
import HookDemo from "../editor-hook-demo/screen";
import GreenScreen from "../editor-green-screen/screen";
import UGC from "../editor-ugc/screen";
import Avatar from "../editor-avatar/screen";
import Faceless from "../editor-faceless/screen";
import PublishingReview from "../publishing/review-dialog";
import { UploadAssets } from "../library/screen";
export default function Composer() {
  const { id } = useParams();
  const { data, act } = useDemo();
  const [params] = useSearchParams();
  const existing = data.content.find(
    (c) => c.id === id && c.workspaceId === data.workspaceId,
  );
  const initial: Content = existing
    ? structuredClone(existing)
    : {
        id: "",
        workspaceId: data.workspaceId,
        title: "",
        caption: "",
        format: params.get("format") ?? "upload",
        assetIds: [],
        revision: 1,
        status: "draft",
        scenes: [],
        settings: {
          theme: "Warm",
          position: "center",
          crop: "cover",
          alignment: "center",
          typography: "Geist",
        },
        archived: false,
      };
  const [draft, setDraft] = useState(initial);
  const [base, setBase] = useState(initial);
  const [history, setHistory] = useState<Content[]>([]);
  const [review, setReview] = useState(params.get("panel") === "schedule");
  const navigate = useNavigate();
  const dirty = JSON.stringify(draft) !== JSON.stringify(base);
  const enabled = canEdit(data);
  useEffect(() => {
    if (!dirty) return;
    const leave = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", leave);
    return () => window.removeEventListener("beforeunload", leave);
  }, [dirty]);
  const change = (patch: Partial<Content>) => {
    setHistory((h) => [...h.slice(-19), structuredClone(draft)]);
    setDraft({ ...draft, ...patch });
  };
  const setting = (k: string, v: string) =>
    change({ settings: { ...draft.settings, [k]: v } });
  const save = (reviewAfter = false) => {
    let result = draft;
    const ok = act("Draft saved locally.", (s) => {
      result = { ...draft, id: draft.id || nextId(s, "content") };
      saveContent(s, result);
      result = structuredClone(s.content.find((c) => c.id === result.id)!);
    });
    if (ok) {
      setDraft(result);
      setBase(result);
      setHistory([]);
      if (!id)
        navigate(
          `/app/content/${result.id}/edit?${reviewAfter ? "panel=schedule&" : ""}${params.get("date") ? "date=" + params.get("date") : ""}`,
          { replace: true },
        );
      else if (reviewAfter) setReview(true);
    }
    return ok;
  };
  const components: Record<string, typeof Slideshow> = {
    slideshow: Slideshow,
    "wall-text": WallText,
    "hook-demo": HookDemo,
    "green-screen": GreenScreen,
    ugc: UGC,
    avatar: Avatar,
    faceless: Faceless,
  };
  const Editor = components[draft.format];
  const previewAsset = data.assets.find(
    (a) =>
      a.id ===
      (draft.settings.background ||
        draft.scenes[Number(draft.settings.previewScene ?? 0)]?.assetId ||
        draft.assetIds[0]),
  );
  const foreground = data.assets.find(
    (a) => a.id === draft.settings.foreground,
  );
  if (id && !existing)
    return (
      <Alert tone="error">
        This draft is missing or belongs to another workspace.{" "}
        <Link to="/app/content">Return to content</Link>
      </Alert>
    );
  return (
    <>
      <PageHeader
        eyebrow="YOUR STORY, YOUR WAY"
        title={
          draft.id
            ? "A little room to make it yours."
            : "Start with something original."
        }
        description="Choose a format, shape your draft and review each destination. All generation and rendering are previews."
        action={
          <Link className="btn btn-secondary" to="/app/content">
            Back to content
          </Link>
        }
      />
      <div className="editor-format-grid">
        {formats.map((f) => (
          <button
            key={f.id}
            className={draft.format === f.id ? "selected" : ""}
            disabled={!enabled}
            onClick={() => change({ format: f.id })}
          >
            <Clapperboard size={18} />
            {f.name}
          </button>
        ))}
      </div>
      <EditorToolbar
        dirty={dirty}
        disabled={!enabled}
        save={() => save()}
        undo={() => {
          const previous = history.at(-1);
          if (previous) {
            setDraft(previous);
            setHistory(history.slice(0, -1));
          }
        }}
        revert={() => {
          setDraft(structuredClone(base));
          setHistory([]);
        }}
        schedule={() => save(true)}
      />
      {draft.inspirationId && (
        <Alert>
          Inspired by a saved reference. Its source is retained; its media has
          not been imported or licensed.
        </Alert>
      )}
      <div className="editor-layout">
        <fieldset
          className="card stack"
          disabled={!enabled}
          style={{ border: "1px solid var(--line)", margin: 0 }}
        >
          <Field label="Content title">
            <Input
              required
              maxLength={140}
              value={draft.title}
              onChange={(e) => change({ title: e.target.value })}
              placeholder="Give your idea a name…"
            />
          </Field>
          <Field
            label="Creative template"
            hint="Visible workspace templates from Admin → Templates. Assets retain their original ownership."
          >
            <Select
              value={draft.settings.templateId ?? ""}
              options={[
                { value: "", label: "Start without a template" },
                ...data.records.templates
                  .filter(
                    (t) =>
                      t.status === "visible" &&
                      t.workspaceId === data.workspaceId &&
                      t.details.format === draft.format,
                  )
                  .map((t) => ({ value: t.id, label: t.title })),
              ]}
              onChange={(e) => {
                const t = data.records.templates.find(
                  (t) => t.id === e.target.value,
                );
                if (!t) {
                  setting("templateId", "");
                  return;
                }
                const asset = data.assets.find(
                  (a) =>
                    a.id === t.details.asset &&
                    a.workspaceId === data.workspaceId,
                );
                change({
                  settings: {
                    ...draft.settings,
                    templateId: t.id,
                    layout: t.details.layout,
                  },
                  assetIds: asset
                    ? [...new Set([...draft.assetIds, asset.id])]
                    : draft.assetIds,
                  scenes: draft.scenes.length
                    ? draft.scenes
                    : [
                        {
                          id: "template-scene",
                          title: draft.title || t.title,
                          body: t.details.layout,
                          assetId: asset?.id ?? "",
                          duration: 5,
                        },
                      ],
                });
              }}
            />
          </Field>
          <Field label="Caption">
            <Textarea
              value={draft.caption}
              maxLength={5000}
              onChange={(e) => change({ caption: e.target.value })}
              placeholder="Add your perspective, in your own voice."
            />
          </Field>
          <AssetPicker
            selected={draft.assetIds}
            onChange={(assetIds) => change({ assetIds })}
          />
          {draft.assetIds.length > 0 && (
            <div className="row">
              {draft.assetIds.map((id) => (
                <Badge key={id}>
                  {data.assets.find((a) => a.id === id)?.title ??
                    "Asset unavailable"}
                </Badge>
              ))}
            </div>
          )}
          {Editor ? (
            <Editor draft={draft} change={change} setting={setting} />
          ) : (
            <UploadAssets
              onUploaded={(id) => change({ assetIds: [...draft.assetIds, id] })}
            />
          )}
        </fieldset>
        <aside className="editor-preview card">
          <div className="between">
            <h3>Platform-style preview</h3>
            <Badge>Local composition</Badge>
          </div>
          <div
            className="phone-preview"
            style={{
              background:
                draft.settings.theme === "Fresh"
                  ? "#e8f0dc"
                  : draft.settings.theme === "Minimal"
                    ? "#fff"
                    : "#f4eadd",
            }}
          >
            {draft.format === "upload" &&
            previewAsset?.kind === "video" &&
            previewAsset.src ? (
              <video
                controls
                src={previewAsset.src}
                style={{ height: "100%", width: "100%", objectFit: "contain" }}
              />
            ) : (
              <Media
                src={previewAsset?.poster}
                alt={draft.title || "Original content preview"}
                style={{
                  objectFit:
                    draft.settings.crop === "contain" ? "contain" : "cover",
                }}
              />
            )}
            {foreground?.poster && draft.format === "green-screen" && (
              <img
                src={foreground.poster}
                alt="Foreground composition layer"
                style={{
                  position: "absolute",
                  width: `${Math.min(100, Number(draft.settings.scale ?? 70))}%`,
                  top:
                    draft.settings.position === "top"
                      ? 0
                      : draft.settings.position === "center"
                        ? "25%"
                        : undefined,
                  bottom: draft.settings.position === "bottom" ? 0 : undefined,
                  left: "5%",
                  maxHeight: "60%",
                  objectFit: "contain",
                }}
              />
            )}
            {draft.format !== "upload" && (
              <div
                className="phone-copy"
                style={{
                  top:
                    draft.settings.position === "top"
                      ? "8%"
                      : draft.settings.position === "bottom"
                        ? "60%"
                        : "25%",
                  textAlign: (draft.settings.alignment ?? "center") as
                    "center" | "left" | "right",
                  fontFamily:
                    draft.settings.typography === "Georgia"
                      ? "Georgia,serif"
                      : draft.settings.typography === "Monospace"
                        ? "monospace"
                        : undefined,
                }}
              >
                <h3>
                  {draft.settings.overlay ||
                    draft.settings.hook ||
                    draft.scenes[Number(draft.settings.previewScene ?? 0)]
                      ?.title ||
                    draft.title ||
                    "Your next good idea"}
                </h3>
                <p>
                  {draft.scenes[Number(draft.settings.previewScene ?? 0)]
                    ?.body ||
                    draft.settings.script ||
                    "Add your original copy and owned media."}
                </p>
              </div>
            )}
          </div>
          <p className="note">
            {draft.format === "upload"
              ? "Original media preview."
              : "Illustrative browser composition, not a rendered downloadable video."}{" "}
            {draft.assetIds.length
              ? "Save your draft before review."
              : "Choose owned or licensed media to schedule."}
          </p>
        </aside>
      </div>
      <PublishingReview
        contentId={draft.id}
        open={review}
        onClose={() => setReview(false)}
      />
    </>
  );
}
