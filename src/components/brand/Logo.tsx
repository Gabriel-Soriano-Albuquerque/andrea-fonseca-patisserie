import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import logo from "../../../public/brand/logo-andrea-fonseca-transparente.png";

/**
 * Logo ORIGINAL da marca (recorte do arquivo enviado, sem alterações).
 * Versão provisória com fundo creme — substituir pelo PNG transparente
 * exportado do arquivo-fonte quando disponível.
 */
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name} — página inicial`} className={cn("block shrink-0", className)}>
      <Image
        src={logo}
        alt={site.name}
        priority={priority}
        sizes="(min-width: 768px) 200px, 140px"
        className="h-full w-auto rounded-2xl"
      />
    </Link>
  );
}
