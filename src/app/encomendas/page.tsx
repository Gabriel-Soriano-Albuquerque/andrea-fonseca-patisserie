import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Scallop } from "@/components/brand/Scallop";
import { InstagramIcon, WhatsAppIcon } from "@/components/brand/SocialIcons";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { gallery } from "@/content/gallery";
import { links } from "@/content/site";
import { kits, orderSteps, type KitPhoto } from "@/content/special-orders";
import { cn } from "@/lib/cn";
import floralLeft from "../../../public/brand/floral-esquerda-transparente.png";

/** Etiqueta "Imagem ilustrativa" sobre as fotos de referência (desativada a pedido da doceria). */
const SHOW_ILLUSTRATIVE_BADGE = false;

export const metadata: Metadata = {
  title: "Encomendas especiais e kits de festa em Recife",
  description:
    "Kits de festa, docinhos e salgados para eventos e bolos personalizados no Espinheiro, Recife. Peça seu orçamento pelo WhatsApp.",
  alternates: { canonical: "/encomendas" },
};

function Photo({
  photo,
  className,
  sizes,
  compact,
}: {
  photo: KitPhoto;
  className?: string;
  sizes: string;
  compact?: boolean;
}) {
  return (
    <figure className={cn("relative overflow-hidden", className)}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
      {SHOW_ILLUSTRATIVE_BADGE && photo.illustrative && (
        <figcaption
          className={cn(
            "absolute rounded-full bg-white/85 font-semibold uppercase text-ink-soft backdrop-blur",
            compact
              ? "bottom-1 left-1 px-1.5 py-0.5 text-[0.5rem] tracking-[0.08em]"
              : "bottom-2 left-2 px-2.5 py-1 text-[0.62rem] tracking-[0.12em]",
          )}
        >
          {compact ? "Ilustrativa" : "Imagem ilustrativa"}
        </figcaption>
      )}
    </figure>
  );
}

const cakeGallery = gallery.filter((g) =>
  g.tags.some((t) => t === "casamento" || t === "aniversario" || t === "festa-infantil"),
);

