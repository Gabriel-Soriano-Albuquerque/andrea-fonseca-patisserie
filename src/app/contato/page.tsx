import type { Metadata } from "next";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import {
  IFoodIcon,
  InstagramIcon,
  NoventaENoveIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/brand/SocialIcons";
import { Scallop } from "@/components/brand/Scallop";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { fullAddress, links, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contato e localização",
  description:
    "Endereço, horário de funcionamento, WhatsApp e redes sociais da Andréa Fonseca Pâtisserie, no Espinheiro, Recife. Segunda a sábado, das 11h às 20h.",
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  const channels = [
    {
      label: "WhatsApp",
      detail: site.contact.whatsappDisplay,
      href: links.whatsapp("Olá! Vim pelo site e gostaria de atendimento."),
      icon: <WhatsAppIcon className="size-6 text-[#25D366]" />,
    },
    {
      label: "Instagram",
      detail: `@${site.contact.instagramHandle}`,
      href: links.instagram,
      icon: <InstagramIcon className="size-6 text-[#E1306C]" />,
    },
    {
      label: "TikTok",
      detail: `@${site.contact.tiktokHandle}`,
      href: links.tiktok,
      icon: <TikTokIcon className="size-6 text-ink" />,
    },
    ...(site.delivery.ifood
      ? [{ label: "iFood", detail: "Peça pelo app", href: site.delivery.ifood, icon: <IFoodIcon className="size-6" /> }]
      : []),
    ...(site.delivery.noventaENove
      ? [
          {
            label: "99Food",
            detail: "Peça pelo app",
            href: site.delivery.noventaENove,
            icon: <NoventaENoveIcon className="size-6" />,
          },
        ]
      : []),
  ];

  return (
    <>
      <PageHero
        eyebrow="Contato e localização"
        title="Venha nos"
        highlight="fazer uma visita."
        text="Estamos no coração do Espinheiro, com a vitrine cheia de doces, salgados e cafés esperando por você."
      />

      <section aria-label="Endereço e mapa">
        <Scallop colorClass="text-rose-50" />
        <div className="bg-rose-50 py-16 md:py-24">
          <Container className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-10">
            {/* Informações */}
            <Reveal className="grid content-start gap-5">
              <div className="rounded-[1.75rem] bg-white p-7 shadow-soft sm:p-8">
                <div className="flex gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-deep">
                    <MapPin className="size-6" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-2xl">Endereço</h2>
                    <address className="mt-2 not-italic leading-relaxed text-ink-soft">{fullAddress}</address>
                    <a
                      href={links.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-rose-deep px-5 text-sm font-semibold text-white transition-colors hover:bg-rose-deeper"
                    >
                      <Navigation className="size-4" aria-hidden="true" />
                      Como chegar
                    </a>
                  </div>
                </div>
              </div>

              {site.openingHours && (
                <div className="rounded-[1.75rem] bg-white p-7 shadow-soft sm:p-8">
                  <div className="flex gap-4">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-deep">
                      <Clock className="size-6" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-2xl">Horário de funcionamento</h2>
                      <dl className="mt-3 grid gap-1">
                        {site.openingHours.map((h) => (
                          <div key={h.days}>
                            <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">{h.days}</dt>
                            <dd className="text-2xl font-semibold tracking-tight text-ink [font-variant-numeric:lining-nums]">
                              {h.hours}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <p className="mt-2 text-sm text-ink-soft">Domingo: fechado</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="rounded-[1.75rem] bg-white p-7 shadow-soft sm:p-8">
                <div className="flex gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-deep">
                    <Phone className="size-6" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-2xl">Telefone e WhatsApp</h2>
                    <a
                      href={`tel:+${site.contact.whatsapp}`}
                      className="mt-2 block text-2xl font-semibold tracking-tight text-ink hover:text-rose-deep [font-variant-numeric:lining-nums]"
                    >
                      {site.contact.whatsappDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Mapa */}
            <Reveal delay={100}>
              <div className="h-full min-h-[22rem] overflow-hidden rounded-[1.75rem] border-[6px] border-white bg-white shadow-soft">
                <iframe
                  title={`Mapa: ${site.name}, ${fullAddress}`}
                  src={links.mapsEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="size-full min-h-[22rem] rounded-[1.25rem]"
                />
              </div>
            </Reveal>
          </Container>
        </div>
        <Scallop colorClass="text-rose-50" flip />
      </section>

      {/* Canais */}
      <section className="py-20 md:py-24" aria-labelledby="canais-titulo">
        <Container>
          <Reveal className="text-center">
            <p className="eyebrow">Fale com a gente</p>
            <h2 id="canais-titulo" className="mt-3 text-[2.4rem] leading-tight sm:text-5xl">
              Escolha o seu canal
            </h2>
          </Reveal>
          <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {channels.map((c, i) => (
              <li key={c.label}>
                <Reveal delay={i * 60}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-[1.5rem] border border-rose-100 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-rose-deep/40 hover:shadow-soft"
                  >
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-cream">{c.icon}</span>
                    <span className="flex-1">
                      <span className="block font-semibold text-ink">{c.label}</span>
                      <span className="text-sm text-ink-soft">{c.detail}</span>
                    </span>
                    <span aria-hidden="true" className="text-rose-deep transition-transform group-hover:translate-x-1">
                      →
                    </span>
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
