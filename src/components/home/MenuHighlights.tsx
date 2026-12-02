import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { categories } from "@/content/categories";

export function MenuHighlights() {
  return (
    <section className="py-20 md:py-28" aria-labelledby="cardapio-titulo">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Do nosso cardápio"
            title={<span id="cardapio-titulo">Do docinho ao jantar</span>}
            text="Sobremesas, bolos, salgados, opções para o jantar e bebidas para acompanhar."
          />
        </Reveal>
      </Container>

      {/* No celular, carrossel com rolagem lateral; no desktop, grade */}
      <div className="mt-12 md:mt-16">
        <div className="mx-auto w-full max-w-6xl lg:px-8">
          <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0">
            {categories.map((cat, i) => (
              <li key={cat.slug} className="w-[72%] shrink-0 snap-start sm:w-[42%] md:w-[30%] lg:w-auto">
                <Reveal delay={i * 90} className="h-full">
                  <Link
                    href={`/cardapio?categoria=${cat.slug}`}
                    className="group flex h-full flex-col rounded-[1.75rem] bg-white p-3 shadow-soft transition-transform duration-500 hover:-translate-y-1"
                  >
                    <div className="rounded-arch relative aspect-[4/5] overflow-hidden">
                      {cat.image ? (
                        <Image
                          src={cat.image}
                          alt={cat.imageAlt ?? cat.name}
                          fill
                          sizes="(min-width: 1024px) 20vw, (min-width: 768px) 30vw, 72vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <PhotoPlaceholder className="h-full w-full" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                      <h3 className="text-[1.75rem] leading-none lg:text-[1.6rem]">{cat.name}</h3>
                      {cat.items.length > 0 && (
                        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{cat.items.join(" · ")}</p>
                      )}
                      <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold text-rose-deep">
                        Ver no cardápio
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 text-center">
        <Button href="/cardapio" variant="outline">
          Ver cardápio completo
        </Button>
      </div>
    </section>
  );
}
