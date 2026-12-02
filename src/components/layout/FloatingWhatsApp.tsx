import { WhatsAppIcon } from "@/components/brand/SocialIcons";
import { links } from "@/content/site";

/** Botão flutuante de WhatsApp — tablet e desktop (no celular, a barra inferior cumpre esse papel). */
export function FloatingWhatsApp() {
  return (
    <a
      href={links.whatsapp("Olá! Vim pelo site e gostaria de atendimento.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp (abre em nova aba)"
      className="group fixed bottom-6 right-6 z-40 hidden items-center gap-0 overflow-hidden rounded-full bg-teal-deep p-4 text-white shadow-[0_10px_30px_-10px_rgb(11_111_103/0.7)] transition-all duration-500 hover:gap-2 hover:bg-teal-deeper hover:pr-5 md:inline-flex"
    >
      <WhatsAppIcon className="size-6" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-500 group-hover:max-w-40">
        Fale conosco
      </span>
    </a>
  );
}
