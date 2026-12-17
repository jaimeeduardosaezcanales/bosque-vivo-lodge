"use client";

import { useState } from "react";
import { CloudRain, Flame, Sun, Trees } from "lucide-react";
import { SITE } from "@/lib/site";

const SEASONS = [
  {
    id: "verano",
    name: "Verano",
    months: "Diciembre – Marzo",
    temp: "14° – 26° C",
    icon: Sun,
    headline: "Lago cristalino, kayak al amanecer y atardeceres largos en el muelle",
    benefit: "Incluye kayaks dobles + tablas SUP sin costo y late check-out según disponibilidad.",
    activities: [
      "Navegación tranquila por bahías de Lago Ranco",
      "Trekking a saltos de agua en Parque Futangue (25 min)",
      "Asado sureño en quincho privado frente al agua",
    ],
  },
  {
    id: "otono",
    name: "Otoño",
    months: "Abril – Mayo",
    temp: "8° – 17° C",
    icon: Trees,
    headline: "Bosque nativo dorado, silencio absoluto y tinaja caliente bajo neblina",
    benefit: "Temporada escapada: 15% de beneficio directo + 1 carga de tinaja de cortesía desde 2 noches.",
    activities: [
      "Fotografía de bosque valdiviano y coihues en otoño",
      "Tinaja caliente a 39° C al caer la tarde",
      "Ruta gastronómica local y cervezas artesanales de Los Ríos",
    ],
  },
  {
    id: "invierno",
    name: "Invierno",
    months: "Junio – Agosto",
    temp: "4° – 12° C",
    icon: CloudRain,
    headline: "Lluvia sobre los ventanales, fuego de bosca y vapor en la tinaja de ciprés",
    benefit: "Programa Refugio de Invierno: leña seca ilimitada + desayuno sureño de bienvenida en estadías 3+ noches.",
    activities: [
      "Tardes de lectura, chimenea y teletrabajo con Starlink",
      "Baño nocturno en tinaja caliente bajo lluvia sureña",
      "Escapada por el día a termas cordilleranas cercanas",
    ],
  },
  {
    id: "primavera",
    name: "Primavera",
    months: "Septiembre – Noviembre",
    temp: "9° – 20° C",
    icon: Flame,
    headline: "Ríos caudalosos, floración nativa y clima ideal para senderismo",
    benefit: "Tarifa media con flexibilidad total: reprogramación sin costo hasta 7 días antes.",
    activities: [
      "Avistamiento de aves nativas desde la terraza privada",
      "Pesca recreativa y rutas escénicas por la cuenca del Ranco",
      "Fogón al aire libre con cielos despejados del sur",
    ],
  },
] as const;

export function SeasonExperienceGuide() {
  const [activeId, setActiveId] = useState<string>("otono");
  const season = SEASONS.find((s) => s.id === activeId) ?? SEASONS[0];
  const Icon = season.icon;

  return (
    <div className="rounded-[12px] border border-ghost-strong bg-bg p-6 sm:p-8">
      <div className="grid gap-2.5 sm:grid-cols-4">
        {SEASONS.map((s) => {
          const SIcon = s.icon;
          const active = s.id === season.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveId(s.id)}
              className={`flex items-center justify-between rounded-[10px] border px-4 py-3 text-left transition-colors ${
                active
                  ? "border-primary bg-primary text-on-primary"
                  : "border-ghost-strong bg-surface text-on-surface hover:border-on-surface"
              }`}
            >
              <div>
                <p className="text-sm font-semibold">{s.name}</p>
                <p className={`text-[11px] ${active ? "text-on-primary/80" : "text-outline"}`}>{s.months}</p>
              </div>
              <SIcon className="h-4 w-4 shrink-0" />
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-8 border-t border-ghost pt-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-[5px] border border-ghost-strong bg-surface px-2.5 py-1 text-xs text-on-surface-variant">
            <Icon className="h-3.5 w-3.5 text-on-surface" />
            {season.months} · {season.temp}
          </div>
          <h3 className="type-h3 mt-4 text-on-surface">{season.headline}</h3>
          <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">{season.benefit}</p>

          <ul className="mt-5 space-y-2 text-sm text-on-surface-variant">
            {season.activities.map((act) => (
              <li key={act} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-on-surface" />
                <span>{act}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between rounded-[12px] border border-ghost bg-surface p-5 lg:col-span-5">
          <div>
            <p className="type-label">Beneficio de reserva directa · {season.name}</p>
            <p className="mt-3 text-sm leading-relaxed text-on-surface">
              Al reservar directo en esta web para <strong>{season.name.toLowerCase()}</strong> evitas el 18% de
              comisión de plataformas y aseguras atención directa con anfitriones locales en Lago Ranco.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-2.5">
            <a
              href="#reservar"
              className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-medium text-on-primary transition-opacity hover:opacity-90"
            >
              Simular tarifa para {season.name} →
            </a>
            <a
              href={SITE.whatsappHref(`Hola, quiero consultar fechas disponibles para temporada de ${season.name} en Bosque Vivo Lodge.`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-[10px] border border-ghost-strong px-4 text-sm font-medium text-on-surface hover:bg-bg"
            >
              Preguntar fechas por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
