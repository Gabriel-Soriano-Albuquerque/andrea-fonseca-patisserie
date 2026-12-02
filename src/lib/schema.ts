import { links, site } from "@/content/site";

/**
 * Dados estruturados (schema.org) para negócio local.
 * Apenas informações confirmadas entram aqui — campos `null` são omitidos.
 */
export function bakeryJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/brand/logo-andrea-fonseca.png`,
    logo: `${site.url}/brand/logo-andrea-fonseca.png`,
    telephone: `+${site.contact.whatsapp}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: `${site.address.neighborhood}, ${site.address.city}`,
      addressRegion: site.address.state,
      addressCountry: site.address.country,
      ...(site.address.postalCode && { postalCode: site.address.postalCode }),
    },
    sameAs: [links.instagram, links.tiktok],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.openingHoursSchema.days,
        opens: site.openingHoursSchema.opens,
        closes: site.openingHoursSchema.closes,
      },
    ],
  };
  return data;
}
