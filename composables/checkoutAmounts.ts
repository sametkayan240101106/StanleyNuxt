export function checkoutAmounts(
  subtotal: number,
  shipping: string,
  code: string,
) {
  const discount = code === "STANLEY20" ? Math.round(subtotal * 20) / 100 : 0;
  const fee = !shipping
    ? 0
    : shipping === "Express"
      ? 12
      : subtotal >= 50
        ? 0
        : 5;
  return {
    discount,
    fee,
    total: Math.round((subtotal - discount + fee) * 100) / 100,
  };
}
