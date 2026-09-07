import type { EditorProps } from "../editor-controls/types";
import { ScriptEditor } from "../editor-ugc/screen";
export default function Avatar(props: EditorProps) {
  return <ScriptEditor {...props} variant="avatar" />;
}
