import { cn } from "@/lib/cn";

/**
 * Borda em festonê (babado de bolo) entre seções.
 * Use `colorClass` com a cor da seção vizinha (ex.: "text-rose-100").
 * `flip` vira a borda para baixo (usar no fim de uma seção colorida).
 */
export function Scallop({
  className,
  flip,
  colorClass = "text-rose-100",
}: {
  className?: string;
  flip?: boolean;
  colorClass?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none h-[10px] w-full", colorClass, flip && "rotate-180", className)}
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 100%, currentColor 9.5px, transparent 10px)",
        backgroundSize: "20px 10px",
        backgroundRepeat: "repeat-x",
        backgroundPosition: "center bottom",
      }}
    />
  );
}
