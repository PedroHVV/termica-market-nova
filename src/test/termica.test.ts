import { describe, it, expect } from "vitest";
import {
  products,
  groups,
  PERSONALIZATION_PRICE,
  FREE_SHIPPING_MINIMUM,
  LOCAL_SHIPPING_PRICE,
  DISPATCH_DAYS,
  RETURN_DAYS,
  WARRANTY_DAYS,
  productTotal,
  purchaseLink,
} from "@/lib/termica";
describe("Térmica Market verified catalogue", () => {
  it.each([
    ["cafe-500", 109.9],
    ["alca-1200", 179.9],
    ["long-neck-400", 99.9],
    ["inox-750", 129.9],
    ["inox-800", 139.9],
  ])("preserves current price of %s", (group, price) => {
    const variants = products.filter((p) => p.grupo === group);
    expect(variants.length).toBeGreaterThan(0);
    for (const p of variants) expect(p.preco).toBe(price);
  });
  it("has 22 real variations grouped into 5 models", () => {
    expect(products).toHaveLength(22);
    expect(groups).toHaveLength(5);
    expect(new Set(products.map((p) => p.id)).size).toBe(22);
  });
  it("adds R$15 engraving per unit", () => {
    const p = products.find((p) => p.id === "prod-001");
    if (!p) throw Error("missing product");
    expect(PERSONALIZATION_PRICE).toBe(15);
    expect(productTotal(p, true, 2)).toBe(249.8);
    expect(productTotal(p, false, 2)).toBe(219.8);
  });
  it("preserves the R$199 free-shipping threshold", () => expect(FREE_SHIPPING_MINIMUM).toBe(199));
  it("preserves the R$12.99 local shipping fee", () => expect(LOCAL_SHIPPING_PRICE).toBe(12.99));
  it("preserves dispatch within three business days", () => expect(DISPATCH_DAYS).toBe(3));
  it("preserves seven-day returns", () => expect(RETURN_DAYS).toBe(7));
  it("preserves 90-day warranty", () => expect(WARRANTY_DAYS).toBe(90));
  it("opens the correct original store size page", () =>
    expect(purchaseLink("1,2L")).toBe(
      "https://www.termicamarket.com.br/tamanho.html?tamanho=1%2C2L",
    ));
});
