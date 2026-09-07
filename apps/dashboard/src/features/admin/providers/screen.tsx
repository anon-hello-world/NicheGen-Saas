import RecordScreen from "../../../shared/operations/record-screen";
export default function Screen() {
  return (
    <RecordScreen
      config={{
        collection: "providers",
        title: "Provider configuration",
        description:
          "Review proposed model capabilities, pricing inputs and operational limits.",
        statuses: ["disabled", "preview enabled", "degraded"],
        fields: [
          { key: "capability", label: "Capabilities" },
          { key: "model", label: "Model reference" },
          { key: "quote", label: "Credit quote", type: "number" },
          { key: "concurrency", label: "Concurrency limit", type: "number" },
          {
            key: "spendLimit",
            label: "Spend limit · illustrative USD",
            type: "number",
          },
          { key: "error", label: "Latest provider error", type: "long" },
        ],
        notice:
          "Secret configured: No for every provider. No credential fields exist here. Preview flags cannot enable a live integration.",
      }}
    />
  );
}
