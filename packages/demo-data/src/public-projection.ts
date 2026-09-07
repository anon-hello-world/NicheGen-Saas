import type { DemoState, RecordItem } from "./index";
/** Explicit public whitelist: never project workspace records, operator history or arbitrary detail fields. */
export function publicProjection(data: DemoState): RecordItem[] {
  return data.records["public-content"]
    .filter(
      (r) =>
        r.details.audience === "Public" &&
        ["changelog", "roadmap", "status"].includes(r.details.kind) &&
        ["published", "planned", "in progress", "resolved"].includes(r.status),
    )
    .map((r) => ({
      id: r.id,
      workspaceId: "",
      title: r.title,
      status: r.status,
      details: {
        audience: "Public",
        kind: r.details.kind,
        date: r.details.date,
        body: r.details.body,
        incident: r.details.incident ?? "",
      },
      history: [],
      version: r.version,
    }));
}
