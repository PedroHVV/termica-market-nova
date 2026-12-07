import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, Heart, MapPin, ArrowUpRight } from "lucide-react";
import { ThermalStore, StoreHeading, TrustBand } from "@/components/ThermalStore";
import { Button } from "@/components/ui/button";
import { thermalHead } from "@/lib/thermal-head";
import photo from "@/assets/termica/garrafa-cafe-500ml-rosa-2.jpg.asset.json";
export const Route = createFileRoute("/sobre")({
  head: () =>
    thermalHead(
      "Nossa história",
      "Conheça a Térmica Market: garrafas e copos térmicos com fotos reais, atendimento em Goiânia e envio para todo o Brasil.",
    ),
  component: About,
});
function About() {
  return (
    <ThermalStore>
      <StoreHeading eyebrow="PRAZER, TÉRMICA MARKET" title="Companhia para a vida real." />
      <section className="store-container about-grid">
        <img src={photo.url} alt="Kit de café rosa real da Térmica Market" />
        <div>
          <h2>Os bons momentos começam nos pequenos detalhes.</h2>
          <p>
            Somos uma loja brasileira apaixonada por praticidade e estilo. Selecionamos garrafas e
            copos térmicos para o trabalho, o estudo, o treino, a viagem e o passeio.
          </p>
          <p>
            Atendemos em Goiânia, GO, e enviamos para todo o Brasil. Nosso estoque é pequeno, com
            poucas unidades de cada cor, e nossas fotos são dos produtos reais que a gente mesmo
            fotografa.
          </p>
          <div className="about-values">
            <span>
              <Camera /> Fotos reais, sem surpresas
            </span>
            <span>
              <Heart /> Cuidado em cada escolha
            </span>
            <span>
              <MapPin /> De Goiânia para todo o Brasil
            </span>
          </div>
          <Button asChild>
            <Link to="/produtos">
              Encontre a sua térmica <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <TrustBand />
    </ThermalStore>
  );
}
