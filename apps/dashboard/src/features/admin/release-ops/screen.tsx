import RecordScreen from "../../../shared/operations/record-screen";
export default function Screen() {
  return (
    <RecordScreen
      config={{
        collection: "release-ops",
        title: "Release operations",
        description:
          "Track release activity and lightweight playbook or doctrine proposals.",
        statuses: ["draft", "in review", "approved", "released", "archived"],
        fields: [
          {
            key: "type",
            label: "Proposal type",
            options: ["Playbook", "Doctrine", "Release activity"],
          },
          { key: "owner", label: "Owner", required: true },
          { key: "body", label: "Proposal", type: "long", required: true },
          { key: "history", label: "Release context", type: "long" },
        ],
        notice:
          "This is an exploratory operations preview. These proposals do not represent shipped production capabilities.",
      }}
    />
  );
}
