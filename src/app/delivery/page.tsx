import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Info, Store } from "lucide-react";
import { IFoodIcon, NoventaENoveIcon, WhatsAppIcon } from "@/components/brand/SocialIcons";
import { Scallop } from "@/components/brand/Scallop";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { fullAddress, links, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Delivery",
  description:
    "Peça os doces, salgados e bolos da Andréa Fonseca Pâtisserie pelo iFood, 99Food ou WhatsApp. Delivery no Recife.",
  alternates: { canonical: "/delivery" },
};

export default function DeliveryPage() {
  const options = [
    site.delivery.ifood && {
      key: "ifood",
      name: "iFood",
      text: "Peça pelo app do iFood e acompanhe a entrega em tempo real.",
      href: site.delivery.ifood,
      cta: "Pedir pelo iFood",
      icon: <IFoodIcon className="size-10" />,
      ring: "hover:border-[#EA1D2C]/50",
      button: "bg-[#EA1D2C] hover:bg-[#c8101e] text-white",
    },
    site.delivery.noventaENove && {
      key: "99",
      name: "99Food",
      text: "Peça pelo app da 99Food com praticidade. No celular, o link abre direto a nossa loja.",
      href: site.delivery.noventaENove,
      cta: "Pedir pelo 99Food",
      icon: <NoventaENoveIcon className="size-10" />,
      ring: "hover:border-[#FFDD00]",
      button: "bg-[#FFDD00] hover:bg-[#f2d000] text-[#1A1A1A]",
    },
    {
      key: "whatsapp",
      name: "WhatsApp",
      text: "Fale direto com a nossa equipe para pedidos, dúvidas e encomendas.",
      href: links.whatsapp("Olá! Gostaria de fazer um pedido."),
      cta: "Pedir pelo WhatsApp",
      icon: <WhatsAppIcon className="size-10 text-[#25D366]" />,
      ring: "hover:border-[#25D366]/50",
      button: "bg-teal-deep hover:bg-teal-deeper text-white",
    },
  ].filter(Boolean) as {
    key: string;
    name: string;
    text: string;
    href: string;
    cta: string;
    icon: React.ReactNode;
    ring: string;
    button: string;
  }[];

  return (
    <>
      <PageHero
        eyebrow="Delivery"
        title="A delicadeza"
        highlight="na sua porta."
        text="Doces, salgados, bolos e cafés com o mesmo carinho da nossa vitrine. Escolha como prefere pedir."
      />

      <section aria-label="Canais de pedido">
        <Scallop colorClass="text-rose-50" />
        <div className="bg-rose-50 py-16 md:py-24">
          <Container>
            <ul className="grid gap-5 md:grid-cols-3">
              {options.map((o, i) => (
                <li key={o.key}>
                  <Reveal delay={i * 90} className="h-full">
                    <div
                      className={`flex h-full flex-col items-center rounded-[1.75rem] border-2 border-transparent bg-white p-8 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 ${o.ring}`}
                    >
                      <span className="flex size-20 items-center justify-center rounded-3xl bg-cream">{o.icon}</span>
                      <h2 className="mt-5 text-[2rem]">{o.name}</h2>
                      <p className="mt-2 flex-1 leading-relaxed text-ink-soft">{o.text}</p>
                      <a
                        href={o.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-7 inline-flex h-14 w-full items-center justify-center rounded-full text-base font-semibold transition-colors ${o.button}`}
                      >
                        {o.cta}
                        <span className="sr-only"> (abre em nova aba)</span>
                      </a>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal className="mx-auto mt-10 flex max-w-2xl items-start gap-3 rounded-2xl bg-white/70 p-5 text-sm leading-relaxed text-ink-soft">
              <Info className="mt-0.5 size-5 shrink-0 text-teal-deep" aria-hidden="true" />
              <p>
                Nos aplicativos, os preços, as taxas de entrega e a área atendida são definidos por cada plataforma e
                podem ser diferentes do preço de balcão do nosso{" "}
                <Link href="/cardapio" className="font-semibold text-rose-deep hover:underline">
                  cardápio
                </Link>
                .
              </p>
            </Reveal>
          </Container>
        </div>
        <Scallop colorClass="text-rose-50" flip />
      </section>

      <section className="py-20 md:py-24" aria-labelledby="retirada-titulo">
        <Container className="grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-[1.75rem] border border-rose-100 bg-white p-8">
            <Store className="size-8 text-rose-deep" strokeWidth={1.5} aria-hidden="true" />
            <h2 id="retirada-titulo" className="mt-4 text-[2rem]">
              Prefere buscar?
            </h2>
            <p className="mt-2 leading-relaxed text-ink-soft">
              Venha até a nossa loja e aproveite a vitrine completa: {fullAddress}.
            </p>
            <a
              href={links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 font-semibold text-rose-deep hover:underline"
            >
              Como chegar →
            </a>
          </Reveal>
          <Reveal delay={100} className="rounded-[1.75rem] border border-rose-100 bg-white p-8">
            <Clock className="size-8 text-teal-deep" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="mt-4 text-[2rem]">Quando estamos abertos</h2>
            {site.openingHours?.map((h) => (
              <p key={h.days} className="mt-2 text-ink-soft">
                <span className="block text-sm font-semibold uppercase tracking-[0.14em]">{h.days}</span>
                <span className="text-2xl font-semibold tracking-tight text-ink [font-variant-numeric:lining-nums]">
                  {h.hours}
                </span>
              </p>
            ))}
            <p className="mt-1 text-sm text-ink-soft">Domingo: fechado</p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
