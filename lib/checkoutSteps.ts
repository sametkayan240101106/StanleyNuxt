export const checkoutSteps = ["address", "shipping", "payment"] as const;
export function allowedStep(
  requested: unknown,
  addressReady: boolean,
  shippingReady: boolean,
) {
  if (!addressReady || (requested !== "shipping" && requested !== "payment"))
    return "address";
  return requested === "payment" && shippingReady ? "payment" : "shipping";
}
