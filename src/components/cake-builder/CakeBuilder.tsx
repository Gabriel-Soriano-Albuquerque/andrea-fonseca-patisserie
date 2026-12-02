"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, MapPin, Pencil, Sparkles } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/brand/SocialIcons";
import { builderSteps, periodOptions } from "@/content/cake-builder";
import { fullAddress, links, site } from "@/content/site";
import { cn } from "@/lib/cn";

type Values = Record<string, string>;

const SUMMARY_INDEX = builderSteps.length;

/** Data mínima: hoje + antecedência mínima (a disponibilidade é confirmada pela equipe). */
function minDateISO() {
  const d = new Date();
  d.setDate(d.getDate() + site.customCakes.minLeadDays);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
const formatDate = (iso: string) => (iso ? iso.split("-").reverse().join("/") : "");

const summaryRows = (v: Values) =>
  [
    ["Ocasião", v.ocasiao],
    ["Tamanho", v.tamanho],
    ["Massa", v.massa],
    ["Recheio", v.recheio],
    ["Cobertura", v.cobertura],
    ["Tema", v.tema],
    ["Cores", v.cores],
    ["Decoração", v.estilo],
    ["Frase no bolo", v.frase],
    ["Referências", v.referencias],
    ["Data", formatDate(v.data)],
    ["Horário de retirada", v.periodo],
    ["Recebimento", v.data || v.periodo ? "Retirada na loja" : ""],
  ].filter(([, value]) => value && value.trim()) as [string, string][];

function buildMessage(v: Values) {
  const lines = [
    `Olá! Montei meu bolo pelo site e gostaria de um orçamento.${v.nome ? ` Meu nome é ${v.nome.trim()}.` : ""}`,
    "",
    ...summaryRows(v).map(([k, val]) => `• ${k}: ${val.trim()}`),
  ];
  if (v.fotos === "sim") lines.push("", "Vou enviar fotos de referência aqui em seguida.");
  return lines.join("\n");
}

export function CakeBuilder() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>({});
  const [error, setError] = useState("");
  const [minDate, setMinDate] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => setMinDate(minDateISO()), []);

  // Leva o foco ao painel ao trocar de etapa (acessibilidade + celular).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = panelRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 120;
    if (Math.abs(window.scrollY - top) > 80) window.scrollTo({ top, behavior: "smooth" });
    el.focus({ preventScroll: true });
  }, [step]);

  const set = (key: string, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setError("");
  };

  const current = builderSteps[step];
  const isSummary = step === SUMMARY_INDEX;
  const progress = Math.round((Math.min(step, SUMMARY_INDEX) / SUMMARY_INDEX) * 100);
  const rows = useMemo(() => summaryRows(values), [values]);
  const message = useMemo(() => buildMessage(values), [values]);

  const next = () => {
    if (step === 0 && !values.ocasiao?.trim()) {
      setError("Conte a ocasião para continuar.");
      return;
    }
    setStep((s) => Math.min(s + 1, SUMMARY_INDEX));
  };
  const back = () => {
    setError("");
    setStep((s) => Math.max(s - 1, 0));
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_20rem] lg:gap-10">
      {/* ——— Painel principal ——— */}
      <div>
        {/* Progresso */}
        <div className="mb-5">
          <div className="flex items-center justify-between text-xs font-semibold text-ink-soft">
            <span>{isSummary ? "Resumo do pedido" : `Etapa ${step + 1} de ${builderSteps.length} · ${current.title}`}</span>
            <span>{progress}%</span>
          </div>
          <div
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-rose-100"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progresso da montagem do bolo"
          >
            <div className="h-full rounded-full bg-rose-deep transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
          <ol className="mt-3 hidden gap-1 sm:flex" aria-label="Etapas">
            {builderSteps.map((s, i) => (
              <li key={s.id} className="flex-1">
                <button
                  type="button"
                  onClick={() => (i <= step || values.ocasiao ? setStep(i) : undefined)}
                  aria-current={i === step ? "step" : undefined}
                  className={cn(
                    "w-full truncate rounded-full px-2 py-1 text-[0.68rem] font-semibold transition-colors",
                    i === step
                      ? "bg-brown text-cream"
                      : i < step
                        ? "bg-rose-50 text-rose-deep hover:bg-rose-100"
                        : "text-ink-soft/60 hover:text-ink-soft",
                  )}
                >
                  {s.title}
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div
          ref={panelRef}
          tabIndex={-1}
          className="rounded-[1.75rem] bg-white p-6 shadow-soft outline-none sm:p-10"
          aria-live="polite"
        >
          {!isSummary ? (
            <div key={current.id} className="animate-fade-up">
              <p className="eyebrow">{current.title}</p>
              <h2 className="mt-2 text-[2rem] leading-tight sm:text-[2.6rem]">{current.question}</h2>
              {current.hint && <p className="mt-2 text-sm leading-relaxed text-ink-soft">{current.hint}</p>}

              <div className="mt-8 grid gap-7">
                {current.fields.map((f) => {
                  const id = `campo-${f.key}`;
                  const common =
                    "w-full rounded-2xl border border-rose-200 bg-cream/60 px-4 py-3.5 text-[1rem] text-ink outline-none transition-colors placeholder:text-ink-soft/50 focus:border-rose-deep focus:bg-white";
                  return (
                    <div key={f.key}>
                      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ink">
                        {f.label}
                      </label>
                      {f.multiline ? (
                        <textarea
                          id={id}
                          rows={3}
                          maxLength={600}
                          value={values[f.key] ?? ""}
                          onChange={(e) => set(f.key, e.target.value)}
                          placeholder={f.placeholder}
                          className={cn(common, "resize-none")}
                        />
                      ) : (
                        <input
                          id={id}
                          type="text"
                          maxLength={160}
                          value={values[f.key] ?? ""}
                          onChange={(e) => set(f.key, e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && next()}
                          placeholder={f.placeholder}
                          aria-invalid={step === 0 && !!error}
                          aria-describedby={step === 0 && error ? "erro-etapa" : undefined}
                          className={common}
                        />
                      )}
                      {f.suggestions && (
                        <div className="mt-3">
                          <p className="mb-2 text-xs text-ink-soft">Ideias para inspirar — toque para usar:</p>
                          <div className="flex flex-wrap gap-2">
                            {f.suggestions.map((s) => {
                              const active = values[f.key] === s;
                              return (
                                <button
                                  key={s}
                                  type="button"
                                  onClick={() => set(f.key, active ? "" : s)}
                                  aria-pressed={active}
                                  className={cn(
                                    "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                                    active
                                      ? "border-rose-deep bg-rose-deep text-white"
                                      : "border-rose-200 bg-white text-ink hover:border-rose-deep hover:text-rose-deep",
                                  )}
                                >
                                  {active && <Check className="-ml-1 mr-1 inline size-3.5" aria-hidden="true" />}
                                  {s}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {current.id === "referencias" && (
                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-teal-50 p-4">
                    <input
                      type="checkbox"
                      checked={values.fotos === "sim"}
                      onChange={(e) => set("fotos", e.target.checked ? "sim" : "")}
                      className="mt-0.5 size-5 accent-teal-deep"
                    />
                    <span className="text-sm leading-relaxed text-ink">
                      <span className="font-semibold">Vou enviar fotos de referência pelo WhatsApp.</span>
                      <span className="block text-ink-soft">Avisamos a equipe na mensagem do pedido.</span>
                    </span>
                  </label>
                )}

                {current.id === "data" && (
                  <>
                    <div>
                      <label htmlFor="campo-data" className="mb-2 block text-sm font-semibold text-ink">
                        Data desejada
                      </label>
                      <input
                        id="campo-data"
                        type="date"
                        min={minDate}
                        value={values.data ?? ""}
                        onChange={(e) => {
                          const value = e.target.value;
                          const weekday = value ? new Date(`${value}T12:00:00`).getDay() : -1;
                          if (site.closedWeekdays.includes(weekday)) {
                            set("data", "");
                            setError("Não abrimos aos domingos. Escolha uma data de segunda a sábado.");
                            return;
                          }
                          set("data", value);
                        }}
                        className="w-full rounded-2xl border border-rose-200 bg-cream/60 px-4 py-3.5 text-[1rem] text-ink outline-none focus:border-rose-deep focus:bg-white sm:max-w-xs"
                      />
                    </div>
                    {[{ key: "periodo", label: "Horário preferido para retirada", options: periodOptions }].map((g) => (
                      <fieldset key={g.key}>
                        <legend className="mb-2 text-sm font-semibold text-ink">{g.label}</legend>
                        <div className="flex flex-wrap gap-2">
                          {g.options.map((o) => {
                            const active = values[g.key] === o;
                            return (
                              <button
                                key={o}
                                type="button"
                                onClick={() => set(g.key, active ? "" : o)}
                                aria-pressed={active}
                                className={cn(
                                  "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                                  active
                                    ? "border-rose-deep bg-rose-deep text-white"
                                    : "border-rose-200 bg-white text-ink hover:border-rose-deep hover:text-rose-deep",
                                )}
                              >
                                {o}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>
                    ))}
                    <p className="flex items-start gap-3 rounded-2xl bg-teal-50 p-4 text-sm leading-relaxed text-ink">
                      <MapPin className="mt-0.5 size-5 shrink-0 text-teal-deep" strokeWidth={1.5} aria-hidden="true" />
                      <span>
                        <span className="block font-semibold">Retirada na loja</span>
                        <span className="text-ink-soft">{fullAddress}</span>
                      </span>
                    </p>
                  </>
                )}
              </div>

              {error && (
                <p id="erro-etapa" role="alert" className="mt-4 text-sm font-medium text-rose-deeper">
                  {error}
                </p>
              )}

              <div className="mt-10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={back}
                  disabled={step === 0}
                  className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold text-ink-soft transition-colors hover:text-rose-deep disabled:invisible"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Voltar
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-rose-deep px-7 text-sm font-semibold text-white transition-colors hover:bg-rose-deeper"
                >
                  {step === SUMMARY_INDEX - 1 ? "Ver resumo" : "Continuar"}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div className="animate-fade-up">
              <p className="eyebrow">Quase lá</p>
              <h2 className="mt-2 text-[2rem] leading-tight sm:text-[2.6rem]">Confira o seu bolo</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Ao enviar, o WhatsApp abre com tudo preenchido. Nossa equipe confirma a disponibilidade da data e
                passa o orçamento por lá.
              </p>

              <dl className="mt-8 divide-y divide-rose-100 rounded-2xl border border-rose-100">
                {rows.map(([k, v]) => (
                  <div key={k} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-deep">{k}</dt>
                    <dd className="whitespace-pre-line text-[0.95rem] text-ink">{v}</dd>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                onClick={() => setStep(0)}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-rose-deep hover:underline"
              >
                <Pencil className="size-3.5" aria-hidden="true" />
                Editar escolhas
              </button>

              <div className="mt-8">
                <label htmlFor="campo-nome" className="mb-2 block text-sm font-semibold text-ink">
                  Seu nome (opcional)
                </label>
                <input
                  id="campo-nome"
                  type="text"
                  maxLength={60}
                  autoComplete="given-name"
                  value={values.nome ?? ""}
                  onChange={(e) => set("nome", e.target.value)}
                  placeholder="Como podemos te chamar?"
                  className="w-full rounded-2xl border border-rose-200 bg-cream/60 px-4 py-3.5 text-[1rem] outline-none placeholder:text-ink-soft/50 focus:border-rose-deep focus:bg-white sm:max-w-sm"
                />
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={links.whatsapp(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-teal-deep px-7 text-base font-semibold text-white shadow-[0_8px_22px_-10px_rgb(11_111_103/0.7)] transition-colors hover:bg-teal-deeper"
                >
                  <WhatsAppIcon className="size-5" />
                  Solicitar orçamento pelo WhatsApp
                </a>
                <a
                  href={links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-rose-200 px-6 text-sm font-semibold text-ink transition-colors hover:border-rose-deep hover:text-rose-deep"
                >
                  <InstagramIcon className="size-4" />
                  Falar pelo Instagram
                </a>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-ink-soft">
                O envio não confirma o pedido nem o valor. O orçamento final é definido pela nossa equipe após
                conversar com você.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ——— Resumo lateral (desktop) ——— */}
      <aside className="hidden lg:block" aria-label="Seu bolo até agora">
        <div className="sticky top-[calc(var(--header-offset)+1.5rem)] rounded-[1.75rem] border border-rose-100 bg-rose-50 p-6 transition-[top] duration-500">
          <p className="flex items-center gap-2 font-serif text-2xl text-brown">
            <Sparkles className="size-5 text-rose-deep" strokeWidth={1.5} aria-hidden="true" />
            Seu bolo
          </p>
          {rows.length === 0 ? (
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              As suas escolhas aparecem aqui conforme você avança.
            </p>
          ) : (
            <dl className="mt-4 grid gap-3">
              {rows.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-teal-deep">{k}</dt>
                  <dd className="mt-0.5 line-clamp-3 text-sm text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </aside>
    </div>
  );
}
