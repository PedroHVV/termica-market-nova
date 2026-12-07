import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { trackThermal } from "@/lib/thermal-analytics";
import { products } from "@/lib/termica";
type CartItem = { id: string; quantidade: number };
type CartContext = {
  items: CartItem[];
  add: (id: string, quantity: number) => void;
  change: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  count: number;
  ready: boolean;
};
const Context = createContext<CartContext | null>(null);
export function ThermalCartProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (document.querySelector("[data-thermal-pixel]")) return;
    const script = document.createElement("script");
    script.src = "/js/pixel.js";
    script.dataset["thermalPixel"] = "true";
    document.head.appendChild(script);
  }, []);
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw: unknown = JSON.parse(localStorage.getItem("loja_carrinho") ?? "[]");
      if (Array.isArray(raw))
        setItems(
          raw
            .filter(
              (i): i is CartItem =>
                typeof i === "object" &&
                i !== null &&
                typeof i.id === "string" &&
                products.some((p) => p.id === i.id) &&
                Number.isInteger(i.quantidade) &&
                i.quantidade > 0,
            )
            .map((i) => ({ id: i.id, quantidade: Math.min(5, i.quantidade) })),
        );
    } catch {
      /* Existing cart can be unavailable in private browsing. */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(
        "loja_carrinho",
        JSON.stringify(
          items.map((i) => {
            const p = products.find((p) => p.id === i.id);
            return { ...i, nome: p?.nome, preco: p?.preco, imagem: p?.imagens[0] };
          }),
        ),
      );
    } catch {
      /* The in-memory cart still works. */
    }
  }, [items, ready]);
  const value: CartContext = {
    items,
    clear: () => setItems([]),
    ready,
    count: items.reduce((t, i) => t + i.quantidade, 0),
    add: (id, quantity) => {
      const product = products.find((p) => p.id === id);
      trackThermal("AddToCart", {
        content_ids: [id],
        content_type: "product",
        value: (product?.preco ?? 0) * quantity,
        currency: "BRL",
      });
      setItems((current) => {
        if (!products.some((p) => p.id === id)) return current;
        const existing = current.find((i) => i.id === id);
        return existing
          ? current.map((i) =>
              i.id === id ? { ...i, quantidade: Math.min(5, i.quantidade + quantity) } : i,
            )
          : [...current, { id, quantidade: Math.min(5, quantity) }];
      });
    },
    change: (id, quantity) =>
      setItems((current) =>
        current.map((i) =>
          i.id === id ? { ...i, quantidade: Math.min(5, Math.max(1, quantity)) } : i,
        ),
      ),
    remove: (id) => setItems((current) => current.filter((i) => i.id !== id)),
  };
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useThermalCart() {
  const value = useContext(Context);
  if (!value) throw new Error("Cart provider required");
  return value;
}
