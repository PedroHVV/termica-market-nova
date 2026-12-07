import { createFileRoute } from "@tanstack/react-router";
import { Plus, MessageCircle } from "lucide-react";
import { ThermalStore, StoreHeading } from "@/components/ThermalStore";
import { Button } from "@/components/ui/button";
import { contactLink } from "@/lib/termica";
import { thermalHead } from "@/lib/thermal-head";
export const Route = createFileRoute("/faq")({
  head: () =>
    thermalHead(
      "Perguntas frequentes",
      "Tire suas dúvidas sobre pagamento, entrega, cuidados e personalização a laser na Térmica Market.",
    ),
  component: FAQ,
});
const questions = [
  [
    "Quais são as formas de pagamento?",
    "Na loja atual, aceitamos Pix e cartão pelo Mercado Pago. As opções de parcelamento aparecem na tela de pagamento. A confirmação do Pix costuma ser imediata.",
  ],
  [
    "Quanto custa o frete?",
    "O frete é calculado pelo CEP antes do pagamento. Para Goiânia e região metropolitana, é fixo de R$ 12,99. Compras a partir de R$ 199 têm frete grátis para Centro-Oeste, Sudeste e Sul; Norte e Nordeste têm frete conforme o CEP.",
  ],
  [
    "Quando meu pedido é enviado?",
    "Despachamos em até 3 dias úteis depois da confirmação do pagamento. O prazo de entrega depende da região e da transportadora ou dos Correios. Você recebe o rastreio pelo contato informado na compra.",
  ],
  [
    "Vocês fazem gravação a laser?",
    "Sim! Gravamos nome, frase, desenho ou logo em qualquer garrafa ou copo por mais R$ 15. Fale pelo WhatsApp, informe o modelo e a cor e envie o texto ou a arte.",
  ],
  [
    "Posso trocar ou devolver?",
    "Você pode desistir em até 7 dias corridos após receber. Se o produto chegar com defeito, a troca ou o reembolso é por nossa conta. Os produtos têm garantia legal de 90 dias contra defeito de fabricação.",
  ],
  [
    "A garrafa pode ir na bolsa sem vazar?",
    "Depende do modelo e do tipo de tampa. Pergunte sobre o modelo pelo WhatsApp antes de comprar e, por precaução, transporte sempre na vertical.",
  ],
  [
    "As cores das fotos são iguais às do produto?",
    "Todas as fotos são dos produtos reais. Pode haver pequena variação de tom por causa da tela do seu aparelho.",
  ],
  [
    "Como cuidar da minha térmica?",
    "Siga as instruções que acompanham o produto, lave com cuidado e evite objetos que riscam a pintura.",
  ],
  [
    "Como falo com a loja?",
    "Pelo WhatsApp (12) 93632-8681 ou pelo e-mail termicasmarket@gmail.com. Respondemos o mais rápido possível.",
  ],
];
function FAQ() {
  return (
    <ThermalStore>
      <StoreHeading eyebrow="COMPRE COM TRANQUILIDADE" title="Pode perguntar.">
        <p>Respostas para as dúvidas do dia a dia.</p>
      </StoreHeading>
      <section className="store-container faq-section">
        {questions.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={18} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
        <div className="faq-contact">
          <h2>Ficou alguma dúvida?</h2>
          <Button asChild>
            <a href={contactLink()} target="_blank" rel="noreferrer">
              <MessageCircle />
              Fale com a gente
            </a>
          </Button>
        </div>
      </section>
    </ThermalStore>
  );
}
