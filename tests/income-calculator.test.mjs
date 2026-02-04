import assert from "node:assert/strict";
import {
  calculateK1,
  calculateSelfEmployed,
  calculateTotals,
  parseMoney,
  sumValues,
} from "../calculations.js";

const runTests = () => {
  assert.equal(parseMoney("100.5"), 100.5);
  assert.equal(parseMoney(""), 0);
  assert.equal(sumValues([10, 20, 30]), 60);

  const selfEmployedAverage = calculateSelfEmployed({
    year1: 105,
    year2: 220,
    mode: "average",
  });
  assert.equal(selfEmployedAverage, 162.5);

  const selfEmployedRecent = calculateSelfEmployed({
    year1: 120,
    year2: 0,
    mode: "recent",
  });
  assert.equal(selfEmployedRecent, 120);

  const k1Average = calculateK1({
    year1: 80,
    year2: 120,
    mode: "average",
  });
  assert.equal(k1Average, 100);

  const k1Recent = calculateK1({
    year1: 0,
    year2: 75,
    mode: "recent",
  });
  assert.equal(k1Recent, 75);

  const totals = calculateTotals({
    w2Total: 50000,
    retirementTotal: 12000,
    otherTotal: 6000,
    selfEmployedTotal: 20000,
    k1Total: 8000,
  });
  assert.equal(totals.annualTotal, 96000);
  assert.equal(totals.monthlyTotal, 8000);
};

runTests();
console.log("income calculator tests passed");
