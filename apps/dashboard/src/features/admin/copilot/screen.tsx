import RecordScreen from "../../../shared/operations/record-screen";
export default function Screen() {
  return (
    <RecordScreen
      config={{
        collection: "copilot",
        title: "Copilot conversations",
        description:
          "Inspect fictional threads, workspace context and quality feedback.",
        create: false,
        statuses: ["reviewed", "needs review", "archived"],
        fields: [
          { key: "messages", label: "Fictional conversation", type: "long" },
          {
            key: "feedback",
            label: "Review feedback",
            options: ["Helpful", "Needs improvement", "Unrated"],
          },
          { key: "access", label: "Support access note", type: "long" },
        ],
        notice:
          "These threads are invented. Live customer conversation access must later require authorization, restricted scope and an audit trail.",
      }}
    />
  );
}
