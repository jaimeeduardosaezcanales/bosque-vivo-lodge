export interface CabinOption {
  id: string;
  step: string;
  name: string;
  capacity: number;
  area: string;
  nightlyClp: number;
  highlight: string;
  description: string;
  image: string;
  imageAlt: string;
  gallery: readonly { src: string; caption: string }[];
  features: readonly string[];
}

export const CABINS: readonly CabinOption[] = [
  {
    id: "refugio-arrayan",
    step: "01",
    name: "Refugio Arrayán",
    capacity: 2,
    area: "52 m² · Vista al bosque",
    nightlyClp: 145000,
    highlight: "Ideal parejas",
    description:
      "Cabaña íntima en madera nativa con ventanales piso-techo, bosca a leña y terraza privada orientada al atardecer.",
    image: "/images/cabin-arrayan.jpg",
    imageAlt: "Interior del Refugio Arrayán con cama king, bosca encendida y ventanales hacia el bosque nativo",
    gallery: [
      { src: "/images/cabin-arrayan.jpg", caption: "Dormitorio principal con vista al bosque y bosca" },
      { src: "/images/arrayan-deck.jpg", caption: "Terraza privada de cedro con fogón al atardecer" },
      { src: "/images/arrayan-bath.jpg", caption: "Baño spa con tina exenta frente a la selva valdiviana" },
    ],
    features: ["Cama King & ropa de algodón 400 hilos", "Terraza privada con fogón", "Wi-Fi Starlink + cafetera espresso"],
  },
  {
    id: "domo-coihue",
    step: "02",
    name: "Suite Coihue",
    capacity: 4,
    area: "78 m² · Vista parcial al lago",
    nightlyClp: 195000,
    highlight: "Más reservada",
    description:
      "Arquitectura contemporánea elevada sobre pilotes, cocina equipada completa y deck privado listo para tinaja.",
    image: "/images/cabin-coihue.jpg",
    imageAlt: "Suite Coihue elevada sobre pilotes entre árboles nativos con deck de cedro al atardecer",
    gallery: [
      { src: "/images/cabin-coihue.jpg", caption: "Suite elevada sobre pilotes entre coihues nativos" },
      { src: "/images/arrayan-deck.jpg", caption: "Deck privado rodeado de helechos y bosque nativo" },
      { src: "/images/hero-lodge.jpg", caption: "Vista panorámica del entorno al caer la tarde" },
    ],
    features: ["2 dormitorios independientes", "Cocina de autor equipada", "Calefacción central silenciosa"],
  },
  {
    id: "casa-del-lago",
    step: "03",
    name: "Casa del Lago",
    capacity: 6,
    area: "125 m² · Primera línea Lago Ranco",
    nightlyClp: 285000,
    highlight: "Familias & grupos",
    description:
      "Residencia boutique con bajada privada al muelle, quincho cubierto, living panorámico y tinaja de ciprés.",
    image: "/images/cabin-lago.jpg",
    imageAlt: "Casa del Lago frente al agua en Lago Ranco con tinaja caliente de ciprés y muelle privado",
    gallery: [
      { src: "/images/cabin-lago.jpg", caption: "Tinaja caliente de ciprés y muelle privado en Lago Ranco" },
      { src: "/images/hero-lodge.jpg", caption: "Arquitectura en madera frente al espejo de agua" },
      { src: "/images/arrayan-bath.jpg", caption: "Terminaciones spa en piedra y cedro nativo" },
    ],
    features: ["3 dormitorios en suite", "Muelle privado + kayaks incluidos", "Quincho interior y terraza panorámica"],
  },
] as const;

export const SERVICES = CABINS.map((c) => ({
  step: c.step,
  title: c.name,
  description: c.description,
}));

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Elige tu refugio",
    detail: "Selecciona cabaña, noches, huéspedes y experiencias opcionales con tarifa directa transparente.",
  },
  {
    number: "02",
    title: "Ahorra comisiones",
    detail: "Al reservar directo evitas el 15%–18% de recargo que cobran las plataformas intermediarias.",
  },
  {
    number: "03",
    title: "Bloqueo con 30%",
    detail: "Confirmas tus fechas abonando el 30% por Webpay o Mercado Pago; el saldo se paga al check-in.",
  },
  {
    number: "04",
    title: "Llegada sin filas",
    detail: "Recibes ubicación exacta, código de acceso autónomo y guía gastronómica local por WhatsApp.",
  },
] as const;

export const FAQS = [
  {
    q: "¿Por qué conviene reservar directo en la web del lodge?",
    a: "Las plataformas externas recargan entre un 15% y 18% por comisión. Al reservar directo obtienes la mejor tarifa garantizada, check-out flexible sujeto a disponibilidad y trato directo con anfitriones.",
  },
  {
    q: "¿Cuál es la política de cambio de fechas o cancelación?",
    a: "Puedes reprogramar sin costo avisando con al menos 7 días de anticipación. El abono del 30% queda íntegramente abonado para tu nueva fecha.",
  },
  {
    q: "¿Las cabañas tienen calefacción y buen internet para teletrabajo?",
    a: "Sí. Todas las unidades cuentan con aislación térmica de alto estándar, calefacción eficiente y conexión satelital Starlink de alta velocidad.",
  },
  {
    q: "¿Este lodge es un alojamiento real?",
    a: "No. Bosque Vivo Lodge es una demostración interactiva de hospitalidad boutique creada por Studio Onyx para mostrar reservas directas sin comisiones de OTAs.",
  },
] as const;
