/**
 * NOTA E AVALIAÇÕES DO GOOGLE — atualização automática
 * ------------------------------------------------------------------
 * Consulta a Google Places API (New) no servidor e guarda o resultado
 * em cache por 24 h. Variáveis de ambiente:
 *   GOOGLE_PLACES_API_KEY  (obrigatória para ativar)
 *   GOOGLE_PLACE_ID        (opcional — sem ele, a busca é feita pelo nome + endereço)
 * Sem chave, ou se a consulta falhar, usa os valores de `site.google.rating`.
 */
import { fullAddress, site } from "@/content/site";

export type GoogleRating = {
  value: number;
  count: number;
  /** true = veio do Google agora; false = valor salvo em site.ts */
  live: boolean;
};

const ONE_DAY = 60 * 60 * 24;

type PlaceRating = { rating?: number; userRatingCount?: number };

async function fetchPlace(key: string): Promise<PlaceRating | undefined> {
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (placeId) {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount" },
      next: { revalidate: ONE_DAY },
    });
    if (!res.ok) throw new Error(`Places API ${res.status}`);
    return res.json();
  }

  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "places.id,places.rating,places.userRatingCount",
    },
    body: JSON.stringify({
      textQuery: `${site.google.profileName}, ${fullAddress}`,
      languageCode: "pt-BR",
      regionCode: "BR",
    }),
    next: { revalidate: ONE_DAY },
  });
  if (!res.ok) throw new Error(`Places API ${res.status}`);
  const data = (await res.json()) as { places?: (PlaceRating & { id?: string })[] };
  return data.places?.[0];
}

export async function getGoogleRating(): Promise<GoogleRating | null> {
  const fallback = site.google.rating
    ? { value: site.google.rating.value, count: site.google.rating.count, live: false }
    : null;

  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return fallback;

  try {
    const place = await fetchPlace(key);
    if (typeof place?.rating !== "number" || typeof place?.userRatingCount !== "number") return fallback;
    return { value: place.rating, count: place.userRatingCount, live: true };
  } catch (error) {
    console.error("[google-rating] usando valores salvos:", error);
    return fallback;
  }
}
