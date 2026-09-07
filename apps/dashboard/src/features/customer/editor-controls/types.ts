import type { Content } from "@nichegen/demo-data";
export interface EditorProps {
  draft: Content;
  change: (patch: Partial<Content>) => void;
  setting: (key: string, value: string) => void;
}
