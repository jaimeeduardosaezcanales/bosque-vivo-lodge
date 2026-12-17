import Image from "next/image";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { DirectBookingCalculator } from "@/components/DirectBookingCalculator";
import { SeasonExperienceGuide } from "@/components/SeasonExperienceGuide";
import { LodgeMarquee } from "@/components/LodgeMarquee";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { CABINS, FAQS, PROCESS_STEPS } from "@/data/b2b";
import { SITE } from "@/lib/site";

const DIRECT_COMPARISON = [
  {
    axis: "Comisión de reserva",
    ota: "+15% a 18% de recargo en Booking / Airbnb",
    direct: "0% comisión · Mejor tarifa directa garantizada",
  },
  {
    axis: "Tinaja caliente de ciprés",
    ota: "Cobro adicional por carga y reserva por correo",
    direct: "1 carga de cortesía en estadías de 3 o más noches",
  },
  {
    axis: "Pago para bloquear fechas",
    ota: "100% del monto cobrado al instante",
    direct: "Solo 30% de abono · Saldo al llegar al lodge",
  },
  {
    axis: "Cambio de fechas",
    ota: "Políticas rígidas con penalización automática",
    direct: "Reprogramación sin multa avisando con 7 días",
  },
  {
    axis: "Horario de salida",
    ota: "Check-out estricto a las 11:00 AM",
    direct: "Late check-out hasta las 14:00 (sujeto a disponibilidad)",
  },
] as const;

