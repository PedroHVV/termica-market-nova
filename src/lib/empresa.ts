// Company facts, as published on tendasecia.com.br.
import fachada from "@/assets/empresa/fachada.jpg.asset.json";
import puxadinho from "@/assets/empresa/puxadinho.jpg.asset.json";
import tecnoshow from "@/assets/empresa/tecnoshow.jpg.asset.json";
import brf from "@/assets/empresa/brf.jpg.asset.json";
import vale from "@/assets/empresa/vale.jpg.asset.json";
import logoBrf from "@/assets/clientes/brf.jpg.asset.json";
import logoCargill from "@/assets/clientes/cargill.jpg.asset.json";
import logoEnel from "@/assets/clientes/enel.jpg.asset.json";
import logoVale from "@/assets/clientes/vale.jpg.asset.json";
import logoAnglo from "@/assets/clientes/anglo-american.jpg.asset.json";
import logoPae from "@/assets/clientes/pae-editora.jpg.asset.json";
import logoYoshii from "@/assets/clientes/a-yoshii.jpg.asset.json";
import logoAcciona from "@/assets/clientes/acciona.jpg.asset.json";

export const SITE_EMPRESA = "https://tendasecia.com.br/";
export const TELEFONE_LINK = "tel:+556232330952";
export const fotoFachada = fachada.url;

export const endereco = {
  linha1: "Avenida Sonnemberg, Qd 123, Lt/Área 2",
  linha2: "Cidade Jardim, Goiânia, GO",
  cep: "CEP 74413-125",
  mapa: "https://goo.gl/maps/oZcWsQ78TqPof2928",
  mapaEmbed: "https://www.google.com/maps?q=-16.6826265,-49.3003365&z=15&output=embed",
};

export const redes = [
  { nome: "Instagram", url: "https://www.instagram.com/tendasecompanhia_" },
  { nome: "Facebook", url: "https://www.facebook.com/tendasecia" },
  { nome: "YouTube", url: "https://www.youtube.com/@TendaseCia" },
];

export const vantagens = [
  { t: "Mais de 20 anos", d: "de mercado em cobertura e armazenagem" },
  { t: "Fabricação própria", d: "tendas, galpões, pisos e tablados" },
  { t: "Todo o Brasil", d: "envio para todo o território nacional" },
];

export const projetos = [
  {
    nome: "Puxadinho",
    local: "Goiânia/GO",
    foto: puxadinho.url,
    texto:
      "Toda a infraestrutura do espaço, como a Tenda Galpão principal, as tendas auxiliares, palco, camarotes e tablado, foi feita e instalada pela Tendas & Cia.",
    link: "https://tendasecia.com.br/projetos/puxadinho",
  },
  {
    nome: "Tecnoshow",
    local: "Rio Verde/GO",
    foto: tecnoshow.url,
    texto:
      "A grande feira de tecnologia rural do Centro-Oeste. A Tendas & Cia é parceira da feira e fornece as Tendas Galpão que alojam o evento.",
    link: "https://tendasecia.com.br/projetos/tecnoshow",
  },
  {
    nome: "BRF",
    local: "Rio Verde/GO",
    foto: brf.url,
    texto:
      "Parceira da BRF, fornecendo tendas galpão que viabilizam a operação do negócio em vários lugares do Brasil.",
    link: "https://tendasecia.com.br/projetos/brf",
  },
  {
    nome: "Vale",
    local: "Itabirito/MG",
    foto: vale.url,
    texto:
      "Parceria com a Vale, uma das maiores mineradoras do mundo, para suprimento de galpões tendas e modulares.",
    link: "https://tendasecia.com.br/projetos/vale",
  },
];

export const clientes = [
  { nome: "BRF", logo: logoBrf.url },
  { nome: "Cargill", logo: logoCargill.url },
  { nome: "Enel", logo: logoEnel.url },
  { nome: "Vale", logo: logoVale.url },
  { nome: "Anglo American", logo: logoAnglo.url },
  { nome: "PAE Editora", logo: logoPae.url },
  { nome: "A.Yoshii", logo: logoYoshii.url },
  { nome: "Acciona", logo: logoAcciona.url },
];
