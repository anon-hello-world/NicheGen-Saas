import { Button, Badge } from "@nichegen/ui";
export default function EditorToolbar({
  dirty,
  save,
  revert,
  undo,
  schedule,
  disabled,
}: {
  dirty: boolean;
  save: () => void;
  revert: () => void;
  undo: () => void;
  schedule: () => void;
  disabled: boolean;
}) {
  return (
    <div className="toolbar">
      <Badge tone={dirty ? "orange" : "green"}>
        {dirty ? "Unsaved changes" : "Draft saved"}
      </Badge>
      <Button variant="secondary" onClick={undo} disabled={disabled || !dirty}>
        Undo
      </Button>
      <Button
        variant="secondary"
        onClick={revert}
        disabled={disabled || !dirty}
      >
        Revert
      </Button>
      <Button onClick={save} disabled={disabled}>
        Save draft
      </Button>
      <Button variant="secondary" onClick={schedule} disabled={disabled}>
        Review schedule
      </Button>
    </div>
  );
}
