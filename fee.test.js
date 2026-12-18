import test from "node:test";
import assert from "node:assert";
import { feeBids, batchCostStroops, stroopsToXlm, congestionLabel } from "./fee.js";

test("feeBids maps percentiles", () => {
  const bids = feeBids({ last_ledger_base_fee: "100", ledger_capacity_usage: "0.42",
    fee_charged: { p10: "100", p50: "150", p90: "1000", max: "5000" } });
  assert.deepEqual(bids, { slow: 100, normal: 150, fast: 1000, max: 5000, baseFee: 100, capacityUsage: 0.42 });
});
test("batch cost and conversion", () => {
  assert.equal(batchCostStroops(150, 10), 1500);
  assert.equal(stroopsToXlm(10_000_000), 1);
  assert.throws(() => batchCostStroops(150, 0));
});
test("congestion labels", () => {
  assert.equal(congestionLabel(0.2), "quiet");
  assert.equal(congestionLabel(0.7), "busy");
  assert.equal(congestionLabel(0.95), "congested");
});
