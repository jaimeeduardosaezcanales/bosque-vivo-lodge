"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check, Sparkles, Users } from "lucide-react";
import { CABINS } from "@/data/b2b";
import { SITE } from "@/lib/site";

const EXTRAS = [
  { id: "tinaja", label: "Tinaja caliente privada (carga completa)", price: 35000, perNight: false },
  { id: "desayuno", label: "Desayuno sureño artesanal en cabaña", price: 18000, perNight: true },
  { id: "traslado", label: "Traslado privado Aeropuerto Valdivia / Osorno", price: 65000, perNight: false },
] as const;

function formatClp(amount: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function DirectBookingCalculator() {
  const [cabinId, setCabinId] = useState<string>(CABINS[1].id);
  const [nights, setNights] = useState<number>(3);
  const [guests, setGuests] = useState<number>(2);
  const [selectedExtras, setSelectedExtras] = useState<string[]>(["tinaja"]);

  const cabin = useMemo(() => CABINS.find((c) => c.id === cabinId) ?? CABINS[0], [cabinId]);

  function handleSelectCabin(id: string) {
    setCabinId(id);
    const next = CABINS.find((c) => c.id === id);
    if (next && guests > next.capacity) {
      setGuests(next.capacity);
    }
  }

  function toggleExtra(id: string) {
    setSelectedExtras((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  const summary = useMemo(() => {
    const staySubtotal = cabin.nightlyClp * nights;
    const extrasSubtotal = EXTRAS.reduce((acc, extra) => {
      if (!selectedExtras.includes(extra.id)) return acc;
      return acc + (extra.perNight ? extra.price * nights : extra.price);
    }, 0);
    const totalDirect = staySubtotal + extrasSubtotal;
    const deposit30 = Math.round(totalDirect * 0.3);
    const otaSavings = Math.round(staySubtotal * 0.18);

    const extrasNames = EXTRAS.filter((e) => selectedExtras.includes(e.id)).map((e) => e.label);
    const waText = `Hola ${SITE.name}, quiero cotizar disponibilidad directa: ${cabin.name}, ${nights} noches, ${guests} huéspedes${
      extrasNames.length ? `, extras: ${extrasNames.join(", ")}` : ""
    }. Total estimado: ${formatClp(totalDirect)} (abono 30%: ${formatClp(deposit30)}).`;

    return {
      staySubtotal,
      extrasSubtotal,
      totalDirect,
      deposit30,
      otaSavings,
      waHref: SITE.whatsappHref(waText),
    };
  }, [cabin, nights, guests, selectedExtras]);

  return (
    <div className="grid gap-8 rounded-[12px] border border-ghost-strong bg-bg p-6 sm:p-8 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        {/* Cabaña */}
        <div>
          <p className="type-label mb-3">1. Elige tu cabaña</p>
          <div className="grid gap-3 sm:grid-cols-3">
            {CABINS.map((item) => {
              const active = item.id === cabin.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectCabin(item.id)}
                  className={`rounded-[12px] border p-4 text-left transition-colors ${
                    active
                      ? "border-primary bg-primary text-on-primary"
                      : "border-ghost-strong bg-surface text-on-surface hover:border-on-surface"
                  }`}
                >
                  <p className="text-sm font-semibold">{item.name}</p>
                  <p className={`mt-1 text-xs ${active ? "text-on-primary/80" : "text-on-surface-variant"}`}>
                    Hasta {item.capacity} pers.
                  </p>
                  <p className="mt-3 font-display text-sm font-semibold">{formatClp(item.nightlyClp)} / noche</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Noches y Huéspedes */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[12px] border border-ghost bg-surface p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-on-surface-variant">Noches de estadía</span>
              <span className="font-display text-lg font-semibold text-on-surface">{nights}</span>
            </div>
            <div className="mt-3 flex items-center gap-2">
              {[2, 3, 4, 5, 7].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setNights(n)}
                  className={`h-9 flex-1 rounded-[8px] border text-xs font-medium transition-colors ${
                    nights === n
                      ? "border-primary bg-primary text-on-primary"
                      : "border-ghost-strong bg-bg text-on-surface hover:border-on-surface"
                  }`}
                >
                  {n}n
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[12px] border border-ghost bg-surface p-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-sm text-on-surface-variant">
                <Users className="h-4 w-4" /> Huéspedes
              </span>
              <span className="font-display text-lg font-semibold text-on-surface">
                {guests} / {cabin.capacity}
              </span>
            </div>
            <div className="mt-3 flex items-center gap-2">
              {Array.from({ length: cabin.capacity }, (_, i) => i + 1).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGuests(g)}
                  className={`h-9 flex-1 rounded-[8px] border text-xs font-medium transition-colors ${
                    guests === g
                      ? "border-primary bg-primary text-on-primary"
                      : "border-ghost-strong bg-bg text-on-surface hover:border-on-surface"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Extras */}
        <div>
          <p className="type-label mb-3">2. Experiencias opcionales</p>
          <div className="space-y-2.5">
            {EXTRAS.map((extra) => {
              const active = selectedExtras.includes(extra.id);
              return (
                <button
                  key={extra.id}
                  type="button"
                  onClick={() => toggleExtra(extra.id)}
                  className={`flex w-full items-center justify-between rounded-[12px] border px-4 py-3 text-left transition-colors ${
                    active
                      ? "border-on-surface bg-raised text-on-surface"
                      : "border-ghost bg-surface text-on-surface-variant hover:border-ghost-strong hover:text-on-surface"
                  }`}
                >
                  <span className="flex items-center gap-3 text-sm">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-[5px] border ${
                        active ? "border-primary bg-primary text-on-primary" : "border-ghost-strong"
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                    </span>
                    {extra.label}
                  </span>
                  <span className="ml-3 shrink-0 font-mono text-xs text-on-surface">
                    +{formatClp(extra.price)}
                    {extra.perNight ? "/noche" : ""}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Resumen */}
      <div className="flex flex-col justify-between rounded-[12px] border border-ghost bg-surface p-6 lg:col-span-5">
        <div>
          <div className="inline-flex items-center gap-2 rounded-[5px] border border-ghost-strong bg-bg px-2.5 py-1 text-xs font-medium text-on-surface">
            <Sparkles className="h-3.5 w-3.5" />
            Ahorro directo vs. OTAs: {formatClp(summary.otaSavings)}
          </div>

          <div className="mt-5 space-y-2.5 border-b border-ghost pb-5 text-sm">
            <div className="flex justify-between text-on-surface-variant">
              <span>
                {cabin.name} × {nights} noches
              </span>
              <span className="text-on-surface">{formatClp(summary.staySubtotal)}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Experiencias seleccionadas</span>
              <span className="text-on-surface">{formatClp(summary.extrasSubtotal)}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Comisión de intermediarios</span>
              <span className="font-medium text-on-surface">$0</span>
            </div>
          </div>

          <div className="mt-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-on-surface-variant">Total reserva directa</span>
              <span className="font-display text-3xl font-semibold tracking-tight text-on-surface">
                {formatClp(summary.totalDirect)}
              </span>
            </div>
            <p className="mt-2 text-xs text-on-surface-variant">
              Bloqueas tus fechas hoy con un abono del 30% (<strong className="text-on-surface">{formatClp(summary.deposit30)}</strong>) y pagas el resto al llegar.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-3 border-t border-ghost pt-5">
          <a
            href={summary.waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[12px] bg-primary px-5 text-sm font-medium text-on-primary transition-opacity hover:opacity-90"
          >
            Consultar disponibilidad por WhatsApp <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#contacto"
            className="inline-flex h-10 w-full items-center justify-center rounded-[12px] border border-ghost-strong px-4 text-sm font-medium text-on-surface transition-colors hover:bg-bg"
          >
            Solicitar reserva por correo →
          </a>
          <p className="text-[11px] leading-relaxed text-outline">
            Simulación interactiva de reserva directa sin comisiones. Demo de hospitalidad diseñada por Studio Onyx.
          </p>
        </div>
      </div>
    </div>
  );
}