function formatClp(amount: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function HomePage() {
  return (
    <>
      <Navbar ctaLabel="Simular estadía" ctaHref="#reservar" />
      <main>
        {/* Hero Full-Bleed Hospitalidad */}
        <section className="relative flex min-h-[86svh] flex-col justify-between overflow-hidden border-b border-ghost bg-[#131d18]">
          <Image
            src="/images/hero-lodge.jpg"
            alt="Vista arquitectónica de Bosque Vivo Lodge frente al Lago Ranco rodeado de bosque nativo"
            fill
            priority
            sizes="100vw"
            className="hero-kenburns object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#101a15]/88 via-[#101a15]/58 to-[#101a15]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#101a15]/85 via-transparent to-[#101a15]/30"
          />

          <div className="shell relative z-10 flex flex-1 flex-col justify-center py-20 sm:py-24">
            <div className="max-w-3xl">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="rounded-[5px] border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  Demo Hospitalidad · Studio Onyx
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-white/80">
                  {SITE.name} · {SITE.city}
                </span>
              </div>
              <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.7rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-white">
                Refugios de autor frente al Lago Ranco. Reserva directa sin comisiones.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
                Arquitectura en madera nativa, tinajas privadas de ciprés y silencio real en la selva valdiviana — con
                tarifa directa garantizada hasta un 18% menor que en Booking o Airbnb.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#reservar"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-[#faf8f4] px-6 text-sm font-semibold text-[#171c19] transition-opacity hover:opacity-90"
                >
                  Simular estadía y ahorro <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={SITE.whatsappHref("Hola Bosque Vivo Lodge, quiero consultar disponibilidad directa en Lago Ranco.")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-[12px] border border-white/30 bg-white/10 px-6 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  Consultar fechas por WhatsApp →
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-10 border-t border-white/15 bg-[#101a15]/70 backdrop-blur-md">
            <div className="shell grid grid-cols-2 gap-6 py-5 lg:grid-cols-4">
              <div>
                <p className="font-display text-sm font-semibold text-white">0% comisión de plataforma</p>
                <p className="mt-0.5 text-xs text-white/70">Ahorra ~18% vs. Booking y Airbnb</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">Tinaja de cortesía</p>
                <p className="mt-0.5 text-xs text-white/70">1 carga incluida en estadías 3+ noches</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">Bloqueo con 30%</p>
                <p className="mt-0.5 text-xs text-white/70">Saldo al check-in y cambio sin multa</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">Late check-out 14:00</p>
                <p className="mt-0.5 text-xs text-white/70">Exclusivo para reservas directas</p>
              </div>
            </div>
            <div className="flex justify-center pb-3">
              <a
                href="#servicios"
                className="flex flex-col items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.25em] text-white/60 transition-colors hover:text-white"
              >
                <span>Scroll</span>
                <span className="h-5 w-px bg-white/35" />
              </a>
            </div>
          </div>
        </section>

        {/* Banner deslizante sutil */}
        <LodgeMarquee />

        {/* Cabañas */}
        <section id="servicios" className="section-pad bg-surface">
          <div className="shell">
            <SectionHeader
              eyebrow="Refugios"
              title="Tres cabañas independientes rodeadas de bosque nativo"
              description="Privacidad real, arquitectura contemporánea en madera y equipamiento completo para escapadas en pareja, familia o teletrabajo."
            />
            <div className="grid gap-6 md:grid-cols-3">
              {CABINS.map((cabin) => (
                <Card key={cabin.id} interactive className="flex flex-col justify-between overflow-hidden bg-bg p-0">
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-ghost">
                      <Image
                        src={cabin.image}
                        alt={cabin.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 420px"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="p-6 pb-0">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-outline">{cabin.step}</span>
                        <span className="rounded-[5px] border border-ghost-strong px-2 py-0.5 text-[11px] text-on-surface-variant">
                          {cabin.highlight}
                        </span>
                      </div>
                      <h3 className="type-h3 mt-4 text-on-surface">{cabin.name}</h3>
                      <p className="mt-1 text-xs text-outline">{cabin.area}</p>
                      <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">{cabin.description}</p>
                      <ul className="mt-4 space-y-2 border-t border-ghost pt-4 text-xs text-on-surface-variant">
                        {cabin.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-on-surface" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mx-6 my-6 flex items-baseline justify-between border-t border-ghost pt-4">
                    <span className="text-xs text-on-surface-variant">Tarifa directa</span>
                    <span className="font-display text-lg font-semibold text-on-surface">
                      {formatClp(cabin.nightlyClp)} <span className="text-xs font-normal text-outline">/ noche</span>
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contraoferta Ultra Premium vs Booking / Airbnb */}
        <section id="ventajas" className="section-pad border-y border-ghost">
          <div className="shell">
            <SectionHeader
              eyebrow="Ventaja directa"
              title="Por qué reservar aquí supera a Booking y Airbnb"
              description="Sin comisiones ocultas de intermediarios ni tarifas en PDF desactualizadas. Todo el valor vuelve en experiencias reales durante tu estadía."
            />
            <div className="overflow-hidden rounded-[12px] border border-ghost-strong bg-surface">
              <div className="grid grid-cols-12 border-b border-ghost-strong bg-bg px-5 py-3.5 text-xs font-medium uppercase tracking-wider text-outline">
                <div className="col-span-4">Beneficio</div>
                <div className="col-span-4">Booking / Airbnb</div>
                <div className="col-span-4 text-on-surface">Directo en Bosque Vivo</div>
              </div>
              <div className="divide-y divide-ghost">
                {DIRECT_COMPARISON.map((row) => (
                  <div key={row.axis} className="grid grid-cols-1 gap-3 px-5 py-4 sm:grid-cols-12 sm:gap-4">
                    <div className="text-sm font-medium text-on-surface sm:col-span-4">{row.axis}</div>
                    <div className="flex items-start gap-2 text-xs leading-relaxed text-on-surface-variant sm:col-span-4">
                      <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-outline" />
                      <span>{row.ota}</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs font-medium leading-relaxed text-on-surface sm:col-span-4">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-on-surface" />
                      <span>{row.direct}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pieza Distintiva: Selector de Temporada & Experiencias */}
        <section id="temporadas" className="section-pad bg-surface">
          <div className="shell">
            <SectionHeader
              eyebrow="Lago Ranco todo el año"
              title="Cada estación transforma el bosque y tu experiencia"
              description="Explora el clima, las actividades recomendadas y los beneficios exclusivos de temporada baja y alta."
            />
            <SeasonExperienceGuide />
          </div>
        </section>

        {/* Motor de Reserva Directa */}
        <section id="reservar" className="section-pad border-y border-ghost">
          <div className="shell">
            <SectionHeader
              eyebrow="Reserva directa"
              title="Calcula tu estadía y ahorra hasta un 18% frente a intermediarios"
              description="Personaliza noches, huéspedes y experiencias opcionales. Sin cargos ocultos ni comisiones de plataforma."
            />
            <DirectBookingCalculator />
          </div>
        </section>

        {/* Proceso */}
        <section id="proceso" className="section-pad bg-surface">
          <div className="shell">
            <SectionHeader eyebrow="Cómo reservar" title="Del simulador a tu cabaña en cuatro pasos" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <div key={step.number} className="border-t border-ghost-strong pt-5">
                  <span className="font-mono text-xs text-outline">{step.number}</span>
                  <h3 className="type-h3 mt-3 text-on-surface">{step.title}</h3>
                  <p className="mt-2 text-sm text-on-surface-variant">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section-pad border-y border-ghost">
          <div className="shell max-w-3xl">
            <SectionHeader eyebrow="Preguntas frecuentes" title="Todo lo que necesitas saber antes de viajar" />
            <div className="divide-y divide-ghost border-y border-ghost">
              {FAQS.map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-base font-medium text-on-surface">
                    {item.q}
                    <span className="text-outline transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="section-pad bg-surface">
          <div className="shell grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <SectionHeader
                eyebrow="Consultas y grupos"
                title="Coordina fechas especiales o escapadas en grupo"
                description="Escríbenos con tus fechas tentativas y te confirmamos disponibilidad y abono directo en minutos."
              />
              <div className="space-y-2 text-sm text-on-surface-variant">
                <p>Correo: {SITE.email}</p>
                <p>WhatsApp: {SITE.phoneDisplay}</p>
                <p>Ubicación: {SITE.city}</p>
              </div>
            </div>
            <Card className="lg:col-span-3 bg-bg">
              <ContactForm />
            </Card>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
