import Image from "next/image";
import { CalendarHeart, Palette, PartyPopper } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/SocialIcons";
import { Scallop } from "@/components/brand/Scallop";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";

const steps = [
  { icon: PartyPopper, title: "Conte a ocasião", text: "Aniversário, casamento, chá revelação e mais." },
  { icon: Palette, title: "Escolha sabores e decoração", text: "Massa, recheio, cobertura, tema e cores." },
  { icon: CalendarHeart, title: "Receba o orçamento", text: "Pelo WhatsApp, direto com a nossa equipe." },
];

export function CustomCakeCta() {
  return (
    <section aria-labelledby="bolo-titulo">
      <Scallop colorClass="text-teal-100" />
      <div className="bg-teal-100">
        <Container className="grid items-center gap-12 py-20 md:grid-cols-2 md:gap-16 md:py-24">
          <Reveal className="order-2 md:order-1">
            <div className="relative mx-auto max-w-sm">
              <div className="rounded-arch absolute -inset-3 border border-teal/40" aria-hidden="true" />
              <div className="rounded-arch overflow-hidden border-[6px] border-white">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src="/images/bolo-aniversario-personalizado.jpg"
                    alt="Bolo personalizado de aniversário de 67 anos, com nome em topo espelhado, macarons e folhagens"
                    fill
                    sizes="(min-width: 768px) 384px, 90vw"
                    className="object-cover"
                  />
                </div>
              </div>
              {/* Segunda foto: mostra a variedade de temas */}
              <figure className="absolute -bottom-6 -right-4 w-[42%] rotate-3 rounded-2xl bg-white p-1.5 shadow-soft sm:-right-10">
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <Image
                    src="/images/bolo-festa-infantil-fundo-do-mar.jpg"
                    alt="Bolo azul com tema fundo do mar, com caranguejo, corais e conchas"
                    fill
                    sizes="(min-width: 768px) 170px, 40vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-1 pb-0.5 pt-1.5 text-center text-[0.7rem] font-semibold text-teal-deep">
                  Festa infantil
                </figcaption>
              </figure>
            </div>
          </Reveal>

          <Reveal className="order-1 md:order-2" delay={100}>
            <p className="eyebrow">Bolos personalizados</p>
            <h2 id="bolo-titulo" className="mt-3 text-[2.6rem] leading-[1.02] sm:text-6xl">
              Seu bolo,
              <span className="block italic text-teal-deep">do seu jeito!</span>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-ink-soft">
              Cada bolo é pensado para a sua celebração. Monte o seu em poucos passos e envie para a nossa
              equipe — o orçamento é feito com você, pelo WhatsApp.
            </p>

            <ol className="mt-8 grid gap-4">
              {steps.map((s, i) => (
                <li key={s.title} className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-teal-deep">
                    <s.icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">
                      <span className="sr-only">Passo {i + 1}: </span>
                      {s.title}
                    </span>
                    <span className="text-sm text-ink-soft">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/bolos-personalizados" variant="teal" size="lg">
                Montar meu bolo
              </Button>
              <Button
                href={links.whatsapp("Olá! Gostaria de um orçamento de bolo personalizado.")}
                external
                size="lg"
                variant="ghost"
                className="text-teal-deep hover:text-teal-deeper"
              >
                <WhatsAppIcon className="size-4" />
                Prefiro conversar
              </Button>
            </div>
          </Reveal>
        </Container>
      </div>
      <Scallop colorClass="text-teal-100" flip />
    </section>
  );
}
