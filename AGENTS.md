# Bosque Vivo Lodge — Reglas de Ingeniería (Studio Onyx)

Generado con **Onyx Web Generator v2.0** · Vertical: `b2b` · Preset: `Onyx Lux`.

## Stack y Reglas Base
- **Next.js 16 (App Router) + React 19 + Tailwind CSS v4 (CSS-first)**. No existe `tailwind.config.js`; todos los tokens viven en `src/app/globals.css`.
- **Ramas de trabajo**: Todo cambio se hace y commitea en `develop`. `main` es producción (Vercel despliega solo desde `main`).
- **Verificación obligatoria antes de cerrar**: `npm run verify` (`typecheck` + `lint` + `build`).
- **No inventar métricas, precios ni testimonios**: todo dato comercial publicado debe ser real y verificable.

## Sistema Visual (Onyx Lux)
- Usa exclusivamente los tokens semánticos (`bg-bg`, `bg-surface`, `text-on-surface`, `text-on-surface-variant`, `border-ghost`, `bg-primary`, `text-accent`).
- No hardcodees colores hex en componentes.
- Sin sombras: la jerarquía es estrictamente tonal (superficie sobre base + bordes 1px).

## Invariantes Corporativo B2B (Nicho 3)
- Un solo CTA primario visible por pantalla; WhatsApp y enlaces secundarios sin relleno.
- Formulario `/api/contact` con honeypot activo y estados accesibles (`aria-live`).
