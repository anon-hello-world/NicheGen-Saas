import { useDemo } from "@nichegen/demo-data/react";
import {
  Button,
  Field,
  Input,
  Textarea,
  Select,
  Media,
  Plus,
  Confirm,
} from "@nichegen/ui";
import type { EditorProps } from "../editor-controls/types";
import AssetPicker from "../editor-controls/asset-picker";
export default function SlideshowEditor({
  draft,
  change,
  setting,
}: EditorProps) {
  const { data } = useDemo();
  const active = Number(draft.settings.previewScene ?? 0);
  const setActive = (i: number) => setting("previewScene", String(i));
  const index = Math.min(active, Math.max(0, draft.scenes.length - 1));
  const scene = draft.scenes[index];
  const update = (patch: Partial<typeof scene>) =>
    change({
      scenes: draft.scenes.map((s, i) =>
        i === index ? { ...s, ...patch } : s,
      ),
    });
  const reorder = (offset: number) => {
    const scenes = [...draft.scenes];
    const target = index + offset;
    if (target < 0 || target >= scenes.length) return;
    [scenes[target], scenes[index]] = [scenes[index], scenes[target]];
    change({
      scenes,
      settings: { ...draft.settings, previewScene: String(target) },
    });
  };
  return (
    <div className="stack">
      <div className="between">
        <h3>Your slides</h3>
        <Button
          variant="secondary"
          onClick={() => {
            change({
              scenes: [
                ...draft.scenes,
                {
                  id: `scene-${Date.now()}`,
                  title: "A new perspective",
                  body: "Add your next thought.",
                  assetId: "",
                  duration: 5,
                },
              ],
              settings: {
                ...draft.settings,
                previewScene: String(draft.scenes.length),
              },
            });
          }}
        >
          <Plus size={14} /> Add slide
        </Button>
      </div>
      <div className="scene-list">
        {draft.scenes.map((s, i) => (
          <button
            className={`scene-item ${i === index ? "active" : ""}`}
            key={s.id}
            onClick={() => setActive(i)}
          >
            <Media
              src={data.assets.find((a) => a.id === s.assetId)?.poster}
              alt={`Slide ${i + 1}`}
            />
            {i + 1}. {s.title}
          </button>
        ))}
      </div>
      {scene ? (
        <>
          <Field label="Slide title">
            <Input
              value={scene.title}
              onChange={(e) => update({ title: e.target.value })}
            />
          </Field>
          <Field label="Slide body">
            <Textarea
              value={scene.body}
              onChange={(e) => update({ body: e.target.value })}
            />
          </Field>
          <AssetPicker
            selected={scene.assetId ? [scene.assetId] : []}
            multiple={false}
            label="Slide image"
            kind="image"
            onChange={(ids) => {
              change({
                scenes: draft.scenes.map((s, i) =>
                  i === index ? { ...s, assetId: ids[0] ?? "" } : s,
                ),
                assetIds: [...new Set([...draft.assetIds, ...ids])],
              });
            }}
          />
          <div className="row">
            <Button
              variant="secondary"
              disabled={index === 0}
              onClick={() => reorder(-1)}
            >
              Move earlier
            </Button>
            <Button
              variant="secondary"
              disabled={index === draft.scenes.length - 1}
              onClick={() => reorder(1)}
            >
              Move later
            </Button>
            <Confirm
              title="Remove this slide?"
              message="The slide is removed from this draft. Undo can restore it before saving."
              onConfirm={() =>
                change({ scenes: draft.scenes.filter((_, i) => i !== index) })
              }
            >
              <Button variant="ghost">Remove slide</Button>
            </Confirm>
          </div>
        </>
      ) : (
        <p className="muted">
          Add a slide to begin. No images are imported from inspiration.
        </p>
      )}
      <div className="form-grid">
        {[
          ["theme", ["Warm", "Fresh", "Minimal"]],
          ["position", ["top", "center", "bottom"]],
          ["crop", ["cover", "contain"]],
        ].map(([key, options]) => (
          <Field key={String(key)} label={`Slide ${key}`}>
            <Select
              value={draft.settings[String(key)] ?? (options as string[])[0]}
              options={options as string[]}
              onChange={(e) => setting(String(key), e.target.value)}
            />
          </Field>
        ))}
      </div>
      <Button
        variant="secondary"
        onClick={() => setting("exportPreview", "shown")}
      >
        Show export preview
      </Button>
      {draft.settings.exportPreview === "shown" && (
        <p className="note">
          The adjacent browser composition is your export preview. Full
          video/image rendering and downloadable exports are deferred.
        </p>
      )}
    </div>
  );
}
