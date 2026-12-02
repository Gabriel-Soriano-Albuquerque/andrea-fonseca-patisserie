import type { Metadata } from "next";
import Image from "next/image";
import { Handshake, HeartHandshake, Sparkles } from "lucide-react";
import { Scallop } from "@/components/brand/Scallop";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { about } from "@/content/about";
import { cn } from "@/lib/cn";
import floralLeft from "../../../public/brand/floral-esquerda-transparente.png";
import floralRight from "../../../public/brand/floral-direita-transparente.png";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "Conheça a história da Andréa Fonseca Pâtisserie: de bolos feitos em casa em 2007 à confeitaria no Espinheiro, Recife, inaugurada em 2026.",
  alternates: { canonical: "/sobre" },
};

const pillarIcons = [Sparkles, Handshake, HeartHandshake];

export default function SobrePage() {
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
        <Container className="relative grid items-center gap-12 pb-16 pt-8 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:pb-24 md:pt-14">
          <div>
            <p className="eyebrow">Sobre nós</p>
            <h1 className="mt-4 text-[3rem] leading-[0.98] sm:text-7xl">
              {about.intro.title.split(" ")[0]}
              <span className="block italic text-rose-deep">{about.intro.title.split(" ").slice(1).join(" ")}</span>
            </h1>
            <p className="mt-6 font-serif text-2xl italic leading-snug text-brown sm:text-[1.7rem]">
              {about.intro.subtitle}
            </p>
            {about.intro.paragraphs.map((p) => (
              <p key={p.slice(0, 20)} className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink-soft">
                <span className="float-left mr-2 mt-1 font-serif text-6xl leading-[0.8] text-rose-deep">
                  {p.charAt(0)}
                </span>
                {p.slice(1)}
              </p>
            ))}
          </div>

          {about.image && (
            <div className="relative mx-auto w-full max-w-sm animate-fade-up [animation-delay:150ms]">
              <div className="rounded-arch absolute -inset-3 border border-rose/50" aria-hidden="true" />
              <div className="rounded-arch relative aspect-[4/5] overflow-hidden border-[6px] border-white shadow-soft">
                <Image
                  src={about.image}
                  alt="Andréa Fonseca, de dólmã branco, segurando um batedor e uma espátula"
                  fill
                  priority
                  sizes="(min-width: 768px) 384px, 90vw"
                  className="object-cover object-top"
                />
              </div>
              <p className="absolute -bottom-5 left-1/2 w-max -translate-x-1/2 rounded-2xl bg-white px-5 py-3 text-center shadow-soft">
                <span className="block font-serif text-xl text-brown">Andréa Fonseca</span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-deep">Fundadora e pâtissière</span>
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* ——— Linha do tempo ——— */}
      <section aria-labelledby="trajetoria-titulo">
        <Scallop colorClass="text-rose-50" />
        <div className="bg-rose-50 py-20 md:py-28">
          <Container>
            <Reveal className="mb-14 text-center md:mb-20">
              <p className="eyebrow">Nossa trajetória</p>
              <h2 id="trajetoria-titulo" className="mt-3 text-[2.4rem] leading-tight sm:text-5xl">
                Construída passo a passo
              </h2>
            </Reveal>

            <ol className="relative mx-auto max-w-4xl">
              {/* Linha central */}
              <span
                aria-hidden="true"
                className="absolute bottom-4 left-[1.15rem] top-4 w-px bg-gradient-to-b from-rose/30 via-rose to-rose-deep md:left-1/2"
              />
              {about.timeline.map((item, i) => {
                const left = i % 2 === 0;
                return (
                  <li key={item.mark} className="relative mb-12 pl-14 last:mb-0 md:mb-16 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                    {/* Marcador */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute left-0 top-1 flex size-[2.35rem] items-center justify-center rounded-full border-4 border-rose-50 md:left-1/2 md:-translate-x-1/2",
                        item.highlight ? "bg-rose-deep" : "bg-white ring-1 ring-rose",
                      )}
                    >
                      <span className={cn("size-2.5 rounded-full", item.highlight ? "bg-white" : "bg-rose-deep")} />
                    </span>

                    <Reveal className={cn(left ? "md:col-start-1 md:text-right" : "md:col-start-2")}>
                      <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-deep">{item.mark}</p>
                      <h3 className="mt-1 text-[1.75rem] leading-tight">{item.title}</h3>
                      <p
                        className={cn(
                          "mt-3 leading-relaxed text-ink-soft",
                          item.highlight && "rounded-2xl bg-white p-5 text-lg font-medium text-ink shadow-soft",
                        )}
                      >
                        {item.text}
                      </p>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </Container>
        </div>
        <Scallop colorClass="text-rose-50" flip />
      </section>

      {/* ——— Hoje ——— */}
      <section className="py-20 md:py-28" aria-labelledby="hoje-titulo">
        <Container className="max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow">Hoje</p>
            <h2 id="hoje-titulo" className="mt-3 text-[2.4rem] leading-tight sm:text-5xl">
              Tudo o que fez parte dessa caminhada
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">{about.today}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="/cardapio">Conheça o cardápio</Button>
              <Button href="/bolos-personalizados" variant="outline">
                Encomende seu bolo
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ——— Compromisso ——— */}
      <section aria-labelledby="compromisso-titulo">
        <Scallop colorClass="text-teal-50" />
        <div className="bg-teal-50 py-20 md:py-24">
          <Container>
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">Nosso compromisso</p>
              <h2 id="compromisso-titulo" className="mt-3 font-serif text-[2rem] italic leading-snug text-brown sm:text-[2.6rem]">
                “{about.commitment.text}”
              </h2>
            </Reveal>
            <ul className="mt-14 grid gap-5 md:grid-cols-3">
              {about.commitment.pillars.map((p, i) => {
                const Icon = pillarIcons[i % pillarIcons.length];
                return (
                  <li key={p.title}>
                    <Reveal delay={i * 90} className="h-full">
                      <div className="h-full rounded-[1.75rem] bg-white p-8 text-center shadow-soft">
                        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-teal-100 text-teal-deep">
                          <Icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
                        </span>
                        <h3 className="mt-5 text-[1.7rem]">{p.title}</h3>
                        <p className="mt-2 leading-relaxed text-ink-soft">{p.text}</p>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </Container>
        </div>
        <Scallop colorClass="text-teal-50" flip />
      </section>

      {/* ——— Encerramento ——— */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <Image
          src={floralRight}
          alt=""
          aria-hidden="true"
          sizes="200px"
          className="pointer-events-none absolute -right-10 bottom-0 hidden w-48 select-none lg:block"
        />
        <Container className="relative max-w-3xl text-center">
          <Reveal>
            <p className="font-serif text-3xl text-rose-deep sm:text-4xl">{about.closing.signature}</p>
            <p className="mt-4 font-serif text-[2rem] italic leading-snug text-brown sm:text-5xl">{about.closing.text}</p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
