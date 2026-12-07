import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles, ArrowRight, Coffee, Droplets, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThermalStore, TrustBand } from "@/components/ThermalStore";
import { ThermalProductCard } from "@/components/ThermalProductCard";
import { products, contactLink } from "@/lib/termica";
import { thermalHead } from "@/lib/thermal-head";
import hero from "@/assets/termica/colecao-termica.jpg.asset.json";
import cafe from "@/assets/termica/garrafa-cafe-500ml-rosa-2.jpg.asset.json";
export const Route = createFileRoute("/")({
  head: () =>
    thermalHead(
      "Garrafas e copos para todos os seus momentos",
      "Conheça as garrafas e copos térmicos da Térmica Market. Fotos reais, personalização a laser e envio para todo o Brasil.",
    ),
  component: Home,
});
function Home() {
  const categories = [
    {
      name: "Garrafas térmicas",
      tag: "Para ir mais longe",
      category: "garrafas",
      image: products.find((p) => p.id === "prod-002")?.imagens[0],
    },
    {
      name: "Copos térmicos",
      tag: "Um brinde ao seu dia",
      category: "copos",
      image: products.find((p) => p.id === "prod-003-vermelho")?.imagens[0],
    },
    {
      name: "Hora do café",
      tag: "Sua pausa favorita",
      category: "cafe",
      image: products.find((p) => p.id === "prod-001-rosa")?.imagens[0],
    },
  ];
  return (
    <ThermalStore>
      <section className="store-hero">
        <img
          className="hero-photo"
          src={hero.url}
          alt="Garrafa térmica azul-claro de 1,2 litro com alça, produto real da Térmica Market"
          fetchPriority="high"
        />
        <div className="store-container hero-content">
          <p className="eyebrow">
            <span /> COMPANHIA PARA A VIDA REAL
          </p>
          <h1>
            Garrafas e copos.
            <br />
            Seus momentos,
            <br />
            <em>na temperatura certa.</em>
          </h1>
          <p className="hero-description">
            Do primeiro café à última aventura.
            <br />
            Encontre a térmica que combina com você.
          </p>
          <Button asChild size="lg" className="hero-cta">
            <Link to="/produtos">
              Encontre a sua térmica <ArrowUpRight />
            </Link>
          </Button>
          <div className="hero-foot">
            <span>
              <Droplets size={16} /> Praticidade que vai com você
            </span>
            <span>
              <Heart size={16} /> Cores para todos os estilos
            </span>
          </div>
        </div>
        <Link
          to="/produto/$produto"
          params={{ produto: "garrafa-com-alca" }}
          search={{ cor: "prod-002-azul-claro" }}
          className="hero-product-label"
        >
          <span>GARRAFA COM ALÇA · 1,2L</span>
          <strong>
            Seu dia, sem pausas. <ArrowUpRight size={18} />
          </strong>
          <span>R$ 179,90</span>
        </Link>
        <div className="hero-index">
          01 <span>/</span> TÉRMICA MARKET
        </div>
      </section>
      <TrustBand />
      <section className="store-container shop-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">UM JEITO DE SER. UMA TÉRMICA PARA VOCÊ.</p>
            <h2>O que combina com o seu dia?</h2>
          </div>
          <Link to="/produtos" className="text-link">
            Ver toda a coleção <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="category-grid">
          {categories.map((c) => (
            <Link
              key={c.category}
              to="/produtos"
              search={{ categoria: c.category }}
              className="category-tile"
            >
              <img src={c.image} alt={c.name} loading="lazy" />
              <div>
                <span>{c.tag}</span>
                <h3>{c.name}</h3>
              </div>
              <span className="category-arrow">
                <ArrowUpRight />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="store-container shop-section products-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ESCOLHA A SUA COMPANHIA</p>
            <h2>Pequenos detalhes. Bons momentos.</h2>
          </div>
          <Link to="/produtos" className="text-link">
            Todos os produtos <ArrowRight size={18} />
          </Link>
        </div>
        <div className="home-products">
          {["alca-1200", "cafe-500", "long-neck-400", "inox-800"].map((id) => (
            <ThermalProductCard key={id} groupId={id} />
          ))}
        </div>
      </section>
      <section className="personalization-band">
        <div className="store-container personalization-grid">
          <div className="personalization-photo">
            <img
              src={cafe.url}
              alt="Kit de café rosa com duas xícaras de inox da Térmica Market"
              loading="lazy"
            />
          </div>
          <div>
            <p className="eyebrow">
              <Sparkles size={16} /> UM TOQUE SÓ SEU
            </p>
            <h2>
              Não é só uma térmica.
              <br />É <em>a sua</em> térmica.
            </h2>
            <p>
              Seu nome, uma frase especial ou a marca da sua empresa. Personalize qualquer garrafa
              ou copo com gravação a laser.
            </p>
            <div className="personalization-price">
              Por apenas <strong>+ R$ 15</strong>
            </div>
            <Button asChild size="lg">
              <a
                href={contactLink(
                  "Olá! Quero personalizar uma garrafa ou copo com gravação a laser (+R$ 15).",
                )}
                target="_blank"
                rel="noreferrer"
              >
                Quero personalizar <Sparkles />
              </a>
            </Button>
            <span className="small-note">
              Um presente com significado. Um detalhe com a sua cara.
            </span>
          </div>
        </div>
      </section>
      <section className="store-container story-section">
        <p className="eyebrow">
          <Coffee size={16} /> DE GOIÂNIA PARA TODOS OS SEUS MOMENTOS
        </p>
        <h2>
          Uma loja de verdade.
          <br />
          Um cuidado em cada escolha.
        </h2>
        <p>
          Somos a Térmica Market. Selecionamos garrafas e copos para acompanhar você no trabalho, no
          treino, nas viagens e nas pequenas pausas. Todas as fotos são dos nossos produtos reais.
        </p>
        <Button asChild variant="outline">
          <Link to="/sobre">
            Conheça nossa história <ArrowUpRight />
          </Link>
        </Button>
      </section>
    </ThermalStore>
  );
}
