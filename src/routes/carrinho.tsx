import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Minus, Plus, Trash2, ArrowUpRight, ShoppingBag, ShieldCheck, Truck } from "lucide-react";
import { ThermalStore, StoreHeading } from "@/components/ThermalStore";
import { useThermalCart } from "@/components/ThermalCart";
import { Button } from "@/components/ui/button";
import { products, money } from "@/lib/termica";
import { trackThermal } from "@/lib/thermal-analytics";
import { thermalHead } from "@/lib/thermal-head";
export const Route = createFileRoute("/carrinho")({
  head: () =>
    thermalHead(
      "Meu carrinho",
      "Confira seus produtos, calcule o frete e finalize sua compra com segurança pelo Mercado Pago.",
    ),
  component: Cart,
});
const fields = [
  ["nome", "Nome completo"],
  ["email", "E-mail"],
  ["telefone", "Telefone com DDD"],
  ["cep", "CEP"],
  ["rua", "Rua / Avenida"],
  ["numero", "Número"],
  ["complemento", "Complemento (opcional)"],
  ["bairro", "Bairro"],
  ["cidade", "Cidade"],
  ["uf", "Estado (UF)"],
] as const;
function Cart() {
  const cart = useThermalCart();
  const [customer, setCustomer] = useState<Record<string, string>>({});
  const [customerReady, setCustomerReady] = useState(false);
  const [shipping, setShipping] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [shippingStatus, setShippingStatus] = useState("");
  const subtotal = cart.items.reduce(
    (t, i) => t + (products.find((p) => p.id === i.id)?.preco ?? 0) * i.quantidade,
    0,
  );
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem("loja_dados_cliente") ?? "{}");
      if (saved && typeof saved === "object" && !Array.isArray(saved)) {
        const clean: Record<string, string> = {};
        for (const [key] of fields) {
          const value = (saved as Record<string, unknown>)[key];
          if (typeof value === "string") clean[key] = value;
        }
        setCustomer(clean);
      }
    } catch {}
    setCustomerReady(true);
  }, []);
  useEffect(() => {
    if (!customerReady) return;
    try {
      localStorage.setItem("loja_dados_cliente", JSON.stringify(customer));
    } catch {}
  }, [customer, customerReady]);
  useEffect(() => {
    let active = true;
    const cep = (customer["cep"] ?? "").replace(/\D/g, "");
    if (cep.length !== 8) {
      setShipping(null);
      return;
    }
    import("@/lib/legacy/produtos.cjs").then((r) => {
      if (active)
        setShipping(
          r.default.calcularFretePedido(cart.items, subtotal, cep, customer["cidade"] ?? "").valor,
        );
    });
    return () => {
      active = false;
    };
  }, [cart.items, subtotal, customer["cep"], customer["cidade"]]);
  async function calculateShipping(cep: string) {
    setShipping(null);
    const digits = cep.replace(/\D/g, "");
    if (digits.length !== 8) return;
    setShippingStatus("Consultando CEP…");
    try {
      const r = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
      if (!r.ok) throw Error("CEP indisponível");
      const address = await r.json();
      if (address.erro) throw Error("CEP não encontrado. Confira o número.");
      setCustomer((c) => ({
        ...c,
        rua: address.logradouro ?? c["rua"] ?? "",
        bairro: address.bairro ?? c["bairro"] ?? "",
        cidade: address.localidade ?? c["cidade"] ?? "",
        uf: address.uf ?? c["uf"] ?? "",
      }));
      const rules = await import("@/lib/legacy/produtos.cjs");
      const result = rules.default.calcularFretePedido(
        cart.items,
        subtotal,
        digits,
        address.localidade ?? "",
      );
      setShipping(result.valor);
      setShippingStatus(
        result.gratis ? "Frete grátis para o seu pedido" : `Entrega para ${result.regiaoNome}`,
      );
    } catch (e) {
      setShippingStatus(e instanceof Error ? e.message : "Preencha o endereço manualmente.");
    }
  }
  async function checkout(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if ((customer["nome"] ?? "").trim().split(/\s+/).length < 2) {
      setError("Informe nome e sobrenome.");
      return;
    }
    trackThermal("InitiateCheckout", {
      content_ids: cart.items.map((i) => i.id),
      content_type: "product",
      num_items: cart.count,
      value: subtotal + (shipping ?? 0),
      currency: "BRL",
    });
    setBusy(true);
    try {
      const endpoint =
        window.location.hostname === "localhost" ||
        window.location.hostname.endsWith(".lovable.app")
          ? "/api/public/criar-preferencia"
          : "/api/criar-preferencia";
      const r = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itens: cart.items,
          cliente: {
            ...customer,
            cep: (customer["cep"] ?? "").replace(/\D/g, ""),
            telefone: (customer["telefone"] ?? "").replace(/\D/g, ""),
          },
        }),
      });
      const data = await r.json();
      if (!r.ok) throw Error(data.erro ?? "Não foi possível iniciar o pagamento.");
      if (typeof data.init_point !== "string" || !data.init_point.startsWith("https://"))
        throw Error("Link de pagamento indisponível.");
      window.location.assign(data.init_point);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Não foi possível iniciar o pagamento.");
      setBusy(false);
    }
  }
  return (
    <ThermalStore>
      <StoreHeading eyebrow="SUAS ESCOLHAS, SEUS MOMENTOS" title="Meu carrinho." />
      {!cart.ready ? (
        <div className="store-container empty-results">Carregando seu carrinho…</div>
      ) : !cart.items.length ? (
        <div className="store-container empty-results">
          <ShoppingBag className="mx-auto mb-5" size={35} />
          <h2>Sua próxima companhia está esperando.</h2>
          <p>Seu carrinho ainda está vazio.</p>
          <Button asChild>
            <Link to="/produtos">
              Conhecer a coleção <ArrowUpRight />
            </Link>
          </Button>
        </div>
      ) : (
        <div className="store-container cart-page">
          <div>
            <div className="cart-items">
              {cart.items.map((item) => {
                const p = products.find((p) => p.id === item.id);
                if (!p) return null;
                return (
                  <article key={item.id} className="cart-item">
                    <img src={p.imagens[0]} alt={p.nome} />
                    <div>
                      <h2>{p.nome}</h2>
                      <span>{money(p.preco)} cada</span>
                      <div className="quantity-control">
                        <Button
                          size="icon"
                          variant="ghost"
                          aria-label={`Diminuir ${p.cor}`}
                          disabled={item.quantidade === 1}
                          onClick={() => cart.change(item.id, item.quantidade - 1)}
                        >
                          <Minus />
                        </Button>
                        <output>{item.quantidade}</output>
                        <Button
                          size="icon"
                          variant="ghost"
                          aria-label={`Aumentar ${p.cor}`}
                          disabled={item.quantidade >= 5}
                          onClick={() => cart.change(item.id, item.quantidade + 1)}
                        >
                          <Plus />
                        </Button>
                      </div>
                    </div>
                    <div className="cart-item-total">
                      <strong>{money(p.preco * item.quantidade)}</strong>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Remover ${p.nome}`}
                        onClick={() => {
                          cart.remove(item.id);
                          setShipping(null);
                        }}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
            <form id="delivery-form" onSubmit={checkout} className="delivery-form">
              <h2>Onde a sua térmica vai chegar?</h2>
              <div className="delivery-fields">
                {fields.map(([key, label]) => (
                  <label key={key} className={key === "nome" || key === "rua" ? "full-field" : ""}>
                    {label}
                    <input
                      aria-label={label}
                      name={key}
                      value={customer[key] ?? ""}
                      required={key !== "complemento"}
                      type={key === "email" ? "email" : key === "telefone" ? "tel" : "text"}
                      maxLength={key === "uf" ? 2 : key === "cep" ? 9 : 120}
                      onChange={(e) => {
                        const value = key === "uf" ? e.target.value.toUpperCase() : e.target.value;
                        setCustomer((c) => ({ ...c, [key]: value }));
                        if (key === "cep") calculateShipping(value);
                      }}
                    />
                  </label>
                ))}
              </div>
              <p className="delivery-note">
                Seus dados são usados para processar e entregar o pedido.
              </p>
            </form>
          </div>
          <aside className="cart-summary">
            <h2>Resumo do pedido</h2>
            <div>
              <span>Produtos</span>
              <strong>{money(subtotal)}</strong>
            </div>
            <div>
              <span>Frete</span>
              <strong>
                {shipping === null ? "Informe o CEP" : shipping === 0 ? "Grátis" : money(shipping)}
              </strong>
            </div>
            <p className="shipping-status">
              <Truck size={16} />
              {shippingStatus || "Frete calculado pelo CEP antes do pagamento."}
            </p>
            <div className="cart-grand-total">
              <span>Total</span>
              <strong>{money(subtotal + (shipping ?? 0))}</strong>
            </div>
            <span className="text-xs text-muted-foreground">
              {shipping === null ? "Valor dos produtos, sem frete" : "Produtos e frete incluídos"}
            </span>
            <Button
              type="submit"
              form="delivery-form"
              size="lg"
              disabled={busy}
              className="w-full mt-6"
            >
              {busy ? "Preparando pagamento…" : "Ir para o pagamento"}
              <ArrowUpRight />
            </Button>
            {error && (
              <p role="alert" className="checkout-error">
                {error}
              </p>
            )}
            <p className="cart-security">
              <ShieldCheck size={16} /> Pix e cartão pelo Mercado Pago
            </p>
            <p className="cart-terms">
              Ao continuar, você concorda com os <Link to="/termos">termos de uso</Link>, a{" "}
              <Link to="/privacidade">política de privacidade</Link> e as{" "}
              <Link to="/entregas">condições de entrega e devolução</Link>.
            </p>
          </aside>
        </div>
      )}
    </ThermalStore>
  );
}
