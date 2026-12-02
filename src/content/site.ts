/**
 * CONFIGURAÇÃO CENTRAL DO SITE
 * ------------------------------------------------------------------
 * Tudo o que muda com frequência (contatos, links, horários) fica aqui.
 * Regra do projeto: nenhum dado é inventado. Campos ainda não informados
 * ficam como `null` — e o site simplesmente NÃO exibe o botão/informação
 * correspondente até que o valor real seja preenchido.
 */

export const site = {
  name: "Andréa Fonseca Pâtisserie",
  shortName: "Andréa Fonseca",
  description:
    "Doceria e confeitaria no Espinheiro, Recife. Sobremesas, salgados, jantar, bebidas e bolos personalizados por encomenda.",

  /** Domínio de produção. Defina NEXT_PUBLIC_SITE_URL no ambiente de deploy. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  address: {
    street: "Rua Barão do Itamaracá, 284, loja 04",
    neighborhood: "Espinheiro",
    city: "Recife",
    state: "PE",
    country: "BR",
    postalCode: "52020-070" as string | null,
  },

  contact: {
    /** Apenas dígitos, com DDI 55 + DDD 81. */
    whatsapp: "5581988490530",
    whatsappDisplay: "(81) 98849-0530",
    instagramHandle: "andreafonsecapatissier",
    tiktokHandle: "andreafonsecapatissier",
  },

  /** Links oficiais de delivery — serão fornecidos pela doceria. */
  delivery: {
    ifood:
      "https://www.ifood.com.br/delivery/recife-pe/andrea-fonseca-patissier-espinheiro/42c50625-ba83-4582-92f6-4a4f3934c1c9" as
        | string
        | null,
    noventaENove: "https://oia.99app.com/dlp9/793TKN" as string | null,
  },

  /** Perfil da empresa no Google (nome exatamente como aparece lá). */
  google: {
    profileName: "Andrea Fonseca Pâtisserie",
    /**
     * Valores de RESERVA. Com GOOGLE_PLACES_API_KEY configurada, o site busca
     * a nota e o total atualizados direto do Google (ver src/lib/google-rating.ts)
     * e só usa estes números se a consulta falhar.
     */
    rating: { value: 5.0, count: 43, checkedAt: "2026-11-27" } as {
      value: number;
      count: number;
      checkedAt: string;
    } | null,
  },

  /** Horário de funcionamento (texto exibido no site). */
  openingHours: [{ days: "Segunda a sábado", hours: "11h às 20h" }] as { days: string; hours: string }[] | null,

  /** Mesmo horário em formato schema.org, para o Google. */
  openingHoursSchema: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "11:00",
    closes: "20:00",
  },

  /** Dias em que a loja NÃO abre (0 = domingo). Usado no calendário de retirada. */
  closedWeekdays: [0] as number[],

  /** Bolos personalizados: retirada na loja e antecedência mínima (dias). */
  customCakes: {
    pickupOnly: true,
    minLeadDays: 3,
  },
} as const;

export const links = {
  whatsapp: (message?: string) =>
    `https://wa.me/${site.contact.whatsapp}${
      message ? `?text=${encodeURIComponent(message)}` : ""
    }`,
  instagram: `https://www.instagram.com/${site.contact.instagramHandle}/`,
  tiktok: `https://www.tiktok.com/@${site.contact.tiktokHandle}`,
  /** Abre o perfil da doceria no Google Maps (rotas, fotos e avaliações). */
  /** Mapa incorporável (sem chave de API). */
  mapsEmbed: `https://www.google.com/maps?output=embed&hl=pt-BR&q=${encodeURIComponent(
    `${site.google.profileName}, ${site.address.street}, ${site.address.neighborhood}, ${site.address.city} - ${site.address.state}`,
  )}`,
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${site.google.profileName}, ${site.address.street}, ${site.address.neighborhood}, ${site.address.city} - ${site.address.state}, ${site.address.postalCode ?? ""}`,
  )}`,
};

export const fullAddress = `${site.address.street} – ${site.address.neighborhood}, ${site.address.city} – ${site.address.state}${
  site.address.postalCode ? `, ${site.address.postalCode}` : ""
}`;

/**
 * Durante a fase de aprovação, NEXT_PUBLIC_SHOW_PENDING=true exibe
 * marcadores "link pendente" no lugar dos botões ainda sem URL,
 * para que o layout possa ser avaliado. Em produção, fica desligado.
 */
export const showPending = process.env.NEXT_PUBLIC_SHOW_PENDING === "true";
