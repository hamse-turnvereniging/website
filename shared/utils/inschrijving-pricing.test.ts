import assert from "node:assert/strict";
import test from "node:test";

import { calculateInschrijvingAmount, getRegistrationMonth, getGroupFee, formatFee } from "./inschrijving-pricing.ts";

test("returns the plain group price when no discounts apply", () => {
  const result = calculateInschrijvingAmount({
    group: "BBB",
    is60PlusAtEndOfThisYear: false,
    familyMember: { check: false },
    secondSportCheck: false,
  }, 12);

  assert.deepEqual(result, { amount: 105, discount: 0, discountedAmount: null });
});

test("stacks all applicable discounts", () => {
  const result = calculateInschrijvingAmount({
    group: "BBB",
    is60PlusAtEndOfThisYear: true,
    familyMember: { check: true },
    secondSportCheck: true,
  }, 6);

  assert.deepEqual(result, { amount: 28.5, discount: 15, discountedAmount: 13.5 });
});

test("returns a null amount when no group is set", () => {
  const result = calculateInschrijvingAmount({
    is60PlusAtEndOfThisYear: false,
    familyMember: { check: false },
    secondSportCheck: false,
  }, 1);

  assert.deepEqual(result, { amount: null, discount: 0, discountedAmount: null });
});

test("uses the start month in Belgium at both winter and summer month boundaries", () => {
  assert.equal(getRegistrationMonth(new Date("2026-12-31T22:59:59Z")), 12);
  assert.equal(getRegistrationMonth(new Date("2026-12-31T23:00:00Z")), 1);
  assert.equal(getRegistrationMonth(new Date("2027-05-31T21:59:59Z")), 5);
  assert.equal(getRegistrationMonth(new Date("2027-05-31T22:00:00Z")), 6);
});

test("matches the workbook for every fee tier and returns to the full fee for the new season", () => {
  for (const [group, fees] of [
    ["Turnen - 1ste kleuterklas", [59, 52.5, 46, 39.5, 33, 26.5, 85, 85, 85, 85, 85, 85]],
    ["Trampoline", [65, 57.5, 50, 42.5, 35, 27.5, 95, 95, 95, 95, 95, 95]],
    ["BBB", [71, 62.5, 54, 45.5, 37, 28.5, 105, 105, 105, 105, 105, 105]],
  ] as const) {
    fees.forEach((fee, index) => assert.equal(getGroupFee(group, index + 1), fee));
    assert.equal(getGroupFee(group, null), fees[11]);
  }
});

test("formats fractional fees for Dutch-language payment details", () => {
  assert.equal(formatFee(52.5), "52,50");
  assert.equal(formatFee(59), "59");
});
