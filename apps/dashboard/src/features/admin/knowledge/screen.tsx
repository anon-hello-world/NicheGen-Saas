import RecordScreen from "../../../shared/operations/record-screen";
export default function Screen() {
  return (
    <RecordScreen
      config={{
        collection: "knowledge",
        title: "Knowledge and brand context",
        description:
          "Review versioned retrieval entries and the facts available to future assistants.",
        statuses: ["draft", "published", "archived"],
        fields: [
          {
            key: "context",
            label: "Context category",
            options: ["Brand voice", "Approved claims", "Company information"],
          },
          { key: "body", label: "Entry content", type: "long", required: true },
          { key: "scope", label: "Workspace scope" },
          { key: "indexing", label: "Indexing status" },
        ],
        action: {
          label: "Simulate indexing",
          run: (_s, r) => {
            r.details.indexing = "Indexed · local simulation";
          },
        },
        notice:
          "No embedding or retrieval provider is connected. Publication and indexing are local review states.",
      }}
    />
  );
}
