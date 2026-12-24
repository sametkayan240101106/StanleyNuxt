import { checkoutAmounts } from "../composables/checkoutAmounts";
import { test, expect } from "vitest";
import { allowedStep } from "../lib/checkoutSteps";
test("checkout guards direct links and lets shoppers revisit completed steps", () => {
  expect(allowedStep("shipping", false, false)).toBe("address");
  expect(allowedStep("payment", false, true)).toBe("address");
  expect(allowedStep("payment", true, false)).toBe("shipping");
  expect(allowedStep("payment", true, true)).toBe("payment");
  expect(allowedStep("shipping", true, true)).toBe("shipping");
  expect(allowedStep("address", true, true)).toBe("address");
});
test("changing shipping retains the discount and replaces the fee", () => {
  const standard = checkoutAmounts(40, "Standard", "STANLEY20");
  const express = checkoutAmounts(40, "Express", "STANLEY20");
  expect(standard).toEqual({ discount: 8, fee: 5, total: 37 });
  expect(express).toEqual({ discount: 8, fee: 12, total: 44 });
});
test("delivery is not charged until selected", () => {
  expect(checkoutAmounts(18, "", "").total).toBe(18);
  expect(checkoutAmounts(49.99, "Standard", "").fee).toBe(5);
  expect(checkoutAmounts(50, "Standard", "").fee).toBe(0);
  expect(checkoutAmounts(110, "Express", "").total).toBe(122);
});
test("demo discount is applied once to merchandise only", () => {
  expect(checkoutAmounts(110, "Standard", "STANLEY20")).toEqual({
    discount: 22,
    fee: 0,
    total: 88,
  });
  expect(checkoutAmounts(18, "Express", "STANLEY20").total).toBe(26.4);
  expect(checkoutAmounts(18, "Standard", "invalid").total).toBe(23);
});
