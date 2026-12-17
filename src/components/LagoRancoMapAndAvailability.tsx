"use client";

import { useState } from "react";
import { CalendarDays, Compass, MapPin } from "lucide-react";
import { SITE } from "@/lib/site";

const LANDMARKS = [
  { id: "futrono", name: "Futrono (servicios y comercio)", mins: "20 min", km: "18 km", x: 58, y: 24 },
  { id: "futangue", name: "Parque Futangue (trekking y spa)", mins: "25 min", km: "24 km", x: 74, y: 68 },
  { id: "termas", name: "Termas de Chihuío", mins: "45 min", km: "39 km", x: 84, y: 42 },
  { id: "osorno", name: "Aeropuerto Cañal Bajo (Osorno)", mins: "75 min", km: "86 km", x: 24, y: 76 },
  { id: "valdivia", name: "Aeropuerto Pichoy (Valdivia)", mins: "95 min", km: "112 km", x: 18, y: 22 },
] as const;

type DayStatus = "libre" | "ocupado" | "escapada";

const MONTHS: {
  name: string;
  days: { day: number; status: DayStatus }[];
}[] = [
  {
    name: "Enero · Temporada Alta",
    days: Array.from({ length: 28 }, (_, i) => {
      const day = i + 1;
      const status: DayStatus =
        [2, 3, 4, 9, 10, 11, 16, 17, 18, 23, 24].includes(day)
          ? "ocupado"
          : [14, 15, 21, 22, 27, 28].includes(day)
            ? "escapada"
            : "libre";
      return { day, status };
    }),
  },
  {
    name: "Febrero · Lago & Verano",
    days: Array.from({ length: 28 }, (_, i) => {
      const day = i + 1;
      const status: DayStatus =
        [1, 2, 6, 7, 8, 13, 14, 15, 20, 21].includes(day)
          ? "ocupado"
          : [4, 5, 11, 12, 25, 26].includes(day)
            ? "escapada"
            : "libre";
      return { day, status };
    }),
  },
];

