import Image from "next/image";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { formatPrice, type Product } from "@/content/products";

/**
 * Card de produto do cardápio. O site NÃO recebe pedidos: o card abre o detalhe,
 * que direciona para WhatsApp ou delivery. Preços exibidos são de balcão.
 */
export function ProductCard({ product, onOpen }: { product: Product; onOpen: (p: Product) => void }) {
  return (
    <article className="group h-full">
      <button
        type="button"
        onClick={() => onOpen(product)}
        aria-haspopup="dialog"
        className="flex h-full w-full gap-4 rounded-[1.5rem] bg-white p-3 text-left shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_2px_4px_rgb(120_66_18/0.05),0_20px_40px_-18px_rgb(120_66_18/0.3)] sm:flex-col sm:gap-0"
      >
        <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-2xl sm:aspect-[4/5] sm:w-full sm:rounded-t-[1.1rem] sm:rounded-b-xl">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.imageAlt ?? product.name}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 112px"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          ) : (
            <PhotoPlaceholder className="h-full w-full" />
          )}
          {product.featured && (
            <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-rose-deep backdrop-blur sm:left-3 sm:top-3">
              Favorito
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col py-1 sm:px-2 sm:pb-2 sm:pt-5">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-teal-deep">{product.group}</p>
          <div className="mt-1.5 flex items-end gap-2">
            <h3 className="font-serif text-[1.3rem] leading-[1.1] text-brown sm:text-[1.5rem]">{product.name}</h3>
            <span aria-hidden="true" className="leader hidden sm:block" />
            <span className="hidden shrink-0 font-serif text-[1.3rem] text-rose-deep sm:block">
              {formatPrice(product.price)}
            </span>
          </div>
          {product.price !== null && (
            <p className="mt-0.5 hidden text-right text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink-soft sm:block">
              preço de balcão
            </p>
          )}
          {product.description && (
            <p className="mt-2 line-clamp-2 text-[0.88rem] leading-relaxed text-ink-soft sm:line-clamp-3">
              {product.description}
            </p>
          )}
          <div className="mt-auto flex items-center justify-between pt-3">
            <span className="flex flex-col leading-none sm:hidden">
              <span className="font-serif text-[1.25rem] text-rose-deep">{formatPrice(product.price)}</span>
              {product.price !== null && (
                <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                  preço de balcão
                </span>
              )}
            </span>
            <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-rose-deep">
              Ver detalhes
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
