/**
 * GALERIA DE TRABALHOS REALIZADOS
 * ------------------------------------------------------------------
 * Fotos reais enviadas pela doceria. Usada na Home e, nas próximas
 * etapas, nas páginas de Encomendas e Bolos personalizados.
 * Para adicionar: coloque a foto em /public/images e inclua um item aqui.
 */
export type GalleryTag = "casamento" | "aniversario" | "festa-infantil" | "tortas" | "salgados";

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  tags: GalleryTag[];
};

export const gallery: GalleryItem[] = [
  {
    src: "/images/bolo-casamento-flores-brancas.jpg",
    alt: "Bolo de dois andares com cobertura branca texturizada e rosas brancas de açúcar",
    title: "Bolo de casamento com flores brancas",
    tags: ["casamento"],
  },
  {
    src: "/images/bolo-aniversario-personalizado.jpg",
    alt: "Bolo personalizado de aniversário de 67 anos, com nome em topo espelhado, macarons e folhagens",
    title: "Aniversário de 67 anos",
    tags: ["aniversario"],
  },
  {
    src: "/images/bolo-festa-infantil-fundo-do-mar.jpg",
    alt: "Bolo azul com tema fundo do mar, com caranguejo, corais e conchas",
    title: "Festa infantil: fundo do mar",
    tags: ["festa-infantil", "aniversario"],
  },
  {
    src: "/images/torta-morango.jpg",
    alt: "Torta de morango fatiada, com creme e morangos frescos",
    title: "Torta de morango",
    tags: ["tortas"],
  },
  {
    src: "/images/coraxinha.jpg",
    alt: "Coraxinha: coxinha empanada em formato de coração",
    title: "Coraxinha",
    tags: ["salgados"],
  },
  {
    src: "/images/coxinha-camarao.jpg",
    alt: "Duas coxinhas com cauda de camarão e pipeta de molho, servidas em forminhas",
    title: "Coxinhas com camarão",
    tags: ["salgados"],
  },
  {
    src: "/images/empada-camarao.jpg",
    alt: "Empada de camarão partida ao meio, servida com café em mesa de frente para a rua",
    title: "Empada de camarão",
    tags: ["salgados"],
  },
];