export default function EncomendasPage() {
  return (
    <>
      {/* ——— Abertura ——— */}
      <section className="relative overflow-hidden">
        <Image
          src={floralLeft}
          alt=""
          aria-hidden="true"
          sizes="200px"
          className="pointer-events-none absolute -left-12 top-2 hidden w-44 select-none xl:block"
        />
        <Container className="relative pb-14 pt-10 text-center md:pb-20 md:pt-16">
          <p className="eyebrow animate-fade-up">Encomendas especiais</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-[3rem] leading-[0.98] [animation-delay:80ms] sm:text-7xl">
            Sua festa,
            <span className="block italic text-rose-deep">do nosso jeitinho.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-soft [animation-delay:160ms]">
            Kits de festa, docinhos, salgados e bolos personalizados preparados sob encomenda, com o mesmo carinho
            de sempre. Conte o que você está planejando e montamos tudo com você.
          </p>
          <div className="mt-8 flex animate-fade-up flex-col justify-center gap-3 [animation-delay:240ms] sm:flex-row">
            <a
              href={links.whatsapp("Olá! Gostaria de um orçamento de encomenda para festa.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-teal-deep px-7 font-semibold text-white transition-colors hover:bg-teal-deeper"
            >
              <WhatsAppIcon className="size-5" />
              Solicitar orçamento
            </a>
            <a
              href="#kits"
              className="inline-flex h-13 items-center justify-center rounded-full border border-rose-deep/60 px-7 font-semibold text-rose-deep transition-colors hover:bg-rose-50"
            >
              Ver os kits
            </a>
          </div>
        </Container>
      </section>

      {/* ——— Kits ——— */}
      <section id="kits" className="scroll-mt-[calc(var(--header-offset)+1rem)]" aria-label="Kits de festa">
        <Scallop colorClass="text-rose-50" />
        <div className="bg-rose-50 py-20 md:py-28">
          <Container className="grid gap-20 md:gap-28">
            {kits.map((kit, i) => {
              const [main, ...rest] = kit.photos;
              const reverse = i % 2 === 1;
              return (
                <article key={kit.id} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
                  <Reveal className={cn(reverse && "md:order-2")}>
                    <div className="relative mx-auto max-w-md">
                      <div className="rounded-arch absolute -inset-3 border border-rose/40" aria-hidden="true" />
                      <Photo
                        photo={main}
                        sizes="(min-width: 768px) 440px, 90vw"
                        className="rounded-arch aspect-[4/5] border-[6px] border-white shadow-soft"
                      />
                      {rest.length > 0 && (
                        <div className={cn("absolute -bottom-8 flex gap-3", reverse ? "-left-4 sm:-left-8" : "-right-4 sm:-right-8")}>
                          {rest.map((p) => (
                            <Photo
                              key={p.src}
                              photo={p}
                              compact
                              sizes="140px"
                              className="size-28 rounded-2xl border-4 border-white shadow-soft sm:size-32"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </Reveal>

                  <Reveal delay={100} className={cn(rest.length > 0 && "mt-6 md:mt-0")}>
                    <p className="eyebrow">{kit.eyebrow}</p>
                    <h2 className="mt-3 text-[2.4rem] leading-[1.04] sm:text-5xl">{kit.title}</h2>
                    <p className="mt-5 max-w-md leading-relaxed text-ink-soft">{kit.description}</p>
                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {kit.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2.5 text-[0.95rem] text-ink">
                          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-deep">
                            <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                          </span>
                          {h}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={links.whatsapp(kit.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-rose-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-rose-deeper"
                    >
                      <WhatsAppIcon className="size-4" />
                      Pedir orçamento
                    </a>
                  </Reveal>
                </article>
              );
            })}
          </Container>
        </div>
        <Scallop colorClass="text-rose-50" flip />
      </section>

      {/* ——— Bolos personalizados (fotos reais) ——— */}
      <section className="py-20 md:py-28" aria-labelledby="bolos-titulo">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Bolos personalizados</p>
            <h2 id="bolos-titulo" className="mt-3 text-[2.4rem] leading-tight sm:text-5xl">
              O bolo é a estrela da festa
            </h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Alguns dos bolos que já preparamos. Criatividade sem limites: você imagina, a gente faz.
            </p>
          </Reveal>
          <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {cakeGallery.map((g, i) => (
              <li key={g.src} className={cn(i === 0 && "col-span-2 md:col-span-1")}>
                <Reveal delay={i * 80}>
                  <figure className="group overflow-hidden rounded-[1.5rem] bg-white p-2 shadow-soft">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.1rem]">
                      <Image
                        src={g.src}
                        alt={g.alt}
                        fill
                        sizes="(min-width: 768px) 30vw, 45vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <figcaption className="px-2 pb-1 pt-3 font-serif text-lg text-brown">{g.title}</figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <Link
              href="/bolos-personalizados"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-teal-deep px-6 font-semibold text-white transition-colors hover:bg-teal-deeper"
            >
              Montar meu bolo
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* ——— Como encomendar ——— */}
      <section aria-labelledby="como-titulo">
        <Scallop colorClass="text-teal-50" />
        <div className="bg-teal-50 py-20 md:py-24">
          <Container>
            <Reveal className="text-center">
              <p className="eyebrow">Como encomendar</p>
              <h2 id="como-titulo" className="mt-3 text-[2.4rem] leading-tight sm:text-5xl">
                Simples, do primeiro contato à festa
              </h2>
            </Reveal>
            <ol className="mt-12 grid gap-5 md:grid-cols-3">
              {orderSteps.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={i * 90} className="h-full">
                    <div className="h-full rounded-[1.75rem] bg-white p-8 shadow-soft">
                      <span className="font-serif text-5xl italic text-rose">0{i + 1}</span>
                      <h3 className="mt-3 text-[1.6rem]">{s.title}</h3>
                      <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
            <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={links.whatsapp("Olá! Gostaria de um orçamento de encomenda para festa.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-teal-deep px-7 font-semibold text-white transition-colors hover:bg-teal-deeper"
              >
                <WhatsAppIcon className="size-5" />
                Solicitar orçamento pelo WhatsApp
              </a>
              <a
                href={links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-teal-deep/40 bg-white/60 px-6 font-semibold text-teal-deep transition-colors hover:bg-white"
              >
                <InstagramIcon className="size-4" />
                Ver mais no Instagram
              </a>
            </div>
            <p className="mx-auto mt-6 max-w-lg text-center text-xs leading-relaxed text-ink-soft">
              Valores e disponibilidade são confirmados pela nossa equipe no atendimento. Algumas fotos desta página
              são ilustrativas.
            </p>
          </Container>
        </div>
        <Scallop colorClass="text-teal-50" flip />
      </section>
    </>
  );
}
