export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Cardápio", href: "/cardapio" },
  { label: "Bolos personalizados", href: "/bolos-personalizados" },
  { label: "Encomendas", href: "/encomendas" },
  { label: "Delivery", href: "/delivery" },
  { label: "Sobre nós", href: "/sobre" },
  { label: "Contato", href: "/contato" },
] as const;

export const footerNav = [
  ...mainNav,
  { label: "Avaliações", href: "/avaliacoes" },
] as const;
