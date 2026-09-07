import RecordScreen from "../../../shared/operations/record-screen";
export default function Screen() {
  return (
    <RecordScreen
      config={{
        collection: "orders",
        title: "Managed-account orders",
        description:
          "Review requested geography, allowances, readiness and fulfillment incidents.",
        statuses: [
          "requested",
          "preparing",
          "ready",
          "paused",
          "failed",
          "canceled",
        ],
        fields: [
          {
            key: "platform",
            label: "Platform",
            options: ["Instagram", "TikTok", "YouTube"],
          },
          { key: "country", label: "Country", required: true },
          { key: "niche", label: "Niche" },
          { key: "quantity", label: "Quantity", type: "number" },
          {
            key: "monthly",
            label: "Monthly unit charge · cents",
            type: "number",
          },
          {
            key: "uploadCharge",
            label: "Per-upload charge · cents",
            type: "number",
          },
          { key: "provider", label: "Provider reference" },
          { key: "allowance", label: "Upload allowance" },
          { key: "leadTime", label: "Lead time preview" },
          { key: "incident", label: "Incident details", type: "long" },
          { key: "support", label: "Support handoff" },
        ],
        notice:
          "Changes appear in customer orders. No payment, account provisioning or readiness guarantee is made.",
      }}
    />
  );
}
