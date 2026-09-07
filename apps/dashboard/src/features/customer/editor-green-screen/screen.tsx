import { Field, Input, Textarea, Select, Alert } from "@nichegen/ui";
import type { EditorProps } from "../editor-controls/types";
import AssetPicker from "../editor-controls/asset-picker";
export default function GreenScreen({ draft, change, setting }: EditorProps) {
  const pick = (key: string, ids: string[]) =>
    change({
      settings: { ...draft.settings, [key]: ids[0] ?? "" },
      assetIds: [...new Set([...draft.assetIds, ...ids])],
    });
  return (
    <div className="stack">
      <h3>Build a layered scene.</h3>
      <AssetPicker
        multiple={false}
        selected={draft.settings.foreground ? [draft.settings.foreground] : []}
        label="Foreground asset"
        onChange={(ids) => pick("foreground", ids)}
      />
      <AssetPicker
        multiple={false}
        selected={draft.settings.background ? [draft.settings.background] : []}
        label="Background asset"
        onChange={(ids) => pick("background", ids)}
      />
      {(!draft.settings.foreground || !draft.settings.background) && (
        <Alert tone="warning">
          Missing {!draft.settings.foreground ? "foreground" : ""}
          {!draft.settings.foreground && !draft.settings.background
            ? " and "
            : ""}
          {!draft.settings.background ? "background" : ""}. The preview is an
          illustration of the composition, not a rendered green-screen output.
        </Alert>
      )}
      <div className="form-grid">
        <Field label="Foreground scale (%)">
          <Input
            type="range"
            min={20}
            max={150}
            value={draft.settings.scale ?? "70"}
            onChange={(e) => setting("scale", e.target.value)}
          />
          <small>{draft.settings.scale ?? 70}%</small>
        </Field>
        <Field label="Position">
          <Select
            value={draft.settings.position ?? "bottom"}
            options={["top", "center", "bottom"]}
            onChange={(e) => setting("position", e.target.value)}
          />
        </Field>
        <Field label="Crop">
          <Select
            value={draft.settings.crop ?? "contain"}
            options={["contain", "cover"]}
            onChange={(e) => setting("crop", e.target.value)}
          />
        </Field>
        <Field label="Audio volume (%)">
          <Input
            type="range"
            min={0}
            max={100}
            value={draft.settings.volume ?? "60"}
            onChange={(e) => setting("volume", e.target.value)}
          />
        </Field>
      </div>
      <AssetPicker
        multiple={false}
        selected={draft.settings.audio ? [draft.settings.audio] : []}
        label="Permitted audio reference"
        kind="audio"
        onChange={(ids) => pick("audio", ids)}
      />
      <Field label="Scene text">
        <Textarea
          value={draft.settings.overlay ?? ""}
          onChange={(e) => setting("overlay", e.target.value)}
        />
      </Field>
    </div>
  );
}
