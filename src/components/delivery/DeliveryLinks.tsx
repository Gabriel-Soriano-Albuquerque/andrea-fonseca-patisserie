import { IFoodIcon, NoventaENoveIcon, WhatsAppIcon } from "@/components/brand/SocialIcons";
import { links, showPending, site } from "@/content/site";
import { cn } from "@/lib/cn";

type Channel = {
  key: "ifood" | "99" | "whatsapp";
  label: string;
  short: string;
  href: string | null;
  icon: React.ReactNode;
  tone: "rose" | "teal";
};

export function getDeliveryChannels(): Channel[] {
  return [
    {
      key: "ifood",
      label: "Pedir pelo iFood",
      short: "iFood",
      href: site.delivery.ifood,
      icon: <IFoodIcon className="size-[1.35em]" />,
      tone: "rose",
    },
    {
      key: "99",
      label: "Pedir pelo 99Food",
      short: "99Food",
      href: site.delivery.noventaENove,
      icon: <NoventaENoveIcon className="size-[1.35em]" />,
      tone: "rose",
    },
    {
      key: "whatsapp",
      label: "Pedir pelo WhatsApp",
      short: "WhatsApp",
      href: links.whatsapp("Olá! Gostaria de fazer um pedido."),
      icon: <WhatsAppIcon className="size-[1.05em]" />,
      tone: "teal",
    },
  ];
}

/**
 * Botões de delivery. Canais sem link oficial NÃO são exibidos
 * (exceto no modo de aprovação, como marcador "link pendente").
 */
export function DeliveryLinks({
  variant = "pill",
  className,
}: {
  variant?: "pill" | "compact" | "large";
  className?: string;
}) {
  const channels = getDeliveryChannels().filter((c) => c.href || showPending);

  return (
    <ul className={cn("flex items-center", variant === "compact" ? "flex-nowrap gap-0.5" : "flex-wrap gap-3", className)}>
      {channels.map((c) => {
        const base = cn(
          "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300",
          variant === "compact" && "h-9 whitespace-nowrap px-3 text-[0.82rem]",
          variant === "pill" && "h-11 px-5 text-sm",
          variant === "large" && "h-14 w-full px-6 text-base sm:w-auto",
        );

        if (!c.href) {
          return (
            <li key={c.key} className={variant === "large" ? "w-full sm:w-auto" : undefined}>
              <span
                className={cn(base, "cursor-not-allowed border border-dashed border-ink-soft/40 text-ink-soft/70")}
                title="Link oficial ainda não informado"
              >
                {c.icon}
                {variant === "compact" ? c.short : c.label}
                {variant !== "compact" && (
                  <span className="rounded-full bg-cream-200 px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-wider">
                    link pendente
                  </span>
                )}
              </span>
            </li>
          );
        }

        const tone =
          c.tone === "teal"
            ? variant === "compact"
              ? "text-teal-deep hover:bg-teal-50"
              : "bg-teal-deep text-white hover:bg-teal-deeper"
            : variant === "compact"
              ? "text-ink hover:bg-rose-50 hover:text-rose-deep"
              : "border border-rose-200 bg-white text-ink hover:border-rose-deep hover:text-rose-deep";

        return (
          <li key={c.key} className={variant === "large" ? "w-full sm:w-auto" : undefined}>
            <a href={c.href} target="_blank" rel="noopener noreferrer" className={cn(base, tone)}>
              {c.icon}
              {variant === "compact" ? c.short : c.label}
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
