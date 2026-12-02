import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const routes = ["", "/cardapio", "/bolos-personalizados", "/encomendas", "/delivery", "/sobre", "/avaliacoes", "/contato"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/cardapio" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/bolos-personalizados" || route === "/cardapio" ? 0.9 : 0.7,
  }));
}
