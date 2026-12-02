import Link from "next/link";
import { Cake, ShoppingBag } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/SocialIcons";
import { links } from "@/content/site";

/** Barra fixa de pedido — apenas no celular, sempre a um toque. */
export function MobileOrderBar() {
  const item =
    "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[0.72rem] font-semibold tracking-wide transition-colors active:bg-rose-50";

  return (
    <nav
      aria-label="Pedidos rápidos"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-rose-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <div className="flex">
        <Link href="/delivery" className={`${item} text-ink`}>
          <ShoppingBag className="size-[1.35rem]" strokeWidth={1.6} aria-hidden="true" />
          Pedir
        </Link>
        <Link href="/bolos-personalizados" className={`${item} text-rose-deep`}>
          <Cake className="size-[1.35rem]" strokeWidth={1.6} aria-hidden="true" />
          Meu bolo
        </Link>
        <a
          href={links.whatsapp("Olá! Vim pelo site e gostaria de atendimento.")}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} text-teal-deep`}
        >
          <WhatsAppIcon className="size-[1.3rem]" />
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
