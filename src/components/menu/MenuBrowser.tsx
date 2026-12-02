"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { WhatsAppIcon } from "@/components/brand/SocialIcons";
import { Container } from "@/components/ui/Container";
import { categories, type CategorySlug } from "@/content/categories";
import { products, type Product } from "@/content/products";
import { links } from "@/content/site";
import { cn } from "@/lib/cn";
import { ProductCard } from "./ProductCard";
import { ProductDialog } from "./ProductDialog";

type Filter = "todos" | CategorySlug;
const isCategory = (v: string | null): v is CategorySlug => categories.some((c) => c.slug === v);

export function MenuBrowser() {
  const [filter, setFilter] = useState<Filter>("todos");
  const [selected, setSelected] = useState<Product | null>(null);

  // Lê ?categoria= da URL (links da Home) sem exigir renderização dinâmica.
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("categoria");
    if (isCategory(param)) setFilter(param);
  }, []);

  const choose = useCallback((f: Filter) => {
    setFilter(f);
    const url = new URL(window.location.href);
    if (f === "todos") url.searchParams.delete("categoria");
    else url.searchParams.set("categoria", f);
    window.history.replaceState(null, "", url);
    document.getElementById("cardapio-lista")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const counts = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.slug, products.filter((p) => p.category === c.slug).length])),
    [],
  );
  const visible = filter === "todos" ? categories : categories.filter((c) => c.slug === filter);

  const tabs: { key: Filter; label: string; count: number }[] = [
    { key: "todos", label: "Todos", count: products.length },
    ...categories.map((c) => ({ key: c.slug as Filter, label: c.name, count: counts[c.slug] })),
  ];

  return (
    <>
      {/* Filtros fixos logo abaixo do cabeçalho */}
      <div className="sticky top-[var(--header-offset)] z-30 border-y border-rose-100 bg-cream/90 backdrop-blur transition-[top] duration-500">
        <Container className="px-0 sm:px-8">
          <nav aria-label="Categorias do cardápio">
            <ul className="flex gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] sm:justify-center sm:px-0">
              {tabs.map((t) => {
                const active = filter === t.key;
                return (
                  <li key={t.key} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => choose(t.key)}
                      aria-pressed={active}
                      className={cn(
                        "inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-all duration-300",
                        active
                          ? "bg-brown text-cream shadow-[0_6px_16px_-8px_rgb(120_66_18/0.7)]"
                          : "bg-white text-ink hover:bg-rose-50 hover:text-rose-deep",
                      )}
                    >
                      {t.label}
                      <span
                        className={cn(
                          "rounded-full px-1.5 text-[0.7rem] font-semibold",
                          active ? "bg-cream/20 text-cream" : "bg-rose-100 text-rose-deeper",
                        )}
                      >
                        {t.count}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </Container>
      </div>

      <div id="cardapio-lista" className="scroll-mt-[calc(var(--header-offset)+5rem)]">
        <Container className="py-14 md:py-20">
          <div className="grid gap-20 md:gap-24">
            {visible.map((cat) => {
              const items = products.filter((p) => p.category === cat.slug);
              const groups = [...new Set(items.map((p) => p.group))];
              return (
                <section key={cat.slug} aria-labelledby={`cat-${cat.slug}`} className="animate-fade-up">
                  <header className="mb-10 text-center md:mb-14">
                    <div className="mx-auto mb-4 flex items-center justify-center gap-4" aria-hidden="true">
                      <span className="h-px w-12 bg-rose/60" />
                      <span className="size-1.5 rotate-45 bg-rose" />
                      <span className="h-px w-12 bg-rose/60" />
                    </div>
                    <h2 id={`cat-${cat.slug}`} className="text-[2.6rem] leading-none sm:text-6xl">
                      {cat.name}
                    </h2>
                    {cat.items.length > 0 && <p className="mt-3 text-sm text-ink-soft">{cat.items.join(" · ")}</p>}
                  </header>

                  {items.length > 0 ? (
                    <div className="grid gap-12">
                      {groups.map((g) => (
                        <div key={g}>
                          {groups.length > 1 || g !== cat.name ? (
                            <h3 className="mb-6 flex items-center gap-4 font-serif text-2xl italic text-teal-deep">
                              {g}
                              <span className="h-px flex-1 bg-teal/25" aria-hidden="true" />
                            </h3>
                          ) : null}
                          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                            {items
                              .filter((p) => p.group === g)
                              .map((p) => (
                                <li key={p.id}>
                                  <ProductCard product={p} onOpen={setSelected} />
                                </li>
                              ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : cat.slug === "bolos" ? (
                    <div className="mx-auto max-w-lg rounded-[1.75rem] border border-dashed border-teal/40 bg-white/60 px-8 py-10 text-center">
                      <p className="font-serif text-2xl text-brown">Em breve por aqui</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        Estamos preparando as fotos e os detalhes dos nossos bolos. Quer um bolo para uma ocasião
                        especial? Monte o seu e peça um orçamento.
                      </p>
                      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                        <Link
                          href="/bolos-personalizados"
                          className="inline-flex h-11 items-center justify-center rounded-full bg-teal-deep px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-deeper"
                        >
                          Bolos personalizados
                        </Link>
                        <a
                          href={links.whatsapp("Olá! Quais bolos vocês têm disponíveis?")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-teal-deep/40 px-5 text-sm font-semibold text-teal-deep transition-colors hover:bg-teal-50"
                        >
                          <WhatsAppIcon className="size-4" />
                          Consultar bolos
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="mx-auto max-w-lg rounded-[1.75rem] border border-dashed border-rose-200 bg-white/60 px-8 py-10 text-center">
                      <p className="font-serif text-2xl text-brown">Em breve por aqui</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        Estamos preparando as fotos e os detalhes desta categoria. Enquanto isso, consulte as
                        opções do dia pelo WhatsApp.
                      </p>
                      <a
                        href={links.whatsapp(`Olá! Quais as opções de ${cat.name.toLowerCase()} de hoje?`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-teal-deep px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-deeper"
                      >
                        <WhatsAppIcon className="size-4" />
                        Consultar opções de {cat.name.toLowerCase()}
                      </a>
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          <p className="mx-auto mt-20 max-w-xl text-center text-xs leading-relaxed text-ink-soft">
            Os valores informados são preços de balcão, praticados na loja, e podem mudar sem aviso. Os
            pedidos são feitos somente pelo WhatsApp ou pelos aplicativos de delivery, onde os preços podem
            ser diferentes. Itens com “Consulte” têm o valor informado no atendimento.
          </p>
        </Container>
      </div>

      <ProductDialog product={selected} onClose={() => setSelected(null)} />
    </>
  );
}
