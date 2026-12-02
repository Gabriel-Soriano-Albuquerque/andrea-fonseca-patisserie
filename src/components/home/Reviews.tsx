import { ExternalLink, Quote, Star } from "lucide-react";
import { GoogleIcon } from "@/components/brand/SocialIcons";
import { Scallop } from "@/components/brand/Scallop";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { reviews } from "@/content/reviews";
import { links } from "@/content/site";
import { getGoogleRating } from "@/lib/google-rating";

/**
 * Avaliações — nota e total do perfil do Google (site.google.rating)
 * e, quando houver, depoimentos REAIS (content/reviews.ts).
 * Sem nota e sem depoimentos, a seção não aparece.
 */
export async function Reviews() {
  const rating = await getGoogleRating();
  const hasReviews = reviews.length > 0;
  if (!rating && !hasReviews) return null;

  const ratingText = rating?.value.toLocaleString("pt-BR", { minimumFractionDigits: 1 });

  return (
    <section aria-labelledby="avaliacoes-titulo">
      <Scallop colorClass="text-teal-50" />
      <div className="relative overflow-hidden bg-teal-50">
        {/* Aspas decorativas */}
        <Quote
          aria-hidden="true"
          strokeWidth={1}
          className="pointer-events-none absolute -bottom-10 -right-8 hidden size-64 text-teal/[0.07] lg:block"
        />

        <Container className="relative py-16 md:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_auto_1fr] lg:gap-14">
            {/* Texto */}
            <Reveal className="text-center lg:text-left">
              <p className="eyebrow">Avaliações</p>
              <h2 id="avaliacoes-titulo" className="mt-3 text-[2.4rem] leading-[1.05] sm:text-5xl">
                Quem prova,
                <span className="block italic text-teal-deep">conta.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-sm leading-relaxed text-ink-soft lg:mx-0">
                A opinião de quem já provou é o nosso maior orgulho. Veja o que os clientes dizem sobre nós no
                Google.
              </p>
            </Reveal>

            {/* Nota */}
            {rating && (
              <Reveal delay={100} className="mx-auto">
                <div className="relative flex size-64 flex-col items-center justify-center rounded-full bg-white text-center shadow-soft sm:size-72">
                  <span className="absolute inset-3 rounded-full border border-dashed border-teal/30" aria-hidden="true" />
                  <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">
                    <GoogleIcon className="size-4" />
                    Nota no Google
                  </span>
                  <span className="mt-2 font-sans text-7xl font-bold tracking-tight text-brown [font-variant-numeric:lining-nums]">
                    {ratingText}
                  </span>
                  <span className="mt-2 flex gap-1 text-[#F4B400]" role="img" aria-label={`Nota ${ratingText} de 5`}>
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="size-5 fill-current" strokeWidth={0} aria-hidden="true" />
                    ))}
                  </span>
                  <span className="mt-2 text-sm text-ink-soft">
                    <strong className="font-semibold text-ink">{rating.count}</strong> avaliações
                  </span>
                </div>
              </Reveal>
            )}

            {/* Ações */}
            <Reveal delay={200} className="flex flex-col items-center gap-3 lg:items-start">
              <a
                href={links.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 w-full max-w-xs items-center justify-center gap-2 rounded-full bg-teal-deep px-6 font-semibold text-white transition-colors hover:bg-teal-deeper"
              >
                Ler as avaliações
                <ExternalLink className="size-4" aria-hidden="true" />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
              <a
                href={links.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 w-full max-w-xs items-center justify-center gap-2 rounded-full border border-teal-deep/40 bg-white/60 px-6 font-semibold text-teal-deep transition-colors hover:bg-white"
              >
                <GoogleIcon className="size-5" />
                Avalie a gente no Google
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
              <p className="max-w-xs text-center text-xs leading-relaxed text-ink-soft lg:text-left">
                Já provou? Sua avaliação ajuda outras pessoas a nos conhecer.
              </p>
            </Reveal>
          </div>

          {/* Depoimentos reais, quando cadastrados */}
          {hasReviews && (
            <ul className="mt-14 grid gap-5 md:grid-cols-3">
              {reviews.slice(0, 3).map((r, i) => (
                <li key={`${r.author}-${i}`}>
                  <Reveal delay={i * 90} className="h-full">
                    <figure className="flex h-full flex-col rounded-[1.5rem] bg-white p-7 shadow-soft">
                      {r.rating && (
                        <div className="flex gap-0.5 text-[#F4B400]" role="img" aria-label={`Nota ${r.rating} de 5`}>
                          {Array.from({ length: r.rating }).map((_, j) => (
                            <Star key={j} className="size-4 fill-current" strokeWidth={0} aria-hidden="true" />
                          ))}
                        </div>
                      )}
                      <blockquote className="mt-3 flex-1 leading-relaxed">“{r.text}”</blockquote>
                      <figcaption className="mt-5 text-sm">
                        <span className="font-semibold">{r.author}</span>
                        <span className="text-ink-soft"> · via {r.source}</span>
                      </figcaption>
                    </figure>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </div>
      <Scallop colorClass="text-teal-50" flip />
    </section>
  );
}
