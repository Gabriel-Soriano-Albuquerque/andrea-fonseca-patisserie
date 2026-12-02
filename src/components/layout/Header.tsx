"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { InstagramIcon } from "@/components/brand/SocialIcons";
import { Container } from "@/components/ui/Container";
import { DeliveryLinks } from "@/components/delivery/DeliveryLinks";
import { mainNav } from "@/content/navigation";
import { links, site } from "@/content/site";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  // Cabeçalho inteligente: compacta ao rolar, some ao descer, volta ao subir.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const isScrolled = y > 24;
      setScrolled(isScrolled);
      setHidden((prev) => {
        let next = prev;
        if (y > 320 && y > lastY + 4) next = true;
        if (y < lastY - 4 || y <= 320) next = false;
        // Expõe o estado do cabeçalho para elementos fixos (ex.: filtros do cardápio).
        document.documentElement.dataset.header = next ? "hidden" : isScrolled ? "compact" : "full";
        return next;
      });
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o menu ao trocar de página e trava a rolagem enquanto aberto.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Pular para o conteúdo
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "bg-cream/95 shadow-[0_1px_0_rgb(246_138_144/0.25)] backdrop-blur" : "bg-cream",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <Container className="flex max-w-7xl items-center justify-between gap-4 xl:gap-6">
          <Logo
            priority
            className={cn("transition-all duration-500", scrolled ? "h-16 py-1" : "h-20 py-1 md:h-28 md:py-1.5")}
          />

          <nav aria-label="Principal" className="hidden xl:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative whitespace-nowrap rounded-full px-2.5 py-2 text-[0.88rem] font-medium transition-colors hover:text-rose-deep",
                      "after:absolute after:inset-x-2.5 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-rose after:transition-transform after:duration-300 hover:after:scale-x-100",
                      isActive(item.href) && "text-rose-deep after:scale-x-100",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <DeliveryLinks variant="compact" className="hidden xl:flex" />
            <Link
              href="/delivery"
              className="hidden h-10 items-center gap-2 rounded-full bg-rose-deep px-4 text-sm font-semibold text-white transition-colors hover:bg-rose-deeper md:inline-flex xl:hidden"
            >
              <ShoppingBag className="size-4" strokeWidth={1.75} aria-hidden="true" />
              Pedir agora
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="inline-flex size-11 items-center justify-center rounded-full text-brown transition-colors hover:bg-rose-50 xl:hidden"
            >
              {open ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
            </button>
          </div>
        </Container>

        {/* Menu mobile */}
        <div
          id="menu-mobile"
          hidden={!open}
          className="h-[calc(100dvh-5rem)] overflow-y-auto border-t border-rose-100 bg-cream xl:hidden"
        >
          <Container className="flex flex-col gap-8 py-8">
            <nav aria-label="Menu">
              <ul className="flex flex-col">
                {mainNav.map((item) => (
                  <li key={item.href} className="border-b border-rose-100/80">
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "block py-4 font-serif text-[1.7rem] text-brown transition-colors",
                        isActive(item.href) && "text-rose-deep",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="eyebrow mb-4">Peça agora</p>
              <DeliveryLinks variant="large" />
            </div>
            <a
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-rose-deep"
            >
              <InstagramIcon className="size-4" />@{site.contact.instagramHandle}
            </a>
          </Container>
        </div>
      </header>
    </>
  );
}
