import { useState } from "react";
import { useDemo } from "@nichegen/demo-data/react";
import {
  Field,
  Input,
  Select,
  Textarea,
  Button,
  Alert,
  Badge,
} from "@nichegen/ui";
import type { EditorProps } from "../editor-controls/types";
import SlideshowEditor from "../editor-slideshow/screen";
export function ScriptEditor({
  variant,
  ...props
}: EditorProps & { variant: "ugc" | "avatar" | "faceless" }) {
  const { data } = useDemo();
  const { draft, setting } = props;
  const [job, setJob] = useState("");
  const [failure, setFailure] = useState("success");
  return (
    <div className="stack">
      <h3>
        {variant === "ugc"
          ? "A creator-style product story"
          : variant === "avatar"
            ? "A consistent character, a clear script"
            : "Let the story lead, without a talking head"}
      </h3>
      {variant === "ugc" && (
        <Field label="Product and approved claim">
          <Input
            value={draft.settings.product ?? ""}
            onChange={(e) => setting("product", e.target.value)}
          />
        </Field>
      )}
      <Field label="Script">
        <Textarea
          value={draft.settings.script ?? ""}
          onChange={(e) => setting("script", e.target.value)}
          placeholder="Write the story in your brand’s own voice…"
        />
      </Field>
      {variant !== "faceless" && (
        <Field
          label={
            variant === "avatar"
              ? "Avatar reference"
              : "Character / permitted reference"
          }
        >
          <Select
            value={draft.settings.character ?? ""}
            options={[
              { value: "", label: "Choose a demo character" },
              ...data.influencers
                .filter(
                  (i) => !i.archived && i.workspaceId === data.workspaceId,
                )
                .map((i) => ({ value: i.id, label: i.title })),
            ]}
            onChange={(e) => setting("character", e.target.value)}
          />
        </Field>
      )}
      <div className="form-grid">
        <Field label="Voice preview">
          <Select
            value={draft.settings.voice ?? "Calm demo voice"}
            options={["Calm demo voice", "Bright demo voice", "No narration"]}
            onChange={(e) => setting("voice", e.target.value)}
          />
        </Field>
        <Field label="Language">
          <Select
            value={draft.settings.language ?? "English"}
            options={["English", "Spanish", "French"]}
            onChange={(e) => setting("language", e.target.value)}
          />
        </Field>
        <Field label="Model (simulation)">
          <Select
            value={draft.settings.model ?? "Studio preview"}
            options={["Studio preview", "Motion preview"]}
            onChange={(e) => setting("model", e.target.value)}
          />
        </Field>
        <Field label="Preview outcome">
          <Select
            value={failure}
            options={["success", "failure"]}
            onChange={(e) => setFailure(e.target.value)}
          />
        </Field>
      </div>
      <SlideshowEditor {...props} />
      <div className="row">
        <Badge tone="orange">
          Illustrative quote · {Math.max(1, draft.scenes.length) * 12} credits
        </Badge>
        <Button
          disabled={job === "Preparing…" || job === "Building…"}
          onClick={() => {
            if (!draft.settings.script?.trim()) {
              setJob("Add a script before preparation.");
              return;
            }
            if (variant !== "faceless" && !draft.settings.character) {
              setJob("Choose a permitted character reference first.");
              return;
            }
            setJob("Preparing…");
            setTimeout(() => setJob("Building…"), 400);
            setTimeout(() => {
              setJob(
                failure === "success"
                  ? "Simulated ready · browser preview only, no rendered file."
                  : "Simulated build failed · adjust the script or settings and retry.",
              );
              setting("buildState", failure === "success" ? "ready" : "failed");
            }, 1000);
          }}
        >
          Simulate preparation / build
        </Button>
      </div>
      {job && (
        <Alert tone={job.includes("failed") ? "error" : "info"}>{job}</Alert>
      )}
    </div>
  );
}
export default function UGC(props: EditorProps) {
  return <ScriptEditor {...props} variant="ugc" />;
}
