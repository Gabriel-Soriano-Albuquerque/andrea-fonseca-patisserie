import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { DeliveryLinks } from "@/components/delivery/DeliveryLinks";
import floralLeft from "../../../public/brand/floral-esquerda-transparente.png";
import floralRight from "../../../public/brand/floral-direita-transparente.png";

/** Foto real do banner principal. `null` = placeholder identificado. */
const heroImage: string | null = "/images/bolo-casamento-flores-brancas.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      {/* Florais em aquarela — da arte original da marca */}
      <Image
        src={floralLeft}
        alt=""
        aria-hidden="true"
        sizes="240px"
        className="pointer-events-none absolute -left-10 top-6 hidden w-52 select-none lg:block xl:w-60"
      />
      <Image
        src={floralRight}
        alt=""
        aria-hidden="true"
        sizes="220px"
        className="pointer-events-none absolute -right-8 bottom-0 hidden w-44 select-none xl:block 2xl:w-52"
      />

      <Container className="relative grid items-center gap-12 pb-16 pt-8 md:grid-cols-[1.05fr_0.95fr] md:gap-10 md:pb-24 md:pt-14 lg:pl-28 xl:pl-24">
        <div>
          <p className="eyebrow">Doceria e confeitaria · Espinheiro, Recife</p>
          <h1 className="mt-5 text-[3.1rem] leading-[0.98] sm:text-6xl lg:text-[4.6rem]">
            A delicadeza
            <span className="block italic text-rose-deep">que se prova.</span>
          </h1>
          <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-ink-soft">
            Doces, salgados, jantar e bolos personalizados, preparados com carinho para o seu dia a dia e
            para os seus momentos especiais.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row md:flex-col md:items-start lg:flex-row">
            <Button href="/cardapio" size="lg">
              Conheça nosso cardápio
            </Button>
            <Button href="/bolos-personalizados" size="lg" variant="outline">
              Encomende seu bolo
            </Button>
          </div>

          <div className="mt-10 border-t border-rose-200/70 pt-6">
            <p className="mb-3 text-sm font-medium text-ink-soft">Prefere receber em casa?</p>
            <DeliveryLinks variant="pill" />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[22rem] animate-fade-up [animation-delay:150ms] md:mr-0 md:max-w-[25rem] lg:max-w-[27rem]">
          {/* Moldura em arco — a "vitrine" da pâtisserie */}
          <div className="rounded-arch absolute -inset-3 border border-rose/50 md:-inset-4" aria-hidden="true" />
          <div className="rounded-arch relative overflow-hidden border-[6px] border-white shadow-soft">
            {heroImage ? (
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={heroImage}
                  alt="Bolo de dois andares com cobertura branca texturizada e rosas brancas de açúcar"
                  fill
                  priority
                  sizes="(min-width: 1024px) 430px, (min-width: 768px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <PhotoPlaceholder label="Foto principal em breve" className="aspect-[4/5] w-full" />
            )}
          </div>

          <Link
            href="/bolos-personalizados"
            className="group absolute -bottom-6 left-1/2 flex w-max -translate-x-1/2 items-center gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-soft transition-transform hover:-translate-y-0.5 md:-left-8 md:translate-x-0"
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-teal-100 text-teal-deep">
              <Sparkles className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="text-left leading-tight">
              <span className="block font-serif text-lg text-brown">Seu bolo, do seu jeito</span>
              <span className="flex items-center gap-1 text-xs font-semibold text-rose-deep">
                Monte e peça orçamento
                <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
