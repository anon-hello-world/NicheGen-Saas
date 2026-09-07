import RecordScreen from "../../../shared/operations/record-screen";
export default function Screen() {
  return (
    <RecordScreen
      config={{
        collection: "referrals",
        title: "Referral operations",
        description:
          "Inspect conversions, reward decisions and simulated payout status.",
        statuses: ["pending", "approved", "reversed", "paid"],
        fields: [
          { key: "referrer", label: "Referrer" },
          { key: "clicks", label: "Clicks", type: "number" },
          { key: "conversions", label: "Conversions", type: "number" },
          { key: "reward", label: "Reward · cents", type: "number" },
          {
            key: "payout",
            label: "Payout state",
            options: ["pending", "paid", "blocked", "reversed"],
          },
          {
            key: "terms",
            label: "Eligibility / decision context",
            type: "long",
          },
        ],
        notice:
          "Rewards are illustrative. Marking a payout paid records a simulation and does not transfer money.",
      }}
    />
  );
}
