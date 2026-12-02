import Image from "next/image";
import Link from "next/link";
import { Clock, Heart, MapPin, Phone } from "lucide-react";
import {
  IFoodIcon,
  InstagramIcon,
  NoventaENoveIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/brand/SocialIcons";
import { Scallop } from "@/components/brand/Scallop";
import { Container } from "@/components/ui/Container";
import { footerNav } from "@/content/navigation";
import { fullAddress, links, site } from "@/content/site";
import { BackToTop } from "./BackToTop";
import logo from "../../../public/brand/logo-andrea-fonseca-transparente.png";
import floralRight from "../../../public/brand/floral-direita-transparente.png";

const linkUnderline =
  "relative transition-colors hover:text-rose after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-rose after:transition-transform after:duration-300 hover:after:scale-x-100";

export function Footer() {
  const year = new Date().getFullYear();
  const orderChannels = [
    { label: "iFood", href: site.delivery.ifood, icon: <IFoodIcon className="size-5" /> },
    { label: "99Food", href: site.delivery.noventaENove, icon: <NoventaENoveIcon className="size-5" /> },
    {
      label: "WhatsApp",
      href: links.whatsapp("Olá! Vim pelo site e gostaria de fazer um pedido."),
      icon: <WhatsAppIcon className="size-5 text-[#25D366]" />,
    },
  ].filter((c) => c.href) as { label: string; href: string; icon: React.ReactNode }[];

  return (
    <footer className="mt-auto">
      {/* ——— Chamada final ——— */}
      <Scallop colorClass="text-rose-100" />
      <section className="relative overflow-hidden bg-rose-100" aria-labelledby="rodape-cta">
        <Image
          src={floralRight}
          alt=""
          aria-hidden="true"
          sizes="220px"
          className="pointer-events-none absolute -right-10 -top-4 hidden w-52 select-none opacity-90 md:block"
        />
        <Container className="relative flex flex-col items-center gap-8 py-16 text-center md:py-20 lg:flex-row lg:justify-between lg:text-left">
          <div>
            <p className="eyebrow">Encomendas e pedidos</p>
            <h2 id="rodape-cta" className="mt-3 text-[2.4rem] leading-[1.02] sm:text-6xl">
              Vamos adoçar
              <span className="block italic text-rose-deep">o seu dia?</span>
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:mr-24">
            <Link
              href="/bolos-personalizados"
              className="inline-flex h-14 items-center justify-center rounded-full bg-rose-deep px-8 font-semibold text-white shadow-[0_8px_22px_-10px_rgb(184_71_85/0.7)] transition-colors hover:bg-rose-deeper"
            >
              Encomendar meu bolo
            </Link>
            <Link
              href="/cardapio"
              className="inline-flex h-14 items-center justify-center rounded-full border border-rose-deep/60 bg-white/60 px-8 font-semibold text-rose-deep transition-colors hover:bg-white"
            >
              Ver o cardápio
            </Link>
          </div>
        </Container>
      </section>

      {/* ——— Rodapé chocolate ——— */}
      <Scallop colorClass="text-ink" className="bg-rose-100" />
      <div className="relative overflow-hidden bg-ink text-cream">
        {/* Marca d'água */}
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-10 select-none text-center font-serif text-[22vw] italic leading-none text-cream/[0.04] md:bottom-4 md:text-[15vw]"
        >
          Pâtisserie
        </p>

        <Container className="relative grid gap-12 pb-10 pt-16 md:grid-cols-2 md:pt-20 lg:grid-cols-12 lg:gap-8">
          {/* Marca */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${site.name} — página inicial`} className="inline-block">
              <span className="rounded-arch block w-44 overflow-hidden border-[5px] border-cream/15 bg-cream px-3 pb-4 pt-6">
                <Image src={logo} alt={site.name} sizes="176px" className="h-auto w-full" />
              </span>
            </Link>
            <p className="mt-6 max-w-xs font-serif text-2xl italic leading-snug text-cream/90">
              “A delicadeza que se prova.”
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-cream/60">
              Doceria e confeitaria no coração do Espinheiro, em Recife.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { href: links.instagram, label: "Instagram", icon: <InstagramIcon className="size-5" /> },
                { href: links.whatsapp(), label: "WhatsApp", icon: <WhatsAppIcon className="size-5" /> },
                { href: links.tiktok, label: "TikTok", icon: <TikTokIcon className="size-[1.15rem]" /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (abre em nova aba)`}
                  className="flex size-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-all hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ink"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navegação */}
          <nav aria-label="Rodapé" className="lg:col-span-2">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-rose">Navegue</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-[0.95rem] text-cream/80 md:grid-cols-1">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkUnderline}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visite */}
          <address className="not-italic lg:col-span-3">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-rose">Visite a loja</p>
            <ul className="grid gap-5 text-[0.95rem] text-cream/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-teal" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  {fullAddress}
                  <a
                    href={links.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex w-fit items-center gap-1 text-sm font-semibold text-rose hover:underline"
                  >
                    Como chegar →
                  </a>
                </span>
              </li>
              {site.openingHours && (
                <li className="flex gap-3">
                  <Clock className="mt-0.5 size-5 shrink-0 text-teal" strokeWidth={1.5} aria-hidden="true" />
                  <dl className="grid gap-2">
                    {site.openingHours.map((h) => (
                      <div key={h.days}>
                        <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-cream/55">{h.days}</dt>
                        <dd className="mt-1 font-sans text-xl font-semibold tracking-tight text-cream [font-variant-numeric:lining-nums_tabular-nums]">
                          {h.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </li>
              )}
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-teal" strokeWidth={1.5} aria-hidden="true" />
                <a href={`tel:+${site.contact.whatsapp}`} className={linkUnderline}>
                  {site.contact.whatsappDisplay}
                </a>
              </li>
            </ul>
          </address>

          {/* Peça agora */}
          <div className="md:col-span-2 lg:col-span-3">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-rose">Peça agora</p>
            <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {orderChannels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-14 items-center gap-3 rounded-2xl border border-cream/15 bg-cream/[0.04] px-4 transition-all hover:border-rose/60 hover:bg-cream/[0.08]"
                  >
                    <span className="flex size-9 items-center justify-center rounded-xl bg-cream">{c.icon}</span>
                    <span className="flex-1 text-sm font-semibold text-cream">Pedir pelo {c.label}</span>
                    <span aria-hidden="true" className="text-cream/40 transition-transform group-hover:translate-x-1 group-hover:text-rose">
                      →
                    </span>
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>

        {/* Base */}
        <div className="relative border-t border-cream/10">
          <Container className="flex flex-col items-center gap-4 pb-28 pt-6 text-xs text-cream/55 md:flex-row md:justify-between md:pb-6">
            <p>
              © {year} {site.name}. Todos os direitos reservados.
            </p>
            <p className="flex items-center gap-1.5">
              Feito com
              <Heart className="size-3.5 fill-rose text-rose" aria-label="carinho" />
              no Espinheiro · Recife
            </p>
            <BackToTop />
          </Container>
        </div>
      </div>
    </footer>
  );
}
