import { createFileRoute } from "@tanstack/react-router";
import { ThermalStore, StoreHeading } from "@/components/ThermalStore";
import { thermalHead } from "@/lib/thermal-head";
import { contactLink } from "@/lib/termica";
export const Route = createFileRoute("/entregas")({
  head: () =>
    thermalHead(
      "Entregas, trocas e devoluções",
      "Confira prazos, frete grátis, direito de arrependimento e garantia dos produtos da Térmica Market.",
    ),
  component: Shipping,
});
function Shipping() {
  return (
    <ThermalStore>
      <StoreHeading eyebrow="CUIDADO DO COMEÇO AO FIM" title="Entregas e devoluções." />
      <section className="store-container policy-section">
        <h2>Frete e envio</h2>
        <p>
          O frete é calculado pelo CEP e pelo peso do pedido, antes do pagamento na loja atual. Para
          Goiânia e região metropolitana, incluindo Aparecida de Goiânia, Senador Canedo, Trindade e
          Goianira, o frete é fixo de R$ 12,99.
        </p>
        <p>
          Para compras a partir de R$ 199, o frete é grátis para Centro-Oeste, Sudeste e Sul. Para
          Norte e Nordeste, o valor é calculado normalmente conforme o CEP.
        </p>
        <h2>Prazo e acompanhamento</h2>
        <p>
          Despachamos em até 3 dias úteis após a confirmação do pagamento. O prazo de entrega
          depende do destino e da transportadora ou dos Correios. Após o despacho, enviamos o
          rastreio pelo contato informado na compra.
        </p>
        <h2>Arrependimento e devolução</h2>
        <p>
          Conforme o art. 49 do Código de Defesa do Consumidor, você pode desistir da compra em até
          7 dias corridos após o recebimento, sem precisar justificar. Entre em contato para
          combinar a devolução.
        </p>
        <h2>Defeitos e garantia</h2>
        <p>
          Se o produto chegar com defeito, a troca ou o reembolso é por nossa conta. Todos os
          produtos têm garantia legal de 90 dias contra defeitos de fabricação.
        </p>
        <h2>Fale com a loja</h2>
        <p>
          <a
            className="text-primary underline"
            href={contactLink()}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp: (12) 93632-8681
          </a>
          <br />
          <a className="text-primary underline" href="mailto:termicasmarket@gmail.com">
            termicasmarket@gmail.com
          </a>
        </p>
      </section>
    </ThermalStore>
  );
}
