import { Camera } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Espaço reservado para fotografia REAL ainda não enviada.
 * Identificado visualmente — nunca simula um produto.
 */
export function PhotoPlaceholder({
  label = "Foto em breve",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${label} — espaço reservado para fotografia real`}
      className={cn(
        "flex flex-col items-center justify-center gap-2 bg-rose-100 text-center text-rose-deep",
        "bg-[radial-gradient(circle_at_1px_1px,rgb(184_71_85/0.12)_1px,transparent_0)] bg-[length:14px_14px]",
        className,
      )}
    >
      <Camera className="size-6 opacity-70" strokeWidth={1.5} aria-hidden="true" />
      <span className="text-xs font-semibold tracking-wide">{label}</span>
    </div>
  );
}
