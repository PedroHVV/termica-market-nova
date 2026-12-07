import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import {
  ArrowUpRight,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import { ThermalStore } from "@/components/ThermalStore";
import { useThermalCart } from "@/components/ThermalCart";
import { ThermalProductCard } from "@/components/ThermalProductCard";
import { Button } from "@/components/ui/button";
import { products, groups, money, swatchClass, contactLink, productTotal } from "@/lib/termica";
import { thermalHead } from "@/lib/thermal-head";
export const Route = createFileRoute("/produto/$produto")({
  validateSearch: z.object({ cor: z.string().optional() }),
  loader: ({ params }) => {
    const group = groups.find((g) => g.slug === params.produto);
    if (!group) throw notFound();
    return group;
  },
  head: ({ loaderData }) =>
    thermalHead(
      loaderData?.name ?? "Produto não encontrado",
      "Fotos reais, opções de cor e informações dos produtos da Térmica Market.",
    ),
  component: Product,
});
function Product() {
  const cart = useThermalCart();
  const [added, setAdded] = useState(false);
  const group = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const variants = products.filter((p) => p.grupo === group.id);
  const product = variants.find((p) => p.id === search.cor) ?? variants[0];
  const [photo, setPhoto] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [personalized, setPersonalized] = useState(false);
  if (!product) return null;
  return (
    <ThermalStore>
      <div className="store-container product-page">
        <div className="breadcrumbs">
          <Link to="/">Início</Link>
          <span>/</span>
          <Link to="/produtos">Coleção</Link>
          <span>/</span>
          <span>{group.name}</span>
        </div>
        <div className="product-detail-grid">
          <div>
            <div className="detail-photo">
              <img
                src={product.imagens[photo] ?? product.imagens[0]}
                alt={`${product.nome}, foto ${photo + 1}`}
              />
            </div>
            <div className="thumbnails">
              {product.imagens.map((img, i) => (
                <Button
                  key={img}
                  variant="ghost"
                  className={photo === i ? "active" : ""}
                  aria-label={`Ver foto ${i + 1}`}
                  onClick={() => setPhoto(i)}
                >
                  <img src={img} alt="" />
                </Button>
              ))}
            </div>
          </div>
          <div className="detail-info">
            <p className="eyebrow">{group.label}</p>
            <h1>{group.name}</h1>
            <p className="detail-capacity">
              {product.tamanho} · {product.cor}
            </p>
            <div className="detail-price">
              {money(product.preco)}
              <span>Pix ou cartão de crédito</span>
            </div>
            <p className="detail-description">{product.descricao}</p>
            <div className="detail-options">
              <label>
                Cor: <strong>{product.cor}</strong>
              </label>
              <div className="color-swatches">
                {variants.map((p) => (
                  <Button
                    key={p.id}
                    variant="ghost"
                    size="icon"
                    aria-label={`Escolher ${p.cor}`}
                    title={p.cor}
                    aria-pressed={p.id === product.id}
                    className={`swatch-button ${p.id === product.id ? "selected" : ""}`}
                    onClick={() => {
                      setPhoto(0);
                      setAdded(false);
                      navigate({ search: { cor: p.id }, replace: true });
                    }}
                  >
                    <span className={`swatch ${swatchClass(p.cor)}`} />
                  </Button>
                ))}
              </div>
            </div>
            <label className="personalize-checkbox">
              <input
                type="checkbox"
                checked={personalized}
                onChange={(e) => setPersonalized(e.target.checked)}
              />
              <span>
                <strong>
                  <Sparkles size={16} /> Gravação a laser + R$ 15
                </strong>
                <small>Nome, frase, desenho ou logo da sua empresa.</small>
              </span>
            </label>
            <div className="quantity-row">
              <div className="quantity-control">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Diminuir quantidade"
                  disabled={quantity === 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <Minus />
                </Button>
                <output aria-label="Quantidade">{quantity}</output>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Aumentar quantidade"
                  disabled={quantity >= 5}
                  onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                >
                  <Plus />
                </Button>
              </div>
              <div className="text-sm">
                Total dos produtos{" "}
                <strong className="block text-xl">
                  {money(productTotal(product, personalized, quantity))}
                </strong>
              </div>
            </div>
            <Button
              size="lg"
              className="detail-buy"
              onClick={() => {
                if (personalized) {
                  window.open(
                    contactLink(
                      `Olá! Quero ${quantity} unidade(s) de ${product.nome}, com gravação a laser (+ R$ 15 por unidade).`,
                    ),
                    "_blank",
                    "noopener,noreferrer",
                  );
                  return;
                }
                cart.add(product.id, quantity);
                setAdded(true);
              }}
            >
              {personalized
                ? "Pedir personalização"
                : added
                  ? "Adicionado ao carrinho"
                  : "Adicionar ao carrinho"}
              <ArrowUpRight />
            </Button>
            {added && !personalized && (
              <Button asChild variant="secondary" className="w-full mb-3">
                <Link to="/carrinho">
                  Ver meu carrinho <ArrowUpRight />
                </Link>
              </Button>
            )}
            <Button asChild variant="outline" className="w-full">
              <a
                href={contactLink(`Olá! Tenho uma dúvida sobre ${product.nome}.`)}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle />
                Tirar uma dúvida
              </a>
            </Button>
            <div className="detail-benefits">
              <span>
                <Truck size={17} /> Envio para todo o Brasil
              </span>
              <span>
                <ShieldCheck size={17} /> Garantia legal de 90 dias
              </span>
            </div>
          </div>
        </div>
        <div className="detail-note">
          <h2>Cuidados que fazem a diferença</h2>
          <p>
            Lave com cuidado, evite objetos que riscam a pintura e siga as instruções do produto. A
            vedação depende do tipo de tampa: por precaução, transporte sempre na vertical.
          </p>
        </div>
        <div className="section-heading">
          <h2>Mais companhia para o seu dia</h2>
        </div>
        <div className="home-products">
          {groups
            .filter((g) => g.id !== group.id)
            .map((g) => (
              <ThermalProductCard key={g.id} groupId={g.id} />
            ))}
        </div>
      </div>
    </ThermalStore>
  );
}
