// Catalogue of panel models. Each option's `design` is a generator id in LaserPanel.tsx.
export type Finish = "steel" | "black";
export type Opcao = { design: string; nome: string; desc: string; finish: Finish };
export type Modelo = {
  slug: string;
  nome: string;
  uso: string;
  resumo: string;
  indicado: string[];
  opcoes: Opcao[];
};

export const modelos: Modelo[] = [
  {
    slug: "linhas",
    nome: "Linhas",
    uso: "Painel de parede",
    resumo:
      "Rasgos retos e curvos que criam ritmo e movimento. É o estilo mais limpo, combina com ambientes modernos e deixa passar bastante luz.",
    indicado: ["Painel de parede", "Cabeceira", "Recepção", "Fachada"],
    opcoes: [
      { design: "linhas-1", nome: "Onda", desc: "Faixas horizontais que abrem e fecham como uma onda.", finish: "steel" },
      { design: "linhas-2", nome: "Compasso", desc: "Rasgos verticais de alturas diferentes, lado a lado.", finish: "black" },
      { design: "linhas-3", nome: "Diagonal", desc: "Riscos inclinados, interrompidos em pontos variados.", finish: "steel" },
      { design: "linhas-4", nome: "Tijolinho", desc: "Traços curtos e longos alinhados em fileiras.", finish: "black" },
      { design: "linhas-5", nome: "Leque", desc: "Raios que abrem de baixo para cima, como um sol nascendo.", finish: "steel" },
      { design: "linhas-6", nome: "Maré", desc: "Linhas onduladas que correm de um lado ao outro.", finish: "black" },
    ],
  },
  {
    slug: "organico",
    nome: "Orgânico",
    uso: "Divisória de ambiente",
    resumo:
      "Formas inspiradas na natureza: folhas, flores, pedras e água. Deixa o ambiente mais aconchegante e cria sombras bonitas quando a luz atravessa.",
    indicado: ["Divisória de ambiente", "Área gourmet", "Jardim", "Varanda"],
    opcoes: [
      { design: "organico-1", nome: "Seixos", desc: "Recortes ovais soltos, como pedras de rio.", finish: "black" },
      { design: "organico-2", nome: "Folhas", desc: "Folhas espalhadas por toda a chapa.", finish: "steel" },
      { design: "organico-3", nome: "Ramos", desc: "Três galhos subindo com folhas dos dois lados.", finish: "black" },
      { design: "organico-4", nome: "Bambu", desc: "Hastes verticais divididas em gomos.", finish: "steel" },
      { design: "organico-5", nome: "Correnteza", desc: "Riscos sinuosos descendo como água.", finish: "black" },
      { design: "organico-6", nome: "Flores", desc: "Flores de cinco pétalas em tamanhos variados.", finish: "steel" },
    ],
  },
  {
    slug: "geometrico",
    nome: "Geométrico",
    uso: "Fachada",
    resumo:
      "Triângulos, hexágonos, losangos e círculos repetidos em malha. Visual marcante, muito usado em fachadas e portões.",
    indicado: ["Fachada", "Portão", "Muro", "Guarda-corpo"],
    opcoes: [
      { design: "geo-1", nome: "Triângulos", desc: "Triângulos virados para lados diferentes.", finish: "black" },
      { design: "geo-2", nome: "Colmeia", desc: "Hexágonos que crescem no meio da chapa.", finish: "steel" },
      { design: "geo-3", nome: "Losangos", desc: "Losangos grandes no centro e pequenos nas bordas.", finish: "black" },
      { design: "geo-4", nome: "Mosaico", desc: "Quadrados que aumentam e diminuem em diagonal.", finish: "steel" },
      { design: "geo-5", nome: "Círculos", desc: "Furos redondos formando ondas a partir do centro.", finish: "black" },
      { design: "geo-6", nome: "Espinha de peixe", desc: "Setas em zigue-zague, uma fileira para cada lado.", finish: "steel" },
    ],
  },
  {
    slug: "chuva",
    nome: "Chuva",
    uso: "Fechamento de janela",
    resumo:
      "Recortes que caem de cima para baixo e vão sumindo. Dá privacidade na parte de baixo e deixa a luz entrar por cima.",
    indicado: ["Fechamento de janela", "Varanda", "Porta", "Biombo"],
    opcoes: [
      { design: "chuva-1", nome: "Chuva fina", desc: "Traços verticais que vão ficando menores.", finish: "steel" },
      { design: "chuva-2", nome: "Gotas", desc: "Furos redondos grandes em cima e pequenos embaixo.", finish: "black" },
      { design: "chuva-3", nome: "Garoa", desc: "Tracinhos inclinados, como chuva com vento.", finish: "steel" },
      { design: "chuva-4", nome: "Cortina", desc: "Rasgos longos de alturas diferentes, com pingos na ponta.", finish: "black" },
      { design: "chuva-5", nome: "Bolhas", desc: "Círculos que sobem e vão rareando no alto.", finish: "steel" },
      { design: "chuva-6", nome: "Código", desc: "Quadradinhos em colunas, de cima e de baixo.", finish: "black" },
    ],
  },
];

export const getModelo = (slug: string) => modelos.find((m) => m.slug === slug);
