/**
 * ENCOMENDAS ESPECIAIS — kits de festa
 * ------------------------------------------------------------------
 * `illustrative: true` = foto de referência (banco de imagens), exibida
 * com a etiqueta "Imagem ilustrativa". Ao trocar por uma foto real da
 * doceria, basta mudar para `false`.
 */
export type KitPhoto = { src: string; alt: string; illustrative: boolean };

export type Kit = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  photos: KitPhoto[];
  whatsappMessage: string;
};

export const kits: Kit[] = [
  {
    id: "docinhos",
    eyebrow: "Para adoçar a festa",
    title: "Docinhos para eventos",
    description:
      "Brigadeiros, beijinhos e docinhos finos enrolados um a um, prontos para encher a mesa de cor e sabor. Do clássico ao sofisticado, para aniversários, casamentos, batizados e chás.",
    highlights: ["Brigadeiros", "Beijinhos", "Docinhos finos", "Montagem para mesa de festa"],
    photos: [
      {
        src: "/images/kit-mesa-docinhos.jpg",
        alt: "Mesa de docinhos com bandejas de brigadeiros, beijinhos e docinhos com amendoim",
        illustrative: true,
      },
      {
        src: "/images/kit-brigadeiros.jpg",
        alt: "Brigadeiros com granulado de chocolate em forminhas",
        illustrative: true,
      },
      {
        src: "/images/kit-docinho-amendoim.jpg",
        alt: "Docinho coberto com amendoim e confeito de chocolate",
        illustrative: true,
      },
    ],
    whatsappMessage: "Olá! Gostaria de um orçamento de docinhos para festa.",
  },
  {
    id: "salgados",
    eyebrow: "Para servir e encantar",
    title: "Salgados para festas",
    description:
      "Salgadinhos crocantes e caprichados, mini-hambúrgueres e cestinhas recheadas, pensados para os convidados pegarem com a mão e voltarem para buscar mais.",
    highlights: ["Salgadinhos fritos", "Mini-hambúrgueres", "Cestinhas recheadas", "Quantidade conforme os convidados"],
    photos: [
      {
        src: "/images/kit-salgados-festa.jpg",
        alt: "Bandeja de salgadinhos decorados com manjericão, mini-hambúrgueres e cestinhas recheadas",
        illustrative: true,
      },
    ],
    whatsappMessage: "Olá! Gostaria de um orçamento de salgados para festa.",
  },
  {
    id: "forno",
    eyebrow: "Direto do forno",
    title: "Salgados de forno e pães",
    description:
      "Pães de queijo, folhados, tortas e pãezinhos recheados, dourados e quentinhos. Perfeitos para cafés da manhã especiais, reuniões e confraternizações.",
    highlights: ["Pães de queijo", "Folhados", "Tortas salgadas", "Pãezinhos recheados"],
    photos: [
      {
        src: "/images/paezinhos-queijo.jpg",
        alt: "Pãezinhos recheados cobertos com queijo ralado e raspas cor-de-rosa",
        illustrative: false,
      },
      {
        src: "/images/kit-salgados-forno.jpg",
        alt: "Mesa com pães de queijo, folhados recheados, torta salgada e pãezinhos",
        illustrative: true,
      },
    ],
    whatsappMessage: "Olá! Gostaria de um orçamento de salgados de forno e pães para um evento.",
  },
];

export const orderSteps = [
  { title: "Conte sobre a festa", text: "Data, tipo de evento e número de convidados." },
  { title: "Monte o seu kit", text: "Escolha docinhos, salgados e, se quiser, um bolo personalizado." },
  { title: "Receba o orçamento", text: "Nossa equipe confirma a data e passa o valor pelo WhatsApp." },
];
