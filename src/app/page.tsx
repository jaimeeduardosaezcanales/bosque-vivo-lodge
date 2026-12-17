import { ArrowRight, Check } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { DirectBookingCalculator } from "@/components/DirectBookingCalculator";
import { CABINS, FAQS, PROCESS_STEPS } from "@/data/b2b";
import { SITE } from "@/lib/site";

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
        {/* Hero */}
        <section className="section-pad border-b border-ghost">
          <div className="shell max-w-4xl">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="rounded-[5px] border border-ghost-strong bg-surface px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-on-surface-variant">
                Demo Hospitalidad · Studio Onyx
              </span>
              <p className="type-label">
                {SITE.name} · {SITE.city}
              </p>
            </div>
            <h1 className="type-display text-on-surface">
              Cabañas boutique frente al bosque nativo. Reserva directa sin comisiones.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-on-surface-variant">
              Desconexión real a orillas del Lago Ranco con arquitectura en madera nativa, tinajas privadas y reserva
              directa con mejor tarifa garantizada que en Booking o Airbnb.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink href="#reservar">
                Simular reserva directa <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <a
                href={SITE.whatsappHref("Hola, me gustaría consultar disponibilidad en Bosque Vivo Lodge.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center px-3 text-sm font-medium text-on-surface-variant hover:text-on-surface"
              >
                Hablar con anfitriones →
              </a>
            </div>
          </div>
        </section>

        {/* Cabañas */}
        <section id="servicios" className="section-pad bg-surface">
          <div className="shell">
            <SectionHeader
              eyebrow="Refugios"
              title="Tres cabañas independientes rodeadas de bosque nativo"
              description="Privacidad real, vista abierta y equipamiento completo para escapadas en pareja, familia o teletrabajo."
            />
            <div className="grid gap-6 md:grid-cols-3">
              {CABINS.map((cabin) => (
                <Card key={cabin.id} interactive className="flex flex-col justify-between bg-bg">
                  <div>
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
                  <div className="mt-6 flex items-baseline justify-between border-t border-ghost pt-4">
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
    </>
  );
}
