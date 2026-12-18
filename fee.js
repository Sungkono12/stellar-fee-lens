// Pure fee math, shared by the page and the tests.
export function feeBids(stats) {
  const f = stats.fee_charged;
  return {
    slow: Number(f.p10),
    normal: Number(f.p50),
    fast: Number(f.p90),
    max: Number(f.max),
    baseFee: Number(stats.last_ledger_base_fee),
    capacityUsage: Number(stats.ledger_capacity_usage),
  };
}
export function batchCostStroops(perOpFee, ops) {
  if (!Number.isInteger(ops) || ops < 1) throw new Error("ops must be a positive integer");
  return perOpFee * ops;
}
export function stroopsToXlm(stroops) { return stroops / 10_000_000; }
export function congestionLabel(usage) {
  if (usage < 0.5) return "quiet";
  if (usage < 0.85) return "busy";
  return "congested";
}
