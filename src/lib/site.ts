export const SITE = {
  name: "Bosque Vivo Lodge",
  slug: "bosque-vivo-lodge",
  vertical: "b2b",
  tagline: "Cabañas boutique frente al bosque nativo. Reserva directa sin comisiones de intermediarios.",
  description: "Demo Hospitalidad de Studio Onyx: lodge boutique en el sur de Chile con motor interactivo de reserva directa y experiencias.",
  url: "https://bosque-vivo-lodge.cl",
  lang: "es",
  locale: "es_CL",
  email: "reservas@bosquevivo-demo.cl",
  phone: "56912345678",
  phoneDisplay: "+56 9 1234 5678",
  city: "Lago Ranco, Los Ríos",
  whatsappHref(message = "Hola, me gustaría recibir más información.") {
    const clean = this.phone.replace(/\D/g, "");
    return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
  },
} as const;
