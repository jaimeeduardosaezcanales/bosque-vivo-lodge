const ITEMS = [
  { name: "LAGO RANCO", sub: "PRIMERA LÍNEA · LOS RÍOS" },
  { name: "TINAJA DE CIPRÉS", sub: "CORTESÍA EN 3+ NOCHES" },
  { name: "0% COMISIÓN", sub: "AHORRO 18% VS. OTAS" },
  { name: "SELVA VALDIVIANA", sub: "BOSQUE NATIVO PRIVADO" },
  { name: "STARLINK PRO", sub: "TELETRABAJO SIN CORTES" },
  { name: "KAYAK & SUP", sub: "MUELLE PRIVADO INCLUIDO" },
  { name: "LATE CHECK-OUT", sub: "HASTA LAS 14:00 HRS" },
] as const;

export function LodgeMarquee() {
  return (
    <section
      aria-label="Atributos y experiencias de Bosque Vivo Lodge"
      className="border-b border-ghost bg-surface py-10 text-on-surface"
    >
      <div className="shell text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-outline">
          Experiencia boutique directa en el sur de Chile
        </p>
      </div>

      <div
        className="relative mt-7 overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="marquee-track items-center gap-14 px-7">
          {[...ITEMS, ...ITEMS].map((item, idx) => (
            <div key={`${item.name}-${idx}`} className="flex shrink-0 flex-col items-center">
              <span className="font-display text-lg font-semibold tracking-[0.14em] text-on-surface/75 transition-colors hover:text-on-surface">
                {item.name}
              </span>
              <span className="mt-0.5 text-[10px] tracking-[0.18em] text-outline">{item.sub}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="shell mt-7 text-center">
        <p className="text-[11px] tracking-[0.2em] text-outline">
          LAGO RANCO · PARQUE FUTANGUE · VALDIVIA · COIHUES NATIVOS · RESERVA DIRECTA · ANFITRIONES LOCALES
        </p>
      </div>
    </section>
  );
}
