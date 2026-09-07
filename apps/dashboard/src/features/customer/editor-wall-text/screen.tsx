import { Field, Textarea, Select, Input } from "@nichegen/ui";
import type { EditorProps } from "../editor-controls/types";
import AssetPicker from "../editor-controls/asset-picker";
export default function WallText({ draft, change, setting }: EditorProps) {
  return (
    <div className="stack">
      <h3>A background. A line worth sharing.</h3>
      <AssetPicker
        selected={draft.assetIds.slice(0, 1)}
        multiple={false}
        label="Background image"
        kind="image"
        onChange={(assetIds) => change({ assetIds })}
      />
      <Field label="Text overlay">
        <Textarea
          value={draft.settings.overlay ?? draft.title}
          onChange={(e) => setting("overlay", e.target.value)}
        />
      </Field>
      <div className="form-grid">
        {[
          ["typography", ["Geist", "Georgia", "Monospace"]],
          ["alignment", ["left", "center", "right"]],
          ["position", ["top", "center", "bottom"]],
          ["crop", ["cover", "contain"]],
        ].map(([key, options]) => (
          <Field key={String(key)} label={String(key)}>
            <Select
              options={options as string[]}
              value={draft.settings[String(key)] ?? (options as string[])[0]}
              onChange={(e) => setting(String(key), e.target.value)}
            />
          </Field>
        ))}
        <Field label="Duration in seconds (video preview)">
          <Input
            type="number"
            min={1}
            max={180}
            value={draft.settings.duration ?? "8"}
            onChange={(e) => setting("duration", e.target.value)}
          />
        </Field>
      </div>
    </div>
  );
}
