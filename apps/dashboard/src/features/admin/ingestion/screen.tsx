import RecordScreen from "../../../shared/operations/record-screen";
import { nextId, DEMO_NOW } from "@nichegen/demo-data";
export default function Screen() {
  return (
    <RecordScreen
      config={{
        collection: "sources",
        title: "Ingestion sources",
        description:
          "Configure shared reference acquisition, budgets and simulated run history.",
        statuses: ["enabled", "paused"],
        fields: [
          { key: "niche", label: "Niche", required: true },
          { key: "creator", label: "Creator handle" },
          { key: "hashtag", label: "Hashtag" },
          { key: "schedule", label: "Schedule", required: true },
          { key: "limit", label: "Record limit", type: "number" },
          {
            key: "budget",
            label: "Run budget · illustrative USD",
            type: "number",
          },
          { key: "provider", label: "Provider reference" },
          { key: "runId", label: "Latest run ID" },
          { key: "counts", label: "Dataset counts" },
          { key: "error", label: "Validation error", type: "long" },
        ],
        notice:
          "Run now uses a fixed local dataset. Customer browsing never starts a scrape. Apify is unconfigured.",
        action: {
          label: "Simulate run now",
          run: (s, r) => {
            r.details.runId = nextId(s, "run");
            r.details.counts = "12 accepted / 2 duplicates / 1 invalid";
            r.details.error = "One row skipped: missing source URL";
            s.jobs.unshift({
              id: nextId(s, "job"),
              workspaceId: r.workspaceId,
              title: r.title,
              kind: "ingestion",
              status: "succeeded",
              model: "Local dataset preview",
              prompt: r.details.niche,
              quote: 0,
              cost: 0,
              attempts: 1,
              error: r.details.error,
              input: r.id,
              output: r.details.runId,
              startedAt: DEMO_NOW,
            });
          },
        },
      }}
    />
  );
}
