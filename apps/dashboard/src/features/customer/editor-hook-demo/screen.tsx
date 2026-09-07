import { Field, Input, Textarea, Button } from "@nichegen/ui";
import type { EditorProps } from "../editor-controls/types";
import SlideshowEditor from "../editor-slideshow/screen";
import { UploadAssets } from "../library/screen";
export default function HookDemo(props: EditorProps) {
  const { draft, change, setting } = props;
  return (
    <div className="stack">
      <h3>Hook, then show the useful moment.</h3>
      <Field label="Opening hook">
        <Input
          value={draft.settings.hook ?? draft.title}
          onChange={(e) => setting("hook", e.target.value)}
        />
      </Field>
      <Field label="Captions / subtitles">
        <Textarea
          value={draft.settings.subtitles ?? ""}
          onChange={(e) => setting("subtitles", e.target.value)}
        />
      </Field>
      <Field label="Call to action">
        <Input
          value={draft.settings.cta ?? ""}
          onChange={(e) => setting("cta", e.target.value)}
        />
      </Field>
      <details>
        <summary>Upload your own demo footage</summary>
        <UploadAssets
          onUploaded={(id) => change({ assetIds: [...draft.assetIds, id] })}
        />
      </details>
      <SlideshowEditor {...props} />
      <div className="card">
        <h3>Scene timeline</h3>
        <div className="row">
          {draft.scenes.map((s) => (
            <span key={s.id} className="badge">
              {s.title.slice(0, 18)} · {s.duration}s
            </span>
          ))}
        </div>
        <p className="note">
          Total preview duration:{" "}
          {draft.scenes.reduce((n, s) => n + s.duration, 0)} seconds. Final
          rendering is not connected.
        </p>
        <Button variant="ghost" onClick={() => setting("timeline", "reviewed")}>
          Review timeline
        </Button>
        {draft.settings.timeline === "reviewed" && (
          <p className="note">
            Scene order reviewed locally. Save the draft to preserve these
            choices.
          </p>
        )}
      </div>
    </div>
  );
}
