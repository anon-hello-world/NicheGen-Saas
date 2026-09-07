import RecordScreen from "../../../shared/operations/record-screen";
export default function Screen() {
  return (
    <RecordScreen
      config={{
        collection: "base-characters",
        title: "Base character collection",
        description:
          "Curate permitted creative references and inspect related influencer records.",
        gallery: true,
        statuses: ["visible", "hidden", "draft"],
        fields: [
          {
            key: "appearance",
            label: "Appearance direction",
            type: "long",
            required: true,
          },
          { key: "references", label: "Reference provenance", type: "long" },
          { key: "permitted", label: "Permitted usage", required: true },
          { key: "influencer", label: "Related influencer ID" },
        ],
      }}
    />
  );
}
