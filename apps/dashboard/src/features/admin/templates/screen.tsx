import RecordScreen from "../../../shared/operations/record-screen";
export default function Screen() {
  return (
    <RecordScreen
      config={{
        collection: "templates",
        title: "Creative templates",
        description:
          "Inspect layouts, matching owned assets, tags and versioned visibility.",
        gallery: true,
        statuses: ["visible", "hidden", "draft"],
        fields: [
          {
            key: "format",
            label: "Format",
            options: [
              "upload",
              "slideshow",
              "wall-text",
              "hook-demo",
              "green-screen",
              "ugc",
              "avatar",
              "faceless",
            ],
          },
          {
            key: "layout",
            label: "Visual layout description",
            type: "long",
            required: true,
          },
          { key: "asset", label: "Matching asset ID", required: true },
          { key: "tags", label: "Tags" },
          { key: "version", label: "Layout version", type: "number" },
        ],
      }}
    />
  );
}