export function LagoRancoMapAndAvailability() {
  const [selectedLandmark, setSelectedLandmark] = useState<string>("futangue");
  const [monthIdx, setMonthIdx] = useState(0);
  const [selectedDay, setSelectedDay] = useState<number | null>(14);

  const landmark = LANDMARKS.find((l) => l.id === selectedLandmark) ?? LANDMARKS[0];
  const month = MONTHS[monthIdx];

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Mapa editorial de distancias */}
      <div className="rounded-[12px] border border-ghost-strong bg-bg p-6 lg:col-span-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-on-surface">
            <Compass className="h-4 w-4" />
            Mapa de distancias · Cuenca Lago Ranco
          </div>
          <span className="text-[11px] text-outline">En auto desde el lodge</span>
        </div>

        <div className="relative mt-5 aspect-[16/11] w-full overflow-hidden rounded-[10px] border border-ghost bg-surface">
          <svg viewBox="0 0 100 70" className="h-full w-full" role="img" aria-label="Mapa esquemático del Lago Ranco">
            {/* Curvas topográficas sutiles */}
            <path d="M0 15 Q 25 8 50 16 T 100 12" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="0.4" />
            <path d="M0 55 Q 30 62 60 52 T 100 58" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="0.4" />
            {/* Silueta esquemática Lago Ranco */}
            <path
              d="M34 32 C 36 22, 54 19, 64 26 C 72 32, 70 46, 58 50 C 46 54, 32 45, 34 32 Z"
              fill="#1b3a2d"
              fillOpacity="0.14"
              stroke="#1b3a2d"
              strokeOpacity="0.35"
              strokeWidth="0.5"
            />
            {/* Línea desde Lodge al destino activo */}
            <line
              x1="48"
              y1="40"
              x2={landmark.x}
              y2={landmark.y * 0.7}
              stroke="#1b3a2d"
              strokeWidth="0.6"
              strokeDasharray="1.5 1.5"
            />
            {/* Punto Bosque Vivo Lodge */}
            <circle cx="48" cy="40" r="2.2" fill="#1b3a2d" />
            <circle cx="48" cy="40" r="4.2" fill="#1b3a2d" fillOpacity="0.18" />
            <text x="48" y="47.5" textAnchor="middle" fontSize="2.8" fontWeight="600" fill="#171c19">
              Bosque Vivo Lodge
            </text>

            {/* Destinos */}
            {LANDMARKS.map((pt) => {
              const active = pt.id === landmark.id;
              return (
                <g
                  key={pt.id}
                  className="cursor-pointer"
                  onClick={() => setSelectedLandmark(pt.id)}
                >
                  <circle
                    cx={pt.x}
                    cy={pt.y * 0.7}
                    r={active ? "2.1" : "1.4"}
                    fill={active ? "#1b3a2d" : "#5f6962"}
                  />
                  <text
                    x={pt.x}
                    y={pt.y * 0.7 - 3}
                    textAnchor="middle"
                    fontSize="2.5"
                    fontWeight={active ? "700" : "500"}
                    fill="#171c19"
                  >
                    {pt.mins}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {LANDMARKS.map((pt) => {
            const active = pt.id === landmark.id;
            return (
              <button
                key={pt.id}
                type="button"
                onClick={() => setSelectedLandmark(pt.id)}
                className={`flex cursor-pointer items-center justify-between rounded-[8px] border px-3 py-2 text-left text-xs transition-colors ${
                  active
                    ? "border-primary bg-primary text-on-primary"
                    : "border-ghost bg-surface text-on-surface hover:border-ghost-strong"
                }`}
              >
                <span className="flex items-center gap-1.5 truncate pr-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{pt.name}</span>
                </span>
                <span className="shrink-0 font-mono font-semibold">{pt.mins}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Calendario visual de disponibilidad referencial */}
      <div className="flex flex-col justify-between rounded-[12px] border border-ghost-strong bg-bg p-6 lg:col-span-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-on-surface">
              <CalendarDays className="h-4 w-4" />
              Disponibilidad referencial
            </div>
            <div className="flex gap-1.5">
              {MONTHS.map((m, idx) => (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => {
                    setMonthIdx(idx);
                    setSelectedDay(null);
                  }}
                  className={`cursor-pointer rounded-[6px] border px-2.5 py-1 text-xs font-medium transition-colors ${
                    monthIdx === idx
                      ? "border-primary bg-primary text-on-primary"
                      : "border-ghost-strong bg-surface text-on-surface"
                  }`}
                >
                  {m.name.split(" · ")[0]}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-2 text-xs text-on-surface-variant">{month.name} · Haz clic en un día libre para consultar</p>

          <div className="mt-4 grid grid-cols-7 gap-2">
            {["L", "M", "X", "J", "V", "S", "D"].map((d) => (
              <div key={d} className="text-center text-[11px] font-medium text-outline">
                {d}
              </div>
            ))}
            {month.days.map(({ day, status }) => {
              const isSelected = selectedDay === day && status !== "ocupado";
              const disabled = status === "ocupado";
              return (
                <button
                  key={day}
                  type="button"
                  disabled={disabled}
                  onClick={() => setSelectedDay(day)}
                  className={`flex h-10 flex-col items-center justify-center rounded-[8px] border text-xs font-medium transition-colors ${
                    disabled
                      ? "cursor-not-allowed border-ghost bg-surface/60 text-outline/50 line-through"
                      : isSelected
                        ? "cursor-pointer border-primary bg-primary text-on-primary"
                        : status === "escapada"
                          ? "cursor-pointer border-primary/40 bg-primary/10 text-on-surface hover:border-primary"
                          : "cursor-pointer border-ghost-strong bg-bg text-on-surface hover:border-primary"
                  }`}
                >
                  <span>{day}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] text-on-surface-variant">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs border border-ghost-strong bg-bg" /> Disponible
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs border border-primary/40 bg-primary/15" /> Escapada con tinaja
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-surface" /> Reservado
            </span>
          </div>
        </div>

        <div className="mt-6 border-t border-ghost pt-5">
          <a
            href={SITE.whatsappHref(
              selectedDay
                ? `Hola Bosque Vivo Lodge, quiero consultar disponibilidad para entrar el día ${selectedDay} de ${month.name.split(" · ")[0]} con reserva directa.`
                : `Hola Bosque Vivo Lodge, quiero consultar fechas libres en ${month.name.split(" · ")[0]}.`
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-primary px-5 text-sm font-medium text-on-primary transition-opacity hover:opacity-90"
          >
            {selectedDay
              ? `Consultar check-in el ${selectedDay} de ${month.name.split(" · ")[0]} por WhatsApp →`
              : "Consultar disponibilidad directa por WhatsApp →"}
          </a>
        </div>
      </div>
    </div>
  );
}
