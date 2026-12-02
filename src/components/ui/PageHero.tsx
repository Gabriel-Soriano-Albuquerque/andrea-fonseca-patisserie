import Image from "next/image";
import { Container } from "@/components/ui/Container";
import floralLeft from "../../../public/brand/floral-esquerda-transparente.png";

/** Abertura padrão das páginas internas. */
export function PageHero({
  eyebrow,
  title,
  highlight,
  text,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden">
      <Image
        src={floralLeft}
        alt=""
        aria-hidden="true"
        sizes="200px"
        className="pointer-events-none absolute -left-12 top-2 hidden w-44 select-none xl:block"
      />
      <Container className="relative pb-14 pt-10 text-center md:pb-20 md:pt-16">
        <p className="eyebrow animate-fade-up">{eyebrow}</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-[3rem] leading-[0.98] [animation-delay:80ms] sm:text-7xl">
          {title}
          <span className="block italic text-rose-deep">{highlight}</span>
        </h1>
        {text && (
          <p className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-soft [animation-delay:160ms]">
            {text}
          </p>
        )}
        {children && <div className="mt-8 animate-fade-up [animation-delay:240ms]">{children}</div>}
      </Container>
    </section>
  );
}
