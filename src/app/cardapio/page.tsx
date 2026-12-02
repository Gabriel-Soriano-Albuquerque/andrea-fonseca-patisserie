import type { Metadata } from "next";
import Image from "next/image";
import { Store } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { DeliveryLinks } from "@/components/delivery/DeliveryLinks";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
import floralLeft from "../../../public/brand/floral-esquerda-transparente.png";
import floralRight from "../../../public/brand/floral-direita-transparente.png";

export const metadata: Metadata = {
  title: "Cardápio",
  description:
    "Cardápio da Andréa Fonseca Pâtisserie no Espinheiro, Recife: fatias de tortas, bolos, salgados, pães artesanais, jantar e bebidas. Peça pelo iFood, 99Food ou WhatsApp.",
  alternates: { canonical: "/cardapio" },
};

export default function CardapioPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-cream">
        <Image
          src={floralLeft}
          alt=""
          aria-hidden="true"
          sizes="200px"
          className="pointer-events-none absolute -left-12 top-4 hidden w-44 select-none lg:block xl:w-52"
        />
        <Image
          src={floralRight}
          alt=""
          aria-hidden="true"
          sizes="200px"
          className="pointer-events-none absolute -right-10 bottom-0 hidden w-40 select-none lg:block xl:w-48"
        />
        <Container className="relative pb-12 pt-10 text-center md:pb-16 md:pt-16">
          <p className="eyebrow animate-fade-up">Cardápio</p>
          <h1 className="mt-4 text-[3rem] leading-[0.98] [animation-delay:80ms] sm:text-7xl">
            Feito para
            <span className="block italic text-rose-deep">provar e lembrar.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-[1.02rem] leading-relaxed text-ink-soft [animation-delay:160ms]">
            Conheça nossos sabores. Os preços abaixo são os praticados no balcão da loja; para pedir, fale com
            a gente pelo WhatsApp ou use os aplicativos de delivery.
          </p>
          <p className="mx-auto mt-6 inline-flex animate-fade-up flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-rose-200 bg-white/70 px-4 py-2 text-xs font-medium text-ink-soft [animation-delay:200ms]">
            <Store className="size-3.5 text-teal-deep" strokeWidth={1.75} aria-hidden="true" />
            <span className="font-semibold text-ink">Preços de balcão</span>
            <span aria-hidden="true">·</span>
            <span>Pedidos somente pelo WhatsApp, iFood ou 99Food</span>
          </p>
          <div className="mt-6 flex animate-fade-up justify-center [animation-delay:240ms]">
            <DeliveryLinks variant="pill" className="justify-center" />
          </div>
        </Container>
      </section>

      <MenuBrowser />
    </>
  );
}
