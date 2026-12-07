import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { z } from "zod";
import { ShieldCheck, RefreshCw, MessageCircle } from "lucide-react";
import { ThermalStore, StoreHeading } from "@/components/ThermalStore";
import { Button } from "@/components/ui/button";
import { useThermalCart } from "@/components/ThermalCart";
import { trackThermal } from "@/lib/thermal-analytics";
import { contactLink } from "@/lib/termica";
import { thermalHead } from "@/lib/thermal-head";
export const Route = createFileRoute("/pagamento")({
  validateSearch: z.object({
    payment_id: z.string().optional(),
    external_reference: z.string().optional(),
  }),
  head: () =>
    thermalHead(
      "Acompanhe o pagamento",
      "Confira o andamento do seu pagamento na Térmica Market e entre em contato com a loja.",
    ),
  component: Payment,
});
function Payment() {
  const search = Route.useSearch();
  const cart = useThermalCart();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function verify() {
    if (!search.payment_id || !search.external_reference) {
      setStatus(
        "A confirmação será enviada pelo contato informado na compra. Se precisar, fale com a loja.",
      );
      return;
    }
    setBusy(true);
    try {
      const url =
        window.location.hostname === "localhost" ||
        window.location.hostname.endsWith(".lovable.app")
          ? "/api/public/payment-status"
          : "/api/payment-status";
      const r = await fetch(
        `${url}?id=${encodeURIComponent(search.payment_id)}&pedido=${encodeURIComponent(search.external_reference)}`,
      );
      const data = await r.json();
      if (!r.ok) throw Error("Não foi possível consultar agora.");
      if (data.status === "approved") {
        const key = "thermal-purchase-" + search.payment_id;
        try {
          if (!localStorage.getItem(key)) {
            trackThermal("Purchase", {
              currency: "BRL",
              value: data.value,
              content_type: "product",
            });
            localStorage.setItem(key, "confirmed");
          }
        } catch {}
        cart.clear();
      }
      setStatus(
        data.status === "approved"
          ? "Pagamento confirmado pelo Mercado Pago. Obrigado pela sua compra!"
          : data.status === "pending" || data.status === "in_process"
            ? "Seu pagamento está em análise ou aguardando confirmação."
            : "O pagamento ainda não foi confirmado. Consulte o Mercado Pago ou fale com a loja.",
      );
    } catch {
      setStatus(
        "Não foi possível consultar agora. Sua compra pode ser acompanhada diretamente no Mercado Pago ou com a loja.",
      );
    }
    setBusy(false);
  }
  useEffect(() => {
    if (search.payment_id && search.external_reference) void verify();
  }, [search.payment_id, search.external_reference]);
  return (
    <ThermalStore>
      <StoreHeading eyebrow="CUIDADO EM CADA ETAPA" title="Como está o seu pagamento?" />
      <section className="store-container payment-page">
        <ShieldCheck size={42} />
        <p>
          O pagamento é confirmado pelo Mercado Pago. O retorno a esta página, sozinho, não confirma
          a compra.
        </p>
        <Button onClick={verify} disabled={busy}>
          <RefreshCw />
          {busy ? "Consultando…" : "Consultar pagamento"}
        </Button>
        {status && <p role="status">{status}</p>}
        <Button asChild variant="outline">
          <a
            href={contactLink("Olá! Gostaria de conferir meu pagamento na Térmica Market.")}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle />
            Falar com a loja
          </a>
        </Button>
        <Link to="/produtos" className="text-link">
          Voltar à coleção
        </Link>
      </section>
    </ThermalStore>
  );
}
