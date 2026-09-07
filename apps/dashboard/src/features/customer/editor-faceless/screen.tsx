import type { EditorProps } from "../editor-controls/types";
import { ScriptEditor } from "../editor-ugc/screen";
export default function Faceless(props: EditorProps) {
  return <ScriptEditor {...props} variant="faceless" />;
}
