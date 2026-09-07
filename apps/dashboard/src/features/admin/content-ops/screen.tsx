import RecordScreen from "../../../shared/operations/record-screen";
export default function Screen() {
  return (
    <RecordScreen
      config={{
        collection: "public-content",
        title: "Public content operations",
        description:
          "Draft and preview changelog entries, roadmap items, incidents, guides and notices.",
        statuses: [
          "draft",
          "published",
          "planned",
          "in progress",
          "resolved",
          "archived",
        ],
        fields: [
          {
            key: "kind",
            label: "Content type",
            options: ["changelog", "roadmap", "status", "guide", "notice"],
          },
          { key: "date", label: "Publication date or phase", required: true },
          { key: "body", label: "Body", type: "long", required: true },
          {
            key: "audience",
            label: "Audience",
            options: ["Public", "Workspace"],
          },
          { key: "service", label: "Affected service" },
          { key: "incident", label: "Incident update", type: "long" },
        ],
        notice:
          "Published public records appear on the local marketing site. Guides and notices appear in the customer workspace. Nothing is deployed.",
      }}
    />
  );
}
