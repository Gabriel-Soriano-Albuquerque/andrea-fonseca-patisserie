/**
 * Categorias do cardápio, conforme o briefing.
 * Os produtos individuais (com foto, descrição e preço) ficarão em
 * `products.ts` quando o cardápio real for enviado.
 */
export type CategorySlug = "sobremesas" | "bolos" | "salgados" | "jantar" | "bebidas";

export type Category = {
  slug: CategorySlug;
  name: string;
  items: string[];
  /** Foto real da categoria. `null` = exibe placeholder identificado. */
  image: string | null;
  /** Descrição da foto para acessibilidade. */
  imageAlt?: string;
};

export const categories: Category[] = [
  {
    slug: "sobremesas",
    name: "Sobremesas",
    items: ["Docinhos diversos", "Fatias de tortas", "Brownies", "Cookies"],
    image: "/images/fatia-torta-morango-ninho.jpg",
    imageAlt: "Fatia de torta de morango com Ninho: massa amanteigada, creme e morangos inteiros",
  },
  {
    slug: "bolos",
    name: "Bolos",
    items: ["Bolos inteiros", "Minibolos", "Bolos no pote", "Bolos personalizados"],
    image: "/images/torta-morango.jpg",
    imageAlt: "Bolo de morango fatiado, com creme e morangos frescos",
  },
  {
    slug: "salgados",
    name: "Salgados",
    items: ["Coxinhas diversas", "Empadas", "Pastel de forno", "Pães artesanais"],
    image: "/images/coraxinha.jpg",
    imageAlt: "Coraxinha: coxinha empanada em formato de coração",
  },
  {
    slug: "jantar",
    name: "Jantar",
    items: ["Cuscuz recheado", "Sopas", "Mungunzá"],
    image: "/images/cuscuz-frango.jpg",
    imageAlt: "Cuscuz recheado com frango, coberto com creme de queijo",
  },
  {
    slug: "bebidas",
    name: "Bebidas",
    items: ["Cafés", "Chás gelados", "Água", "Refrigerantes", "Sucos", "Soda italiana"],
    image: "/images/cha-morango-laranja.jpg",
    imageAlt: "Chá gelado de morango com laranja, servido em taça com gelo",
  },
];
