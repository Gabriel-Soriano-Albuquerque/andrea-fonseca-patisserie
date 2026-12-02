import type { Metadata } from "next";
import Image from "next/image";
import { MessageCircleHeart, Palette, Sparkles } from "lucide-react";
import { CakeBuilder } from "@/components/cake-builder/CakeBuilder";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Scallop } from "@/components/brand/Scallop";
import floralLeft from "../../../public/brand/floral-esquerda-transparente.png";

export const metadata: Metadata = {
  title: "Bolos personalizados em Recife",
  description:
    "Seu bolo, do seu jeito! Bolos personalizados para aniversários, casamentos, batizados e festas no Espinheiro, Recife. Monte o seu e peça um orçamento pelo WhatsApp.",
  alternates: { canonical: "/bolos-personalizados" },
};

/** Fotos REAIS de bolos personalizados da doceria. */
const showcase = [
  {
    src: "/images/bolo-casamento-flores-brancas.jpg",
    alt: "Bolo de casamento de dois andares com rosas brancas de açúcar",
    label: "Casamento",
  },
  {
    src: "/images/bolo-aniversario-personalizado.jpg",
    alt: "Bolo personalizado de aniversário de 67 anos com topo espelhado e macarons",
    label: "Aniversário",
  },
  {
    src: "/images/bolo-festa-infantil-fundo-do-mar.jpg",
    alt: "Bolo azul com tema fundo do mar, com caranguejo, corais e conchas",
    label: "Festa infantil",
  },
];

const promises = [
  { icon: Sparkles, title: "Criatividade sem limites", text: "Qualquer massa, recheio, tamanho ou tema." },
  { icon: Palette, title: "Feito para você", text: "Cada detalhe pensado para a sua celebração." },
  { icon: MessageCircleHeart, title: "Orçamento sem compromisso", text: "Conversamos com você pelo WhatsApp." },
];

export default function BolosPersonalizadosPage() {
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
        <Container className="relative grid items-center gap-12 pb-14 pt-8 md:pb-20 md:pt-14 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="text-center lg:text-left">
            <p className="eyebrow">Bolos personalizados</p>
            <h1 className="mt-4 text-[3.1rem] leading-[0.98] sm:text-7xl">
              Seu bolo,
              <span className="block italic text-rose-deep">do seu jeito!</span>
            </h1>
            <p className="mx-auto mt-6 max-w-md text-[1.05rem] leading-relaxed text-ink-soft lg:mx-0">
              Trabalhamos com criatividade sem limites: você imagina e nós transformamos em bolo. Monte o seu em
              poucos passos e receba o orçamento pelo WhatsApp.
            </p>
            <a
              href="#monte-seu-bolo"
              className="mt-8 inline-flex h-13 items-center justify-center rounded-full bg-rose-deep px-7 text-[0.95rem] font-semibold text-white shadow-[0_6px_18px_-8px_rgb(184_71_85/0.6)] transition-colors hover:bg-rose-deeper"
            >
              Começar a montar
            </a>
          </div>

          <ul className="grid grid-cols-3 items-end gap-3 sm:gap-4">
            {showcase.map((p, i) => (
              <li
                key={p.src}
                className={i === 1 ? "animate-fade-up [animation-delay:120ms]" : "animate-fade-up [animation-delay:220ms]"}
              >
                <figure className={i === 1 ? "" : "translate-y-0 lg:-translate-y-6"}>
                  <div className="rounded-arch relative aspect-[3/4] overflow-hidden border-4 border-white shadow-soft sm:border-[6px]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 18vw, 30vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-2 text-center text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-teal-deep sm:text-xs">
                    {p.label}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ——— Compromissos ——— */}
      <Container>
        <ul className="grid gap-4 border-y border-rose-100 py-8 sm:grid-cols-3">
          {promises.map((p) => (
            <li key={p.title} className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-deep">
                <p.icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-ink">{p.title}</span>
                <span className="text-sm text-ink-soft">{p.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>

      {/* ——— Montador ——— */}
      <section id="monte-seu-bolo" className="scroll-mt-[calc(var(--header-offset)+1rem)] pt-16 md:pt-20" aria-labelledby="montador-titulo">
        <Container>
          <Reveal className="mb-10 text-center">
            <p className="eyebrow">Monte o seu bolo</p>
            <h2 id="montador-titulo" className="mt-3 text-[2.4rem] leading-tight sm:text-5xl">
              Conte para a gente como você imagina
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-ink-soft">
              Escreva livremente em cada etapa — as sugestões são só para inspirar. Se ainda não souber algo, é só
              seguir em frente.
            </p>
          </Reveal>
        </Container>
        <Scallop colorClass="text-rose-50" />
        <div className="bg-rose-50 py-12 md:py-16">
          <Container>
            <CakeBuilder />
          </Container>
        </div>
        <Scallop colorClass="text-rose-50" flip />
      </section>
    </>
  );
}
