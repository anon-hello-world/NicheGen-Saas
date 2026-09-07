/** Local formulas take explicit observations; unknown measurements are never coerced to zero. */
export function engagementRate(interactions: number[], denominator: number) {
  if (
    !Number.isFinite(denominator) ||
    denominator <= 0 ||
    interactions.some((x) => !Number.isFinite(x) || x < 0)
  )
    throw Error("Use non-negative interactions and a positive denominator.");
  return (interactions.reduce((a, b) => a + b, 0) / denominator) * 100;
}
export function earningsEstimate(
  views: number,
  eligibleShare: number,
  ratePerThousand: number,
) {
  if (
    ![views, eligibleShare, ratePerThousand].every(
      (x) => Number.isFinite(x) && x >= 0,
    ) ||
    eligibleShare > 100
  )
    throw Error(
      "Use non-negative values and an eligible share between 0 and 100.",
    );
  return ((views * eligibleShare) / 100 / 1000) * ratePerThousand;
}
