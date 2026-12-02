import type { Metadata } from "next";
import { MessageSquareHeart, PenLine, Star } from "lucide-react";
import { Reviews } from "@/components/home/Reviews";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";

export const metadata: Metadata = {
  title: "Avaliações",
  description:
    "Veja a nota e as avaliações de clientes da Andréa Fonseca Pâtisserie no Google e deixe a sua opinião.",
  alternates: { canonical: "/avaliacoes" },
};

/** Atualiza a nota do Google no máximo 1 vez por dia. */
export const revalidate = 86400;

const steps = [
  { icon: MessageSquareHeart, title: "Abra nosso perfil", text: "Toque em “Avaliar no Google” logo abaixo." },
  { icon: Star, title: "Escolha as estrelas", text: "De 1 a 5, de acordo com a sua experiência." },
  { icon: PenLine, title: "Conte como foi", text: "Qual doce você provou? O que mais gostou?" },
];

export default function AvaliacoesPage() {
  return (
    <>
      <PageHero
        eyebrow="Avaliações"
        title="O carinho de quem"
        highlight="já provou."
        text="Cada avaliação é um presente para nós e ajuda outras pessoas a conhecerem a doceria."
      />

      <Reviews />

      <section className="py-20 md:py-24" aria-labelledby="avaliar-titulo">
        <Container>
          <Reveal className="text-center">
            <p className="eyebrow">Sua opinião importa</p>
            <h2 id="avaliar-titulo" className="mt-3 text-[2.4rem] leading-tight sm:text-5xl">
              Avalie em três passos
            </h2>
          </Reveal>
          <ol className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 90} className="h-full">
                  <div className="h-full rounded-[1.75rem] border border-rose-100 bg-white p-7 text-center">
                    <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-rose-100 text-rose-deep">
                      <s.icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-[1.5rem]">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="mt-10 text-center">
            <a
              href={links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center rounded-full bg-rose-deep px-8 font-semibold text-white transition-colors hover:bg-rose-deeper"
            >
              Avaliar no Google
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
