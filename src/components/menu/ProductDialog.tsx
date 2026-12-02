"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { IFoodIcon, NoventaENoveIcon, WhatsAppIcon } from "@/components/brand/SocialIcons";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { formatPrice, type Product } from "@/content/products";
import { links, site } from "@/content/site";

/** Detalhe do produto em <dialog> nativo (foco, Esc e acessibilidade nativos). */
export function ProductDialog({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (product && !d.open) {
      d.showModal();
      document.body.style.overflow = "hidden";
    }
    if (!product && d.open) d.close();
  }, [product]);

  const handleClose = () => {
    document.body.style.overflow = "";
    onClose();
  };

  return (
    <dialog
      ref={ref}
      onClose={handleClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-labelledby="produto-titulo"
      className="m-auto w-[min(56rem,calc(100%-1.5rem))] max-h-[calc(100dvh-1.5rem)] overflow-hidden rounded-[1.75rem] bg-cream p-0 text-ink shadow-[0_30px_80px_-20px_rgb(74_42_18/0.45)] backdrop:bg-ink/45 backdrop:backdrop-blur-[2px] open:animate-fade-up"
    >
      {product && (
        <div className="grid max-h-[calc(100dvh-1.5rem)] overflow-y-auto md:grid-cols-[1fr_1.1fr]">
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[32rem]">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.imageAlt ?? product.name}
                fill
                sizes="(min-width: 768px) 440px, 100vw"
                className="object-cover"
              />
            ) : (
              <PhotoPlaceholder className="h-full w-full" />
            )}
          </div>

          <div className="relative flex flex-col p-7 sm:p-10">
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Fechar"
              className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full bg-white text-brown shadow-soft transition-colors hover:bg-rose-50"
            >
              <X className="size-5" strokeWidth={1.5} />
            </button>

            <p className="eyebrow">{product.group}</p>
            <h2 id="produto-titulo" className="mt-3 pr-10 text-[2.1rem] leading-[1.05] sm:text-[2.6rem]">
              {product.name}
            </h2>
            <div className="mt-4">
              <p className="font-serif text-[1.9rem] leading-none text-rose-deep">{formatPrice(product.price)}</p>
              {product.price !== null && (
                <p className="mt-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                  Preço de balcão
                </p>
              )}
            </div>
            {product.description && (
              <p className="mt-5 leading-relaxed text-ink-soft">{product.description}</p>
            )}

            <div className="mt-8 grid gap-3 border-t border-rose-100 pt-6">
              <p className="text-sm font-semibold text-ink">Peça pelo WhatsApp ou pelo delivery</p>
              <a
                href={links.whatsapp(`Olá! Vim pelo site e gostaria de pedir: ${product.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-teal-deep px-6 font-semibold text-white transition-colors hover:bg-teal-deeper"
              >
                <WhatsAppIcon className="size-[1.1rem]" />
                Pedir pelo WhatsApp
              </a>
              <div className="grid grid-cols-2 gap-3">
                {site.delivery.ifood && (
                  <a
                    href={site.delivery.ifood}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-rose-200 bg-white text-sm font-semibold transition-colors hover:border-rose-deep hover:text-rose-deep"
                  >
                    <IFoodIcon className="size-5" />
                    iFood
                  </a>
                )}
                {site.delivery.noventaENove && (
                  <a
                    href={site.delivery.noventaENove}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-rose-200 bg-white text-sm font-semibold transition-colors hover:border-rose-deep hover:text-rose-deep"
                  >
                    <NoventaENoveIcon className="size-5" />
                    99Food
                  </a>
                )}
              </div>
              <p className="text-center text-xs leading-relaxed text-ink-soft">
                No iFood e na 99Food, procure por “{product.name}” na nossa loja. Nos aplicativos, os valores
                podem ser diferentes do preço de balcão.
              </p>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
