import type { Product } from "~/types";
export function useBuy() {
  const cart = useCart(),
    ui = useUi(),
    catalog = useCatalog();
  function buy(p: Product, c: string, n: number) {
    cart.add(p, c, n);
    ui.panel = "cart";
    ui.notify("Added to your bag");
  }
  function peek(p: Product) {
    catalog.preview = p;
    ui.panel = "preview";
  }
  return { buy, peek };
}
