"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-cream/70 transition-colors hover:text-rose"
    >
      Voltar ao topo
      <span className="flex size-8 items-center justify-center rounded-full border border-cream/25 transition-all group-hover:-translate-y-0.5 group-hover:border-rose">
        <ArrowUp className="size-4" aria-hidden="true" />
      </span>
    </button>
  );
}
