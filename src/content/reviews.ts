/**
 * AVALIAÇÕES REAIS DE CLIENTES
 * ------------------------------------------------------------------
 * Somente avaliações reais, copiadas das plataformas (Google, iFood),
 * com a fonte indicada. Lista vazia = a seção não aparece no site.
 */
export type Review = {
  author: string;
  text: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  source: "Google" | "iFood" | "Instagram";
  /** Link para a avaliação original, se disponível. */
  url?: string;
};

export const reviews: Review[] = [];
