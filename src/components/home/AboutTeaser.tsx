import Image from "next/image";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { about } from "@/content/about";

export function AboutTeaser() {
  return (
    <section className="pb-14 pt-20 md:pb-16 md:pt-28" aria-labelledby="sobre-titulo">
      <Container className="grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
        <Reveal>
          <div className="relative mx-auto max-w-sm">
            <div className="rounded-arch overflow-hidden border-[6px] border-white shadow-soft">
              {about.image ? (
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={about.image}
                    alt="Andréa Fonseca, de dólmã branco, segurando um batedor e uma espátula"
                    fill
                    sizes="(min-width: 768px) 384px, 90vw"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <PhotoPlaceholder label="Foto da Andréa / do ateliê em breve" className="aspect-[4/5] w-full" />
              )}
            </div>
            <div className="absolute -bottom-5 -right-5 -z-10 size-40 rounded-full bg-rose-100" aria-hidden="true" />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="eyebrow">{about.teaser.eyebrow}</p>
          <h2 id="sobre-titulo" className="mt-3 text-[2.2rem] leading-[1.06] sm:text-5xl">
            {about.teaser.title}
          </h2>
          <p className="mt-5 max-w-lg leading-relaxed text-ink-soft">{about.teaser.text}</p>
          {about.isProvisional && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-cream-200 px-3 py-1.5 text-xs text-ink-soft">
              <Info className="size-3.5" aria-hidden="true" />
              Texto provisório — aguardando a história real
            </p>
          )}
          <div className="mt-8">
            <Button href="/sobre" variant="outline">
              Conheça nossa história
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
