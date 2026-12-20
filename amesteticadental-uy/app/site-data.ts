export const SITE_URL = "https://www.amesteticadental.uy";
export const ARGENTINA_URL = "https://www.amesteticadental.com";
export const REVIEW_URL = "https://www.thedentalreview.com";
export const PERSON_URL = "https://www.arielmerino.com";
export const WHATSAPP_NUMBER = "5491170219298";
export const WHATSAPP_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}`;
/**
 * Endpoint de postulaciones, en el sitio argentino.
 *
 * El formulario vive acá pero escribe allá: la administración de postulaciones es
 * una sola. Así la `SUPABASE_SERVICE_ROLE_KEY` no necesita existir en un segundo
 * proyecto de Vercel. El servidor etiqueta la fila como `web_uruguay` según el
 * origen de la petición, no según un campo que el navegador pueda falsear.
 */
/**
 * Ruta propia, no la argentina.
 *
 * El navegador postea a este dominio y el reenvío a Argentina lo hace el servidor
 * (ver `app/api/job-applications/route.ts`). Antes apuntaba directo a
 * `amesteticadental.com` y esa petición entre sitios la bloquean Safari, Brave y
 * los bloqueadores de publicidad: el fetch se rechazaba sin respuesta y el usuario
 * veía un error de conexión con la conexión perfecta.
 */
export const JOBS_ENDPOINT = "/api/job-applications";
export const URUGUAY_SMILE_SIMULATOR_URL = "https://www.amesteticadental.com/sonrisa?source=uy";
export const BROU_EXCHANGE_RATE_URL = "https://www.brou.com.uy/cotizaciones";

// Entidades canónicas de la marca. Se comparten con amesteticadental.com para que
// Google entienda "una marca, dos sedes" y no trate a .uy como un sitio ajeno.
export const BRAND_ID = `${ARGENTINA_URL}/#organization`;
export const AR_CLINIC_ID = `${ARGENTINA_URL}/#clinic`;
export const UY_CLINIC_ID = `${SITE_URL}/#clinic`;
export const PERSON_ID = `${PERSON_URL}/#person`;
export const WIKIDATA_BRAND = "https://www.wikidata.org/wiki/Q138862170";
export const WIKIDATA_PERSON = "https://www.wikidata.org/wiki/Q134287655";

export const ADDRESS = {
  street: "Miraflores 1445, Oficina 202",
  locality: "Montevideo",
  region: "Montevideo",
  country: "UY",
  neighborhood: "Carrasco",
  latitude: -34.8926811,
  longitude: -56.0612685,
} as const;

export const LOGO_PUBLIC_ID = "am/uy/brand/logo-am-uruguay-clinica-dental-estetica-dental-carrasco-montevideo-miraflores-1445-oficina-202.png";
export const LOGO_VERSION = "v1786512714";
export const LOGO_BASE_URL = `https://res.cloudinary.com/drctvgyqd/image/upload/${LOGO_VERSION}/${LOGO_PUBLIC_ID}`;
export const LOGO_ICON_URL = `https://res.cloudinary.com/drctvgyqd/image/upload/w_192,h_192,c_fill,q_auto,f_auto/${LOGO_VERSION}/${LOGO_PUBLIC_ID}`;
export const LOGO_APPLE_ICON_URL = `https://res.cloudinary.com/drctvgyqd/image/upload/w_180,h_180,c_fill,q_auto,f_auto/${LOGO_VERSION}/${LOGO_PUBLIC_ID}`;
export const LOGO_OG_URL = `https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_630,c_pad,b_rgb:151716,q_auto,f_auto/${LOGO_VERSION}/${LOGO_PUBLIC_ID}`;

/** Mensaje pre-cargado de WhatsApp, para atribuir el lead a la página que lo originó. */
export function whatsappFor(context: string): string {
  return `${WHATSAPP_URL}&text=${encodeURIComponent(
    `Hola, escribo desde Uruguay. Me interesa ${context} con AM Estética Dental.`,
  )}`;
}

export const clinicAssets = [
  {
    title: "Miraflores 1445",
    label: "Foto real exterior",
    src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/v1786513859/am/uy/clinica-carrasco/fachada-consultorio-am-estetica-dental-uruguay-miraflores-1445-carrasco-montevideo.webp",
    alt: "Fachada exterior de la futura clínica AM Estética Dental Uruguay en Miraflores 1445, zona Carrasco, Montevideo",
  },
  {
    title: "Edificio en Carrasco",
    label: "Foto real exterior",
    src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/v1786513860/am/uy/clinica-carrasco/exterior-edificio-clinica-dental-am-uruguay-carrasco-montevideo-oficina-202.webp",
    alt: "Exterior del edificio de la futura clínica dental AM Uruguay en Carrasco, Montevideo",
  },
  {
    title: "Tecnología y laboratorio propio",
    label: "Render del proyecto",
    src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/v1786513860/am/uy/clinica-carrasco/render-proyecto-clinica-dental-tecnologia-laboratorio-propio-am-uruguay-carrasco.webp",
    alt: "Render del proyecto de clínica dental AM Uruguay con foco en tecnología y laboratorio propio en Carrasco",
  },
  {
    title: "Recepción AM Uruguay",
    label: "Render del proyecto",
    src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/v1786513861/am/uy/clinica-carrasco/render-recepcion-clinica-dental-premium-am-estetica-dental-uruguay-montevideo.webp",
    alt: "Render de recepción premium para AM Estética Dental Uruguay en Montevideo",
  },
] as const;

export const sharedCases = [
  {
    slug: "20-carillas-ceramicas-tiempo-record-paciente-mendoza",
    title: "20 carillas cerámicas en 5 días (tiempo récord)",
    treatment: "Diseño de sonrisa 3D y carillas en disilicato de litio de 0.3 mm",
    image: "https://www.amesteticadental.com/images/casos/mendoza/caso-mendoza-antes-despues-carillas-porcelana-rostro-labios-dr-ariel-merino.webp",
  },
  {
    slug: "rehabilitacion-oral-completa-carillas-coronas-implantes",
    title: "Renovó su sonrisa completa en menos de un mes",
    treatment: "Rehabilitación oral, carillas, coronas e implantes",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/rehabilitacion-completa-sonrisa/rehabilitacion-oral-completa-antes-despues-rostro-labios-portada-carillas-coronas-implantes-dr-ariel-merino-am-estetica-dental-puerto-madero-buenos-aires.png",
  },
  {
    slug: "rehabilitacion-ceramica-ambos-maxilares-sin-cirugia-ortodoncia",
    title: "Más de 13 años de seguimiento clínico",
    treatment: "Rehabilitación cerámica de ambos maxilares",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carillas-dentales-rehabilitacion-estetica-sonrisa/01-carillas-dentales-antes-despues-retrato-am-estetica-dental-puerto-madero.png",
  },
  {
    slug: "diseno-sonrisa-plano-quebrado-carillas-ceramicas-paciente-italia-milan",
    title: "Diseño de sonrisa para una paciente de Milán",
    treatment: "Carillas cerámicas y armonía facial",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/diseno-sonrisa-plano-quebrado-carillas-ceramicas-paciente-italia-milan/diseno-sonrisa-plano-quebrado-carillas-ceramicas-antes-despues-portada-paciente-italia-milan-dr-ariel-merino-am-estetica-dental",
  },
  {
    slug: "carilla-unitaria-incisivo-central-oscurecido",
    title: "Una carilla para recuperar un incisivo central",
    treatment: "Carilla cerámica unitaria",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carilla-unitaria-incisivo-central-oscurecido/carilla-unitaria-incisivo-central-ceramica-resultado-natural-dr-ariel-merino-am-estetica-dental",
  },
  {
    slug: "20-carillas-porcelana-apinamiento-sin-ortodoncia",
    title: "20 carillas para resolver apiñamiento",
    treatment: "Carillas de porcelana y diseño de sonrisa",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carillas-sin-ortodoncia/diseno-sonrisa-carillas-labios-frontal-antes-despues-am-estetica-dental",
  },
  {
    slug: "agenesia-dental-rehabilitacion-completa-implantes-24-ceramicas",
    title: "Rehabilitación completa por agenesia dental",
    treatment: "Implantes y 24 restauraciones cerámicas",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-rostro-portada-mega-transformacion-rehabilitacion-oral-dr-ariel-merino-am-estetica-dental",
  },
  {
    slug: "diseno-sonrisa-cierre-diastemas-dientes-conoidos",
    title: "Cierre de diastemas y armonía de proporciones",
    treatment: "Diseño de sonrisa con cerámicas",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/diseno-sonrisa-diastemas/diseno-sonrisa-cierre-diastemas-antes-despues-rostro-portada-dr-ariel-merino-am-estetica-dental-puerto-madero-buenos-aires.png",
  },
  {
    slug: "carillas-resina-diseno-sonrisa-gingivectomia-laser",
    title: "Diseño de sonrisa y gingivectomía láser",
    treatment: "Resinas, encía y armonía dental",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carillas-resina/diseno-sonrisa-carillas-resina-gingivectomia-laser-antes-despues-rostro-labios-portada-dr-ariel-merino-am-estetica-dental-buenos-aires",
  },
  {
    slug: "gingivectomia-laser-micro-diseno-sonrisa-resinas",
    title: "Micro diseño de sonrisa con resinas",
    treatment: "Gingivectomía láser y resinas",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carillas-resina-caries/transformacion-extrema-caries-carillas-resina-gingivectomia-laser-antes-despues-rostro-labios-portada-dr-ariel-merino-am-estetica-dental-buenos-aires",
  },
  {
    slug: "bruxismo-desgaste-dental-rehabilitacion-carillas-ceramicas",
    title: "Rehabilitación estética de un caso de bruxismo",
    treatment: "Carillas cerámicas y recuperación funcional",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/bruxismo-carillas-ceramicas/bruxismo-desgaste-dental-antes-despues-carillas-ceramicas-labios-portada-dr-ariel-merino-am-estetica-dental-buenos-aires",
  },
  {
    slug: "gingivectomia-laser-sin-bisturi-sangrado-puntos",
    title: "Contorno gingival y diseño de sonrisa",
    treatment: "Gingivectomía láser y cerámicas",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/gingivectomia-laser-09-antes-despues-comparativa-2/01-gingivectomia-laser-09-antes-despues-comparativa.png",
  },
] as const;

export const localFaqs = [
  {
    question: "¿AM Estética Dental ya atiende en Montevideo?",
    answer: "Todavía no. Estamos preparando la sede de zona Carrasco en Miraflores 1445, Oficina 202, y vamos a comunicar la fecha de apertura apenas esté confirmada. Podés dejar tus datos en la lista de novedades para enterarte cuando abra la agenda.",
  },
  {
    question: "¿Qué distingue al método AM?",
    answer: "El método AM integra diagnóstico, planificación digital, criterio clínico, materiales indicados y laboratorio propio. Ese laboratorio es la diferencia real: permite diseñar, probar y ajustar las piezas sin los tiempos de espera habituales de un laboratorio externo.",
  },
  {
    question: "¿Qué tipo de tratamientos ofrecerá la sede de Carrasco?",
    answer: "El foco estará en estética dental, diseño de sonrisa, carillas cerámicas, implantes, rehabilitación oral y planificación digital. El alcance definitivo de cada tratamiento se comunica al abrir la agenda y siempre depende de una evaluación clínica individual.",
  },
  {
    question: "¿Las carillas requieren preparación dental?",
    answer: "Cada caso se planifica de forma individual. Trabajamos con un enfoque mínimamente invasivo y con la menor preparación compatible con un resultado estable y natural; en la mayoría de los casos es necesaria una preparación mínima del esmalte.",
  },
  {
    question: "¿Cómo me entero de la apertura y de la agenda?",
    answer: "Podés dejar tus datos en la lista de novedades. Te escribiremos cuando haya fecha de apertura, información de agenda y novedades verificadas de la nueva sede.",
  },
  {
    question: "¿En qué moneda se expresa la inversión?",
    answer: "Siempre en dólares estadounidenses. El simulador de financiación muestra además el equivalente en pesos uruguayos usando la cotización vendedora del Banco República, para que puedas dimensionar la inversión en tu moneda.",
  },
];

// La carpeta de Cloudinary NO va acá sino dentro de `TreatmentVideo.id`: los
// videos de tratamiento viven en carpetas distintas (`implantes-dentales-am`,
// `bruxismo`, …) y fijar una sola acá obligaba a duplicar el archivo para
// reusarlo desde otra página.
export const VIDEO_BASE = "https://res.cloudinary.com/drctvgyqd/video/upload/q_auto:eco,f_auto";
export const VIDEO_POSTER_BASE = "https://res.cloudinary.com/drctvgyqd/video/upload/so_0,w_1000,q_auto,f_jpg";

/** Video en loop del hero. Mismos assets que ya usa la sede argentina. */
export type TreatmentVideo = {
  /** Ruta en Cloudinary incluyendo carpeta, p. ej. `bruxismo/placa-...`. */
  id: string;
  badge: string;
  caption: string;
  alt: string;
  /** Segundos de duración, para el schema VideoObject. */
  duration: number;
};

/** Caso real usado como prueba visual dentro de una página de tratamiento. */
export type TreatmentCase = {
  slug: string;
  image: string;
  alt: string;
  caption: string;
};

export type TreatmentPage = {
  /** H1 de la página. */
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  /** Bajada del hero. */
  lead: string;
  /** Resumen corto para la grilla del home. */
  intro: string;
  sections: { heading: string; body: string[]; image?: { src: string; alt: string; caption: string } }[];
  bullets?: { label: string; text: string }[];
  investment?: { label: string; value: string; note: string }[];
  faqs: { question: string; answer: string; id?: string; related?: { href: string; label: string } }[];
  /** Video en loop junto al hero. */
  video?: TreatmentVideo;
  /** Casos reales que ilustran el tratamiento. Enlazan al detalle en el sitio argentino. */
  cases?: TreatmentCase[];
  /** Página equivalente en amesteticadental.com — genera el hreflang es-AR ↔ es-UY. */
  arCounterpart?: string;
  /** Etiqueta del enlace hacia esa página argentina. */
  arLabel?: string;
  related: string[];
  whatsappContext: string;
};

export const treatmentPages: Record<string, TreatmentPage> = {
  "carillas-dentales-montevideo": {
    title: "Carillas dentales en Montevideo",
    metaTitle: "Carillas dentales en Montevideo | AM Estética Dental",
    metaDescription:
      "Carillas cerámicas con criterio clínico y laboratorio propio. AM Estética Dental prepara su sede en zona Carrasco, Montevideo.",
    eyebrow: "Próxima sede en zona Carrasco",
    lead: "AM Estética Dental prepara en Carrasco una propuesta centrada en carillas cerámicas diseñadas para integrarse a la expresión, las proporciones faciales y la función de cada paciente.",
    intro:
      "Carillas cerámicas diseñadas para integrarse a la expresión, las proporciones faciales y la función de cada paciente.",
    sections: [
      {
        heading: "Qué resuelve una carilla bien indicada",
        body: [
          "Una carilla es una lámina cerámica adherida a la cara visible del diente. Bien indicada, corrige color, forma, proporción, pequeñas rotaciones y desgastes del borde incisal sin recurrir a tratamientos más invasivos.",
          "No es la respuesta a todo. Cuando hay enfermedad de encías activa, caries extensas, una mordida descompensada o una posición dentaria que excede lo que la cerámica puede disimular, primero se resuelve eso. Indicar una carilla sobre un problema no tratado es la forma más rápida de perder el resultado.",
        ],
      },
      {
        heading: "Por qué el laboratorio propio cambia los tiempos",
        body: [
          "En el circuito habitual, la clínica envía el caso a un laboratorio externo, espera, recibe, prueba, devuelve y vuelve a esperar. Cada ida y vuelta suma semanas.",
          "AM trabaja con laboratorio propio: el técnico ve el caso, participa de la prueba y ajusta en el momento. Esa integración es la que permite concentrar el tratamiento en pocos días de trabajo clínico en lugar de estirarlo por meses. Para un paciente uruguayo que viaja, esa diferencia es la que hace viable el tratamiento.",
        ],
      },
      {
        heading: "Preparación mínima, dicha con precisión",
        body: [
          "En la enorme mayoría de los casos hace falta una preparación mínima del esmalte para que la carilla asiente bien, respete el perfil de emergencia y no quede sobrecontorneada. Es una reducción del orden de décimas de milímetro, muy por debajo del espesor total del esmalte.",
          "Prometer cero desgaste sería más fácil de vender y menos honesto. El compromiso real de AM es otro: la menor preparación compatible con un resultado estable, decidida sobre el diagnóstico de cada caso y no sobre un eslogan.",
        ],
      },
      {
        heading: "Carillas de resina impresas en 3D",
        body: [
          "La futura sede de Carrasco incorporará la impresión 3D de carillas de resina para casos seleccionados. El equipo de AM ya documentó en Buenos Aires un diseño de sonrisa con ocho láminas de entre 0,1 y 0,2 mm, planificadas junto al paciente.",
          "El material y la preparación necesaria se definen después de evaluar los dientes y la mordida. En la página de impresión 3D podés ver cómo se trabajó ese caso y qué tecnología llegará a Montevideo.",
        ],
      },
    ],
    bullets: [
      { label: "Material", text: "Cerámica de laboratorio, seleccionada según el caso y el color de base del diente." },
      { label: "Planificación", text: "Diseño digital previo para acordar forma, proporción y expresión antes de tocar un diente." },
      { label: "Preparación", text: "Mínimamente invasiva; el grado exacto se define recién después de evaluar el caso." },
      { label: "Sede", text: "Zona Carrasco, Montevideo. Apertura a confirmar." },
    ],
    faqs: [
      {
        question: "¿Cuántas piezas necesito?",
        answer:
          "Depende de cuánto se ve al sonreír y de dónde está el problema. Muchos casos se resuelven con 8 a 10 piezas superiores; otros requieren tratar también el maxilar inferior para que el conjunto se vea coherente. Se define con el diseño digital, no antes.",
      },
      {
        question: "¿Cuánto duran las carillas cerámicas?",
        answer:
          "Con una indicación correcta, buena higiene y control del bruxismo, las cerámicas tienen un horizonte de vida largo. AM documenta casos con más de trece años de seguimiento clínico. Lo que acorta la vida útil casi siempre no es el material: es una parafunción no controlada o una indicación forzada.",
      },
      {
        question: "¿Puedo hacerlo si vivo en Montevideo?",
        answer:
          "La sede de Carrasco está en preparación y todavía no tiene agenda abierta. Dejá tus datos y te escribimos apenas haya fecha confirmada: vas a ser de los primeros en poder reservar.",
      },
    ],
    cases: [
      {
        slug: "20-carillas-porcelana-apinamiento-sin-ortodoncia",
        image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carillas-sin-ortodoncia/diseno-sonrisa-carillas-labios-frontal-antes-despues-am-estetica-dental",
        alt: "Antes y después de 20 carillas de porcelana que resolvieron un apiñamiento sin ortodoncia",
        caption: "20 carillas para resolver un apiñamiento",
      },
      {
        slug: "carilla-unitaria-incisivo-central-oscurecido",
        image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carilla-unitaria-incisivo-central-oscurecido/carilla-unitaria-incisivo-central-ceramica-resultado-natural-dr-ariel-merino-am-estetica-dental",
        alt: "Antes y después de una carilla cerámica unitaria en un incisivo central oscurecido",
        caption: "Una sola pieza, integrada a las vecinas",
      },
      {
        slug: "rehabilitacion-ceramica-ambos-maxilares-sin-cirugia-ortodoncia",
        image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carillas-dentales-rehabilitacion-estetica-sonrisa/01-carillas-dentales-antes-despues-retrato-am-estetica-dental-puerto-madero.png",
        alt: "Antes y después de una rehabilitación cerámica con más de 13 años de seguimiento clínico",
        caption: "Más de 13 años de seguimiento",
      },
    ],
    arCounterpart: "/carillas-dentales",
    arLabel: "Ver la página completa de carillas dentales de la sede argentina",
    related: ["carillas-de-resina-impresas-3d-montevideo", "carillas-de-porcelana-montevideo", "diseno-de-sonrisa-montevideo", "precio-carillas-dentales-montevideo"],
    whatsappContext: "hacerme carillas dentales",
  },

  "carillas-de-resina-impresas-3d-montevideo": {
    title: "Carillas de resina impresas en 3D en Montevideo",
    metaTitle: "Carillas de resina impresas en 3D en Montevideo | AM",
    metaDescription:
      "La futura sede de AM en Carrasco incorporará carillas de resina impresas en 3D. Conocé el caso de ocho carillas realizado en Buenos Aires.",
    eyebrow: "Tecnología para la futura sede de Carrasco",
    lead: "Cuando abra AM Estética Dental en Carrasco, incorporaremos la planificación digital de sonrisa y la impresión 3D de carillas de resina para casos seleccionados.",
    intro: "El diseño de sonrisa en pantalla y las carillas de resina impresas en 3D formarán parte de la propuesta de AM en Carrasco.",
    sections: [
      {
        heading: "Diseñar la sonrisa con el paciente",
        body: [
          "Antes de fabricar las carillas, el equipo puede mostrar una propuesta en pantalla y conversar con el paciente sobre la forma y las proporciones. Esa revisión permite incorporar sus preferencias al plan clínico.",
          "La impresión fabrica las piezas en resina a partir del diseño. La evaluación del esmalte, la mordida y el espacio disponible determina si la técnica es adecuada y qué preparación hace falta.",
        ],
      },
      {
        heading: "Qué muestra el caso de Buenos Aires",
        body: [
          "El equipo de Puerto Madero documentó un diseño de sonrisa con ocho carillas de resina impresas en 3D. Las láminas medían entre 0,1 y 0,2 mm, y el diseño buscó preservar la mayor cantidad posible de esmalte.",
          "El trabajo se completó en tres a cuatro días en ese caso. La documentación enlazada muestra la planificación, el antes y después y el resultado en boca.",
        ],
      },
      {
        heading: "Cuándo llega la tecnología a Carrasco",
        body: [
          "La sede de Miraflores 1445 está en preparación. El proyecto integra la planificación digital con el laboratorio propio para que el equipo clínico y el técnico puedan revisar el diseño en conjunto.",
        ],
        image: {
          src: clinicAssets[2].src,
          alt: clinicAssets[2].alt,
          caption: "Render del proyecto de la futura clínica AM en Carrasco.",
        },
      },
    ],
    cases: [
      {
        slug: "sonrisa-disenada-transformacion-con-8-carillas-ceramicas",
        image: "https://res.cloudinary.com/drctvgyqd/image/upload/w_1000,c_limit,q_auto,f_auto/v1797466230/casos/sonrisa-disenada-transformacion-con-8-carillas-ceramicas/01-01-resultado-final-de-la-sonrisa-tras-el-tratamiento-con-8-carillas-ceramicas-resul-jpg.jpg",
        alt: "Modelo digital con soportes de impresión y resultado en boca de ocho carillas de resina",
        caption: "Ocho carillas de resina impresas en 3D en Puerto Madero",
      },
    ],
    faqs: [
      {
        question: "¿La técnica ya está disponible en Carrasco?",
        answer: "La sede sigue en preparación y la fecha de apertura está por confirmarse. El caso de esta página se realizó en AM Buenos Aires.",
      },
      {
        question: "¿Siempre se puede usar una carilla de 0,1 a 0,2 mm?",
        answer: "Ese fue el espesor de las láminas en el caso documentado. El material, el espesor y la preparación se deciden después de una evaluación individual.",
      },
    ],
    related: ["clinica-dental-carrasco", "diseno-de-sonrisa-montevideo", "carillas-dentales-montevideo"],
    whatsappContext: "recibir novedades sobre las carillas impresas en 3D y la apertura de la sede de Carrasco",
  },

  "diseno-de-sonrisa-montevideo": {
    title: "Diseño de sonrisa en Montevideo",
    metaTitle: "Diseño de sonrisa en Montevideo | AM Estética Dental",
    metaDescription:
      "Diseño de sonrisa con planificación digital y criterio clínico. AM Estética Dental prepara su sede en zona Carrasco, Montevideo.",
    eyebrow: "Estética dental en Carrasco",
    lead: "Una sonrisa natural no se resuelve con una fórmula. Se estudian proporciones, color, textura, función y la manera en que cada persona se expresa.",
    intro:
      "Proporciones, color, textura y función estudiados en conjunto para que el resultado se lea natural.",
    sections: [
      {
        heading: "Diseñar antes de tratar",
        body: [
          "El diseño de sonrisa no es un tratamiento: es la etapa en la que se decide qué tratamiento corresponde. Se estudian las proporciones del rostro, la línea de los labios al hablar y al sonreír, la posición del borde incisal, el corredor bucal y la relación entre dientes y encía.",
          "Recién con eso sobre la mesa se define si el caso se resuelve con cerámicas, con resinas, con una corrección de la encía, con ortodoncia previa o con una combinación. Empezar por el material y no por el diagnóstico es lo que produce esas sonrisas que se notan desde lejos.",
        ],
      },
      {
        heading: "Planificación visible, decisiones conversadas",
        body: [
          "El diseño digital permite ver una propuesta antes de iniciar el tratamiento. No es una promesa de resultado exacto: es una herramienta para discutir forma, largo y proporción con el paciente y llegar a un acuerdo sobre qué se busca.",
          "Esa conversación previa es la que evita el escenario más frustrante de la estética dental: un trabajo técnicamente correcto que no era el que la persona tenía en la cabeza.",
        ],
      },
      {
        heading: "Natural no es un filtro",
        body: [
          "Una sonrisa natural tiene asimetrías, textura superficial, translucidez variable en los bordes y un color que dialoga con la piel y los ojos. Una sonrisa artificial es la que borra todo eso: dientes iguales, planos, opacos y de un blanco que no existe en la naturaleza.",
          "El objetivo del método AM es que el resultado no se lea como un trabajo dental. Que se lea como la sonrisa de esa persona, mejor resuelta.",
        ],
      },
    ],
    bullets: [
      { label: "Etapa 1", text: "Diagnóstico facial, dentario y funcional. Registro fotográfico y de mordida." },
      { label: "Etapa 2", text: "Diseño digital y conversación de la propuesta con el paciente." },
      { label: "Etapa 3", text: "Prueba en boca antes de la versión definitiva." },
      { label: "Etapa 4", text: "Ejecución con laboratorio propio y controles de seguimiento." },
    ],
    faqs: [
      {
        id: "un-solo-incisivo",
        related: {
          href: "https://www.thedentalreview.com/casos/incisivo-central-biocopia-3d",
          label: "Ver el caso con fotos en The Dental Review",
        },
        question: "¿Qué se evalúa si quiero cambiar solo un diente de adelante?",
        answer:
          "Primero se evalúan el estado del diente, el color y el espacio disponible. La mordida también importa para decidir el diseño. Si el otro incisivo sirve como referencia, su forma puede copiarse digitalmente y usarse como punto de partida. El caso del Dr. Ariel Merino muestra cómo se aplicó esa técnica para diseñar una sola pieza.",
      },
      {
        question: "Si viajo desde Uruguay y tengo que tratarme la encía, ¿cuándo se hacen las carillas?",
        answer:
          "Si la evaluación indica que conviene remodelar la encía antes de colocar carillas, organizamos el plan por etapas. Primero se trata la encía y se controla su evolución. En general, se prevén entre dos y cuatro semanas para revisar la estabilidad del nuevo contorno antes de avanzar con el escaneo definitivo o el cementado. Las fechas se ajustan a ese control. Si estás organizando un viaje a Buenos Aires, conviene confirmar con el equipo en qué etapa corresponde cada visita antes de reservar.",
      },
      {
        question: "¿El diseño digital garantiza el resultado final?",
        answer:
          "No, y ninguna clínica seria debería decir que sí. El diseño digital es una guía de trabajo y una herramienta de comunicación muy precisa, pero el resultado depende de variables clínicas reales: el tejido, la mordida, la respuesta de la encía y la biología de cada paciente.",
      },
      {
        question: "¿Cuánto tiempo lleva un diseño de sonrisa completo?",
        answer:
          "El diagnóstico y el diseño llevan lo suyo porque se hacen bien. La ejecución clínica, en cambio, se concentra: el laboratorio propio permite resolver en pocos días lo que en un circuito con laboratorio externo se estira semanas o meses.",
      },
      {
        question: "¿Se puede hacer sin ortodoncia previa?",
        answer:
          "En muchos casos sí, y AM tiene casos documentados de apiñamientos resueltos con cerámicas. En otros, la posición dentaria excede lo que la cerámica puede compensar sin desgastar de más, y entonces corresponde ortodoncia primero. Es una decisión de diagnóstico, no de preferencia.",
      },
    ],
    cases: [
      {
        slug: "diseno-sonrisa-cierre-diastemas-dientes-conoidos",
        image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/diseno-sonrisa-diastemas/diseno-sonrisa-cierre-diastemas-antes-despues-rostro-portada-dr-ariel-merino-am-estetica-dental-puerto-madero-buenos-aires.png",
        alt: "Antes y después de un diseño de sonrisa con cierre de diastemas y corrección de dientes conoides",
        caption: "Cierre de diastemas y proporciones",
      },
      {
        slug: "diseno-sonrisa-plano-quebrado-carillas-ceramicas-paciente-italia-milan",
        image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/diseno-sonrisa-plano-quebrado-carillas-ceramicas-paciente-italia-milan/diseno-sonrisa-plano-quebrado-carillas-ceramicas-antes-despues-portada-paciente-italia-milan-dr-ariel-merino-am-estetica-dental",
        alt: "Antes y después del diseño de sonrisa de una paciente llegada desde Milán",
        caption: "Paciente de Milán, plano quebrado",
      },
      {
        slug: "gingivectomia-laser-micro-diseno-sonrisa-resinas",
        image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carillas-resina-caries/transformacion-extrema-caries-carillas-resina-gingivectomia-laser-antes-despues-rostro-labios-portada-dr-ariel-merino-am-estetica-dental-buenos-aires",
        alt: "Antes y después de un micro diseño de sonrisa con resinas y gingivectomía láser",
        caption: "Micro diseño con resinas y encía",
      },
    ],
    arCounterpart: "/diseno-de-sonrisa",
    arLabel: "Ver la página completa de diseño de sonrisa de la sede argentina",
    related: ["carillas-dentales-montevideo", "estetica-dental-montevideo", "precio-carillas-dentales-montevideo"],
    whatsappContext: "un diseño de sonrisa",
  },

  "estetica-dental-montevideo": {
    title: "Estética dental en Montevideo",
    metaTitle: "Estética dental en Montevideo | AM Estética Dental",
    metaDescription:
      "Estética dental con criterio clínico, materiales indicados y laboratorio propio. Próxima sede de AM Estética Dental en zona Carrasco, Montevideo.",
    eyebrow: "Próxima apertura · Carrasco",
    lead: "La estética dental de alto nivel se apoya en criterio clínico, materiales indicados y una mirada que evita resultados genéricos.",
    intro:
      "Criterio clínico, materiales indicados y una mirada que evita resultados genéricos.",
    sections: [
      {
        heading: "Qué abarca la estética dental",
        body: [
          "Estética dental es un paraguas, no un tratamiento. Incluye carillas cerámicas y de resina, blanqueamiento, corrección del contorno de la encía, coronas, alineadores, implantes en zona visible y rehabilitación completa cuando el desgaste comprometió la mordida.",
          "Lo que define la calidad del resultado no es cuál de esas técnicas se usa, sino si la elegida era la que correspondía. La mayor parte de los resultados que envejecen mal no son fallas de ejecución: son fallas de indicación.",
        ],
      },
      {
        heading: "Estética y función no se separan",
        body: [
          "Una sonrisa que se ve bien pero funciona mal no dura. El desgaste por bruxismo, una mordida cruzada o una guía anterior mal resuelta terminan por fracturar cerámicas, irritar encías o generar sensibilidad.",
          "Por eso el diagnóstico de AM parte de la función: cómo cierra, cómo desliza, dónde apoya. Sobre esa base se decide la estética, y no al revés.",
        ],
      },
      {
        heading: "El estándar que llega a Carrasco",
        body: [
          "La futura sede de Montevideo no parte de cero. Parte de un sistema clínico ya probado en Buenos Aires: diagnóstico, planificación digital, laboratorio propio, ejecución concentrada y seguimiento documentado.",
          "El portfolio de casos publicado es la mejor forma de evaluarlo antes de que abra la agenda uruguaya.",
        ],
      },
    ],
    bullets: [
      { label: "Carillas", text: "Cerámica y resina, según indicación, expectativa y presupuesto." },
      { label: "Encía", text: "Corrección de contorno gingival con láser cuando la proporción lo requiere." },
      { label: "Función", text: "Diagnóstico de mordida y bruxismo antes de cualquier decisión estética." },
      { label: "Rehabilitación", text: "Casos complejos con desgaste avanzado, coronas e implantes." },
    ],
    faqs: [
      {
        question: "¿Por dónde empieza un tratamiento estético?",
        answer:
          "Por el diagnóstico. Fotos, registro de mordida, evaluación de encías y de la salud general de la boca. Cualquier propuesta estética hecha sin ese paso previo es una cotización, no un plan de tratamiento.",
      },
      {
        question: "¿Resina o cerámica?",
        answer:
          "La resina es más económica y reversible, y es una gran opción en casos acotados o como etapa intermedia. La cerámica mantiene mejor el color, la textura y el brillo en el tiempo. La elección depende del caso, del horizonte esperado y de lo que la persona busca.",
      },
      {
        question: "¿Se puede reservar turno antes de la apertura?",
        answer:
          "Todavía no hay agenda abierta. Quienes dejen sus datos en la lista de novedades van a recibir primero la fecha de apertura y la información para reservar.",
      },
    ],
    cases: [
      {
        slug: "carillas-resina-diseno-sonrisa-gingivectomia-laser",
        image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carillas-resina/diseno-sonrisa-carillas-resina-gingivectomia-laser-antes-despues-rostro-labios-portada-dr-ariel-merino-am-estetica-dental-buenos-aires",
        alt: "Antes y después de un diseño de sonrisa con resinas y gingivectomía láser",
        caption: "Resinas, encía y armonía dental",
      },
      {
        slug: "gingivectomia-laser-sin-bisturi-sangrado-puntos",
        image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/gingivectomia-laser-09-antes-despues-comparativa-2/01-gingivectomia-laser-09-antes-despues-comparativa.png",
        alt: "Antes y después de un contorneado gingival con láser, sin bisturí ni puntos",
        caption: "Contorno gingival con láser",
      },
    ],
    arCounterpart: "/estetica-dental",
    arLabel: "Ver la página completa de estética dental de la sede argentina",
    related: ["diseno-de-sonrisa-montevideo", "carillas-dentales-montevideo", "implantes-dentales-montevideo"],
    whatsappContext: "un tratamiento de estética dental",
  },

  "carillas-de-porcelana-montevideo": {
    title: "Carillas de porcelana en Montevideo",
    metaTitle: "Carillas de porcelana en Montevideo | AM Uruguay",
    metaDescription:
      "Carillas de porcelana con laboratorio propio y planificación digital. Próxima sede de AM Estética Dental en Carrasco, Montevideo.",
    eyebrow: "Planificación clínica individual",
    lead: "Las carillas de porcelana permiten corregir forma, color, proporción y pequeñas asimetrías cuando están correctamente indicadas.",
    intro:
      "Corregir forma, color, proporción y asimetrías con el material que mejor sostiene el resultado en el tiempo.",
    sections: [
      {
        heading: "Por qué la porcelana envejece distinto",
        body: [
          "La porcelana no absorbe pigmentos. A los cinco años, una cerámica bien hecha conserva el color y el brillo con el que salió; una resina, por buena que sea, empieza a tomar tinción del café, el vino y el tabaco, y pierde pulido superficial.",
          "Esa estabilidad es la razón principal por la que la cerámica cuesta más. No es un tema de marca: es un tema de cuántos años el resultado se sigue viendo como el primer día.",
        ],
      },
      {
        heading: "Cerámica no es una sola cosa",
        body: [
          "Disilicato de litio, feldespática estratificada, zirconio: cada material tiene una translucidez, una resistencia y una indicación distinta. Una feldespática estratificada a mano puede dar una naturalidad superior en un caso de poco espesor; un disilicato resiste mejor en un paciente con antecedentes de bruxismo.",
          "Elegir el material es parte del diagnóstico. Un laboratorio propio permite tomar esa decisión con el técnico presente, viendo el caso, y no delegarla en una orden de trabajo.",
        ],
      },
      {
        heading: "El límite honesto de la técnica",
        body: [
          "Una carilla de porcelana no corrige una maloclusión, no resuelve una enfermedad periodontal y no reemplaza un tratamiento de ortodoncia cuando la posición dentaria está muy comprometida.",
          "Cuando se la fuerza a hacerlo, el costo aparece después: desgaste excesivo para ganar espacio, márgenes que irritan la encía o fracturas tempranas. La indicación correcta es la parte más barata del tratamiento y la que más lo protege.",
        ],
      },
    ],
    bullets: [
      { label: "Estabilidad de color", text: "La porcelana no se tiñe; mantiene color y brillo a largo plazo." },
      { label: "Materiales", text: "Disilicato, feldespática estratificada o zirconio, según indicación." },
      { label: "Laboratorio propio", text: "El técnico participa de la prueba; los ajustes se hacen en el momento." },
      { label: "Contraindicaciones", text: "Se resuelven encías, caries y función antes de indicar cerámica." },
    ],
    faqs: [
      {
        question: "¿Cuál es la diferencia real con las carillas de resina?",
        answer:
          "La resina se hace directamente en boca en una o pocas sesiones, cuesta menos y es reversible, pero se tiñe y pierde brillo con los años. La porcelana se fabrica en laboratorio, exige una preparación mínima y mantiene color, textura y brillo mucho más tiempo.",
      },
      {
        question: "¿Se pueden hacer sin tocar el diente?",
        answer:
          "En la gran mayoría de los casos, no. Hace falta una preparación mínima del esmalte, de décimas de milímetro, para que la carilla asiente correctamente y no quede voluminosa. Quien promete cero desgaste como regla está simplificando algo que no es simple.",
      },
      {
        question: "¿Qué pasa si tengo bruxismo?",
        answer:
          "No es una contraindicación absoluta, pero cambia el plan: se evalúa la función, se elige un material más resistente y se indica una placa de protección nocturna. Hacer cerámicas sobre un bruxismo no controlado es la vía más directa a una fractura.",
      },
    ],
    cases: [
      {
        slug: "bruxismo-desgaste-dental-rehabilitacion-carillas-ceramicas",
        image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/bruxismo-carillas-ceramicas/bruxismo-desgaste-dental-antes-despues-carillas-ceramicas-labios-portada-dr-ariel-merino-am-estetica-dental-buenos-aires",
        alt: "Antes y después de una rehabilitación con carillas cerámicas en un caso de bruxismo",
        caption: "Bruxismo con desgaste avanzado",
      },
      {
        slug: "20-carillas-porcelana-apinamiento-sin-ortodoncia",
        image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carillas-sin-ortodoncia/diseno-sonrisa-carillas-labios-frontal-antes-despues-am-estetica-dental",
        alt: "Antes y después de 20 carillas de porcelana",
        caption: "20 piezas de porcelana",
      },
    ],
    arCounterpart: "/dientes-de-porcelana-carillas-precio",
    arLabel: "Ver la página completa de carillas de porcelana de la sede argentina",
    related: ["carillas-dentales-montevideo", "precio-carillas-dentales-montevideo", "diseno-de-sonrisa-montevideo"],
    whatsappContext: "carillas de porcelana",
  },

  "implantes-dentales-montevideo": {
    title: "Implantes dentales en Montevideo",
    metaTitle: "Implantes dentales en Montevideo | AM Estética Dental",
    metaDescription:
      "Implantes dentales con planificación digital y corona cerámica de laboratorio propio. Próxima sede de AM Estética Dental en Carrasco, Montevideo.",
    eyebrow: "Rehabilitación · Carrasco",
    lead: "Un implante reemplaza la raíz de un diente perdido. Lo que define el resultado no es el tornillo: es la planificación de dónde va y qué corona lo va a acompañar.",
    intro:
      "Reemplazo de piezas perdidas con planificación digital y corona cerámica de laboratorio propio.",
    sections: [
      {
        heading: "Tres piezas, no una",
        body: [
          "Un implante son tres componentes: el tornillo de titanio que se integra al hueso, el pilar que lo conecta y la corona cerámica que es lo único que se ve. La conversación suele girar alrededor de la marca del tornillo, pero la diferencia estética la hace la corona y el perfil de emergencia con el que sale de la encía.",
          "Por eso AM planifica el implante desde la corona hacia atrás: primero se define dónde tiene que estar el diente, y recién después dónde va el tornillo para que eso sea posible.",
        ],
      },
      {
        heading: "El tiempo de la biología no se acelera",
        body: [
          "La oseointegración —el proceso por el que el hueso se une al titanio— lleva sus meses y no hay laboratorio propio que lo acorte. Es importante decirlo con claridad: en implantes, la velocidad tiene un límite biológico.",
          "Lo que sí se puede concentrar es todo lo demás: el diagnóstico, la cirugía, la provisionalización y la fase protésica final. Ahí el laboratorio propio vuelve a marcar la diferencia para un paciente que viaja desde Uruguay.",
        ],
      },
      {
        heading: "Zona estética: el caso difícil",
        body: [
          "Un implante en un molar es un problema funcional. Un implante en un incisivo central es un problema estético de altísima exigencia: hay que reproducir el contorno de la encía, la papila entre dientes y una translucidez que dialogue con el diente vecino natural.",
          "Son los casos donde la planificación digital y el trabajo con el técnico presente dejan de ser un lujo y pasan a ser la condición del resultado.",
        ],
      },
    ],
    bullets: [
      { label: "Tornillo", text: "Titanio de sistemas de primera línea, con trazabilidad." },
      { label: "Corona", text: "Cerámica de laboratorio propio, diseñada para el caso." },
      { label: "Planificación", text: "Digital, desde la corona hacia la posición del implante." },
      { label: "Plazos", text: "La oseointegración lleva meses; las demás fases se concentran." },
    ],
    faqs: [
      {
        question: "¿Duele colocar un implante?",
        answer:
          "La cirugía se hace con anestesia local y en general resulta menos molesta de lo que la gente anticipa. El posoperatorio habitual es de unos días de inflamación manejable con la medicación indicada.",
      },
      {
        question: "¿Cuánto dura un implante?",
        answer:
          "El titanio integrado al hueso tiene un horizonte muy largo. Lo que sí requiere control y eventual recambio en el tiempo es la corona. La mayor amenaza a largo plazo no es el material: es la periimplantitis por falta de higiene y de controles.",
      },
      {
        question: "¿Puedo hacerlo viajando desde Montevideo?",
        answer:
          "Sí, y es un caso frecuente. Se organiza en etapas para que coincidan con la biología del proceso y se reduzca al mínimo la cantidad de viajes. La evaluación inicial y el seguimiento entre etapas se pueden hacer a distancia.",
      },
    ],
    video: {
      id: "implantes-dentales-am/implante-dental-neodent-grupo-straumann-3d-wireframe-am-estetica-dental-buenos-aires",
      badge: "Grupo Straumann · Tecnología 3D",
      caption: "Geometría y superficie de un implante Neodent® del Grupo Straumann®.",
      alt: "Animación 3D de un implante dental Neodent del Grupo Straumann utilizado por AM Estética Dental",
      duration: 8,
    },
    cases: [
      {
        slug: "agenesia-dental-rehabilitacion-completa-implantes-24-ceramicas",
        image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-rostro-portada-mega-transformacion-rehabilitacion-oral-dr-ariel-merino-am-estetica-dental",
        alt: "Antes y después de una rehabilitación completa con implantes y 24 restauraciones cerámicas",
        caption: "Agenesia dental resuelta con implantes y 24 cerámicas",
      },
      {
        slug: "rehabilitacion-oral-completa-carillas-coronas-implantes",
        image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/rehabilitacion-completa-sonrisa/rehabilitacion-oral-completa-antes-despues-rostro-labios-portada-carillas-coronas-implantes-dr-ariel-merino-am-estetica-dental-puerto-madero-buenos-aires.png",
        alt: "Antes y después de una rehabilitación oral completa con carillas, coronas e implantes",
        caption: "Rehabilitación completa en menos de un mes",
      },
    ],
    arCounterpart: "/implantes-dentales-buenos-aires",
    arLabel: "Ver la página completa de implantes dentales de la sede argentina",
    related: ["estetica-dental-montevideo", "diseno-de-sonrisa-montevideo", "carillas-dentales-montevideo"],
    whatsappContext: "implantes dentales",
  },

  "bruxismo-botox-placa-montevideo": {
    title: "Tratamiento del bruxismo en Montevideo",
    metaTitle: "Bruxismo: placa y toxina botulínica en Montevideo | AM",
    metaDescription:
      "Bruxismo tratado con placa de descarga y toxina botulínica en masetero y temporal, aplicada por odontólogos. Próxima sede en Carrasco.",
    eyebrow: "Próxima sede en zona Carrasco",
    lead: "A la noche el sistema nervioso baja la persiana, pero la musculatura sigue trabajando contra tus propios dientes. El tratamiento tiene dos pilares, y ninguno reemplaza al otro.",
    intro:
      "Los dos pilares del tratamiento del bruxismo: la placa que protege y guía el movimiento mandibular, y la toxina que le baja la fuerza al músculo.",
    sections: [
      {
        heading: "Por qué el bruxismo es un problema silencioso",
        body: [
          "El bruxismo no duele al principio, y ese es todo el problema. No hay un día en que uno se dé cuenta de que empezó: es un desgaste de décimas de milímetro por año que sólo se vuelve visible cuando ya cambió la forma de los dientes.",
          "Y no se queda en el esmalte. La misma fuerza que lima los bordes carga la articulación de la mandíbula, tensiona los músculos del cuello y se traduce en dolores de cabeza que muchos pacientes arrastran durante años sin haberlos conectado nunca con la boca.",
        ],
      },
      {
        heading: "La placa, que no es la placa que todos conocen",
        body: [
          "Cuando se dice «placa», casi todo el mundo piensa en el plástico fino y transparente que dan al terminar la ortodoncia. Eso es un contenedor: sirve para que los dientes no se muevan de lugar. No tiene nada que ver con esto.",
          "La placa de descarga es gruesa, rígida y está tallada para guiar por dónde se mueve la mandíbula. No es una barrera pasiva entre dos hileras de dientes: es una superficie diseñada para que, cuando el músculo empuje de noche, la mandíbula se deslice por donde corresponde. Se diseña sobre un escaneo 3D de la boca y se calibra en consultorio hasta que el contacto es parejo — el paso que más se saltea y el que define si el paciente va a poder dormir con ella.",
        ],
      },
      {
        heading: "La toxina botulínica, y por qué la aplica un odontólogo",
        body: [
          "Se aplica en los dos músculos que cierran la mandíbula: el masetero, entre el pómulo y el ángulo del maxilar, y el temporal, el abanico que va sobre la sien y que casi nadie asocia con la mordida. La toxina recorta los picos de fuerza involuntaria, que son los que rompen, sin comprometer la masticación.",
          "No es el mismo tratamiento que la toxina estética. Es la misma molécula, pero ahí se trabaja sobre músculos de la expresión, superficiales y pequeños; acá sobre músculos masticatorios, profundos y potentes. Cambian el punto, la profundidad y la dosis.",
          "Y hay algo de fondo que define quién debería hacerlo: el bruxismo no se resuelve mirando el músculo solo. Hay que ver cómo encajan los dientes, por dónde se mueve la mandíbula y cómo está la articulación. Bajarle la fuerza al músculo sin haber evaluado la oclusión es medio diagnóstico. Sin criticar a nadie: el terreno es la boca, y el profesional formado en ese terreno es el odontólogo.",
        ],
      },
      {
        heading: "Por qué los dos juntos y no uno solo",
        body: [
          "Porque atacan cosas distintas. La placa se ocupa del dónde: separa los dientes, absorbe el contacto y ordena por dónde se desliza la mandíbula, pero no reduce la fuerza que hace el músculo. La toxina se ocupa del cuánto: baja la intensidad, pero no separa los dientes ni corrige el movimiento.",
          "Escudo y volumen. Es la combinación la que cambia el pronóstico, no cada pieza por separado.",
        ],
      },
      {
        heading: "Lo que casi nadie cuenta: el sueño",
        body: [
          "Apretar los dientes de noche no es un evento silencioso para el cuerpo. Cada episodio de contracción viene acompañado de una microactivación: el sueño se aligera un instante, aunque uno no llegue a despertarse ni se acuerde al otro día. Multiplicado por decenas de veces por noche, durante años, el resultado es gente que duerme ocho horas y se levanta como si hubiera dormido cinco.",
          "No se puede afirmar que una placa o la toxina hagan vivir más años: eso no está demostrado. Lo que sí está bien establecido es que el descanso profundo es de lo más reparador que tiene el organismo, y que un bruxismo controlado interrumpe menos ese descanso.",
        ],
      },
    ],
    bullets: [
      { label: "Placa", text: "Rígida, con guías de desoclusión, diseñada sobre escaneo 3D y calibrada en boca." },
      { label: "Toxina", text: "En masetero y temporal. Efecto de unos tres meses; el esquema se planifica caso por caso." },
      { label: "Quién la aplica", text: "Odontólogos matriculados, no personal sin formación en anatomía masticatoria." },
      { label: "Límite", text: "Frena el daño que viene. El esmalte perdido no se regenera y se rehabilita aparte." },
      { label: "Sede", text: "Zona Carrasco, Montevideo. Apertura a confirmar." },
    ],
    video: {
      id: "bruxismo/placa-bruxismo-giro-360-dr-ariel-merino-am-estetica-dental-buenos-aires",
      badge: "Placa de descarga · 360°",
      caption: "Así se ve una placa de descarga real: arcada completa, cuerpo grueso y superficie de mordida tallada.",
      alt: "Placa de descarga rígida para bruxismo girando 360 grados — AM Estética Dental",
      duration: 10,
    },
    faqs: [
      {
        question: "¿Puedo usar sólo la placa, sin toxina?",
        answer:
          "Sí, y en muchos casos alcanza. La placa sola es un tratamiento completamente válido y es siempre el punto de partida. La toxina entra cuando el componente muscular es fuerte: mandíbula muy marcada, dolor, o desgaste que sigue avanzando a pesar de la placa.",
      },
      {
        question: "¿Y sólo toxina, sin placa?",
        answer:
          "No es lo recomendable. La toxina baja la fuerza, pero no elimina el contacto entre los dientes ni corrige por dónde se mueve la mandíbula. La placa es la que protege físicamente el esmalte: sacarla porque uno se aplicó toxina es dejar el diente sin su escudo.",
      },
      {
        question: "¿Voy a perder fuerza para masticar?",
        answer:
          "Con dosis bien calculadas, no. El objetivo es bajar los picos de fuerza involuntaria, que son los que rompen, no la fuerza que se usa para comer. Algunos pacientes notan los primeros días que morder algo muy duro cuesta un poco más, y se normaliza.",
      },
      {
        question: "¿Cuánto dura el efecto?",
        answer:
          "Alrededor de tres meses, con variación de persona a persona. No es un tratamiento de una sola vez: se planifica. El esquema de aplicaciones se define según cómo responda el músculo de cada paciente.",
      },
      {
        question: "¿El bruxismo se cura?",
        answer:
          "Se controla. Tiene un componente de sistema nervioso, de estrés y de patrón de sueño que no se resuelve en el consultorio. Lo que sí se puede es que deje de tener consecuencias: que no rompa los dientes, que no duela la cabeza y que no arruine el descanso.",
      },
      {
        question: "¿Cuánto cuesta en Montevideo?",
        answer:
          "Los valores de la sede de Carrasco se publicarán cuando la sede abra. Mientras tanto, la consulta puede coordinarse por WhatsApp con el equipo de AM: la evaluación del caso es la que define qué combinación corresponde y qué inversión implica.",
      },
    ],
    arCounterpart: "/bruxismo-botox-placa-precio-buenos-aires",
    arLabel: "Ver la página completa del tratamiento de bruxismo de la sede argentina",
    related: ["estetica-dental-montevideo", "carillas-dentales-montevideo", "clinica-dental-carrasco"],
    whatsappContext: "el tratamiento de bruxismo",
  },
  "blanqueamiento-dental-montevideo": {
    title: "Blanqueamiento dental en Montevideo",
    metaTitle: "Blanqueamiento dental en Montevideo | AM Uruguay",
    metaDescription:
      "Blanqueamiento dental profesional con control clínico del esmalte y la sensibilidad. Próxima sede de AM Estética Dental en Carrasco, Montevideo.",
    eyebrow: "Tratamiento de entrada",
    lead: "El blanqueamiento es el tratamiento estético menos invasivo y el más malinterpretado. Bien hecho, no daña el esmalte; mal hecho, deja sensibilidad y decepción.",
    intro:
      "El tratamiento estético menos invasivo, hecho con control clínico del esmalte y de la sensibilidad.",
    sections: [
      {
        heading: "Qué puede y qué no puede hacer",
        body: [
          "El blanqueamiento actúa sobre pigmentos alojados en la estructura del diente. Funciona muy bien en tinciones por café, té, vino o tabaco, y bastante menos en manchas por tetraciclinas, fluorosis o en un diente oscurecido por un tratamiento de conducto.",
          "Tampoco cambia el color de una resina, una corona o una carilla previa: esos materiales no se blanquean. Si hay restauraciones visibles, el plan tiene que contemplar reemplazarlas después del blanqueamiento, no antes.",
        ],
      },
      {
        heading: "El mito del esmalte dañado",
        body: [
          "Un blanqueamiento profesional bien indicado no desgasta el esmalte. Lo que sí produce, de forma transitoria, es una deshidratación del diente y un aumento de la sensibilidad que revierte en días.",
          "El riesgo real no está en el tratamiento clínico: está en los productos de venta libre con concentraciones sin control, en las cubetas mal adaptadas que queman la encía y en repetir el procedimiento sin criterio.",
        ],
      },
      {
        heading: "Como paso previo, no como sustituto",
        body: [
          "Muchos pacientes llegan pidiendo carillas cuando lo que les molesta es el color. En esos casos, un blanqueamiento resuelve el problema con una fracción de la inversión y sin tocar el diente.",
          "En otros, el blanqueamiento es la primera etapa: se lleva el diente natural a su color óptimo y recién entonces se define el color de las cerámicas, para que el conjunto quede coherente.",
        ],
      },
    ],
    bullets: [
      { label: "Indicación", text: "Muy efectivo en tinciones extrínsecas; limitado en tetraciclinas y fluorosis." },
      { label: "Esmalte", text: "El procedimiento profesional no lo desgasta; la sensibilidad es transitoria." },
      { label: "Restauraciones", text: "Resinas, coronas y carillas no cambian de color: se planifican después." },
      { label: "Rol", text: "Puede ser el tratamiento completo o la primera etapa de un diseño de sonrisa." },
    ],
    faqs: [
      {
        question: "¿Cuánto dura el resultado?",
        answer:
          "Depende casi por completo de los hábitos. Con consumo alto de café, té, vino tinto o tabaco, el color se va apagando en meses; sin esos factores, se sostiene bastante más. Se puede mantener con sesiones de refuerzo espaciadas.",
      },
      {
        question: "¿Sirven las tiras y geles de farmacia?",
        answer:
          "Producen algún efecto en casos leves, pero sin diagnóstico previo ni control de la encía. El problema no es que no funcionen: es que se usan sobre bocas con caries, retracciones o restauraciones no evaluadas.",
      },
      {
        question: "¿Puedo blanquear si tengo carillas?",
        answer:
          "Las carillas no cambian de color, así que blanquear solo modificaría los dientes que no las tienen y podría desarmar la armonía del conjunto. En ese escenario conviene evaluar el caso completo antes de avanzar.",
      },
    ],
    arCounterpart: "/blanqueamiento-dental-precio-buenos-aires",
    arLabel: "Ver la página completa de blanqueamiento de la sede argentina",
    related: ["estetica-dental-montevideo", "diseno-de-sonrisa-montevideo", "carillas-dentales-montevideo"],
    whatsappContext: "un blanqueamiento dental",
  },

  "precio-carillas-dentales-montevideo": {
    title: "Carillas dentales en Montevideo: la inversión",
    metaTitle: "Precio de carillas dentales en Montevideo | AM Uruguay",
    metaDescription:
      "Cómo se compone la inversión en carillas dentales para pacientes de Montevideo: rangos en dólares, qué incluye y qué la hace variar. AM Estética Dental.",
    eyebrow: "Transparencia · Inversión",
    lead: "Publicamos rangos reales en dólares y explicamos de qué depende cada número. Una cifra sin diagnóstico es una estimación, no un presupuesto.",
    intro:
      "Rangos reales en dólares y una explicación honesta de qué hace variar la inversión en cada caso.",
    sections: [
      {
        heading: "Por qué hablamos de inversión y no de precio",
        body: [
          "No es un eufemismo. Un tratamiento estético bien indicado se evalúa por lo que sostiene en el tiempo: años de un resultado que no se tiñe, no se fractura y no obliga a rehacerlo. Ese es el marco correcto para decidir.",
          "AM no compite por ser la opción más barata y no va a hacerlo. Compite por resolver bien y rápido, con laboratorio propio, para pacientes que valoran su tiempo tanto como el resultado.",
        ],
      },
      {
        heading: "Qué hace variar el número",
        body: [
          "Tres factores explican casi toda la diferencia entre un caso y otro: cuántas piezas entran en el plan, qué material está indicado y qué hay que resolver antes de empezar.",
          "Ese tercer punto es el que más sorprende. Una encía inflamada, una caries bajo una restauración vieja o un bruxismo sin controlar son trabajo previo real. Un presupuesto que los ignora no es más barato: está incompleto.",
        ],
      },
      {
        heading: "Lo que la inversión sostiene en el tiempo",
        body: [
          "Una cerámica bien indicada conserva color, textura y brillo durante años; una resina, por buena que sea, empieza a tomar tinción y a perder pulido. Esa diferencia es la que explica el rango, y es la que conviene mirar antes que el número suelto.",
          "El laboratorio propio entra acá también: el técnico ve el caso y ajusta en el momento, y eso concentra en días un trabajo que en un circuito con laboratorio externo se estira semanas. No es un servicio adicional que se cobra aparte — es la razón por la que el resultado se sostiene.",
        ],
      },
    ],
    investment: [
      {
        label: "Carilla cerámica",
        value: "USD 1.000 – 1.500",
        note: "Por pieza. El rango se define por el material indicado y la complejidad del caso.",
      },
      {
        label: "Diseño de sonrisa en resina",
        value: "Desde USD 5.000",
        note: "Alternativa reversible y de menor inversión inicial para casos acotados.",
      },
      {
        label: "Diseño de sonrisa en cerámica",
        value: "Desde USD 10.000",
        note: "Referencia orientativa para un plan de diez piezas.",
      },
      {
        label: "Rehabilitación full cerámica",
        value: "Desde USD 26.000",
        note: "Casos complejos: bruxismo avanzado, desgaste severo, corrección de mordida.",
      },
    ],
    faqs: [
      {
        question: "¿Por qué no hay un precio único por caso?",
        answer:
          "Porque no hay un caso único. La cantidad de piezas, el material indicado y el trabajo previo necesario cambian por completo el alcance. Publicamos rangos reales para que puedas dimensionar la inversión, y el número definitivo sale del diagnóstico.",
      },
      {
        question: "¿Se puede financiar?",
        answer:
          "Sí. El simulador de financiación permite ver anticipo y cuotas fijas en dólares, con el equivalente en pesos uruguayos según la cotización vendedora del Banco República.",
      },
      {
        question: "¿Conviene esperar a que abra la sede de Carrasco?",
        answer:
          "Depende de tu caso y de tu urgencia. Si hay un problema funcional o de salud a resolver, esperar no es gratis. Si es un tratamiento puramente estético y no tenés apuro, es una decisión razonable: dejá tus datos y te avisamos cuando haya fecha.",
      },
    ],
    cases: [
      {
        slug: "20-carillas-porcelana-apinamiento-sin-ortodoncia",
        image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carillas-sin-ortodoncia/diseno-sonrisa-carillas-labios-frontal-antes-despues-am-estetica-dental",
        alt: "Antes y después de un tratamiento de 20 carillas de porcelana",
        caption: "Un plan de 20 piezas, de principio a fin",
      },
      {
        slug: "carilla-unitaria-incisivo-central-oscurecido",
        image: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carilla-unitaria-incisivo-central-oscurecido/carilla-unitaria-incisivo-central-ceramica-resultado-natural-dr-ariel-merino-am-estetica-dental",
        alt: "Antes y después de una carilla cerámica unitaria",
        caption: "El extremo opuesto: una sola pieza",
      },
    ],
    arCounterpart: "/precio-carillas-dentales-buenos-aires",
    arLabel: "Ver la tabla de inversión completa de la sede argentina",
    related: ["carillas-dentales-montevideo", "carillas-de-porcelana-montevideo", "clinica-dental-carrasco"],
    whatsappContext: "conocer la inversión en carillas dentales",
  },

  "clinica-dental-carrasco": {
    title: "Clínica dental en Carrasco",
    metaTitle: "Clínica dental en Carrasco, Montevideo | AM Uruguay",
    metaDescription:
      "La futura clínica de AM Estética Dental en Miraflores 1445, Oficina 202, zona Carrasco, Montevideo. Proyecto, avances y lista de novedades de apertura.",
    eyebrow: "Miraflores 1445 · Oficina 202",
    lead: "Estamos preparando la sede de AM Estética Dental en zona Carrasco. Publicamos los avances reales del proyecto y la fecha de apertura apenas esté confirmada.",
    intro:
      "El proyecto de la sede uruguaya en Miraflores 1445, Oficina 202, zona Carrasco.",
    sections: [
      {
        heading: "Por qué Carrasco",
        body: [
          "Carrasco concentra el perfil de paciente que ya elige a AM en Buenos Aires: personas que valoran su tiempo, que buscan un resultado natural y que evalúan una clínica por su criterio clínico antes que por su lista de precios.",
          "Miraflores 1445 está a pocos minutos del Aeropuerto Internacional de Carrasco, lo que también facilita la logística de los pacientes que llegan desde el interior y desde la región.",
        ],
      },
      {
        heading: "Qué se está construyendo",
        body: [
          "El proyecto contempla consultorios equipados para flujo digital completo, área de diagnóstico por imágenes y espacio de laboratorio propio: la pieza que define el modelo de trabajo de AM y la que permite resolver en días lo que en un circuito con laboratorio externo lleva meses.",
          "Las imágenes publicadas incluyen fotos reales del edificio y renders del proyecto en desarrollo. Están identificadas como tales, porque presentar un render como si fuera una foto de una clínica en funcionamiento sería exactamente el tipo de cosa que AM no hace.",
        ],
      },
      {
        heading: "Cómo enterarte de la apertura",
        body: [
          "Dejá tus datos en la lista de novedades: te vamos a escribir sólo con información concreta sobre fecha de apertura, agenda y avances verificados de la obra. Sin spam y sin promesas que todavía no podamos sostener.",
          "Quienes estén en esa lista van a recibir primero la fecha y la información para reservar, antes de que la agenda se abra al público.",
        ],
      },
    ],
    bullets: [
      { label: "Dirección", text: "Miraflores 1445, Oficina 202, Carrasco, Montevideo." },
      { label: "Estado", text: "En preparación. Fecha de apertura a confirmar." },
      { label: "Equipamiento", text: "Flujo digital completo y espacio de laboratorio propio." },
      { label: "Agenda", text: "Se comunica al confirmarse la fecha de apertura." },
    ],
    faqs: [
      {
        question: "¿Cuándo abre la clínica de Carrasco?",
        answer:
          "Todavía no hay fecha confirmada y preferimos no inventar una. Cuando la haya, la vamos a publicar en esta página y a comunicarla a quienes estén en la lista de novedades.",
      },
      {
        question: "¿Se puede visitar el local?",
        answer:
          "Todavía no: está en obra. Las imágenes del proyecto y las fotos reales del edificio se publican en esta página a medida que hay avances.",
      },
      {
        question: "¿La sede de Carrasco va a tener laboratorio propio?",
        answer:
          "Es el eje del proyecto. El laboratorio propio es lo que permite el estándar de tiempos de AM, y la sede uruguaya se está diseñando alrededor de esa capacidad.",
      },
    ],
    arCounterpart: "/dentista-puerto-madero",
    arLabel: "Conocer la sede de Puerto Madero, Buenos Aires",
    related: ["estetica-dental-montevideo", "carillas-dentales-montevideo", "diseno-de-sonrisa-montevideo"],
    whatsappContext: "la apertura de la sede de Carrasco",
  },

  "recambio-coronas-metalceramicas-montevideo": {
    title: "Recambio de coronas metalocerámicas en Montevideo",
    metaTitle: "Recambio de coronas metalocerámicas en Montevideo | AM Uruguay",
    metaDescription:
      "Cómo se recambian coronas metalocerámicas que muestran una línea gris en la encía, con diseño digital y laboratorio propio. AM Estética Dental, Carrasco.",
    eyebrow: "Diseño digital · Laboratorio propio",
    lead: "Cuando una corona metalocerámica vieja deja ver el metal en la encía, el problema no es solo estético: hay que igualar color, translucidez y contorno gingival en varias piezas a la vez.",
    intro:
      "Recambio de coronas metalocerámicas con borde metálico visible: diseño digital, zirconio y disilicato de litio.",
    sections: [
      {
        heading: "Por qué se nota el metal con los años",
        body: [
          "Con el tiempo, la encía se retrae y el borde metálico de una corona antigua queda a la vista como una línea oscura. Es una de las quejas más frecuentes de quien ya tuvo una rehabilitación anterior: el diente parece correcto, pero se nota el metal.",
          "Por eso el recambio es uno de los trabajos más exigentes de la estética dental. No alcanza con reemplazar una pieza: hay que resolver el color, la forma y el contorno de la encía para que el conjunto se vea natural.",
        ],
      },
      {
        heading: "Qué se planifica antes de tallar",
        body: [
          "El proceso empieza con un escaneo 3D y el diseño digital de la sonrisa completa. Así se define cómo debe verse el resultado antes de tocar un diente, y se prueba en boca con una impresión de prueba.",
          "Las restauraciones se fabrican en laboratorio propio con fresado CAD/CAM. En un caso de 10 dientes superiores, se combinan coronas de zirconio con carillas de disilicato de litio para lograr un equilibrio de color que integre todas las piezas.",
        ],
      },
      {
        heading: "Qué cambia en el resultado",
        body: [
          "El resultado recupera la línea media, disimula el borde metálico y armoniza la sonrisa con el rostro. La diferencia se nota en la expresión completa, no solo en los dientes.",
          "Cada caso requiere diagnóstico individual. Un recambio de este tipo se evalúa primero en consulta, con fotos, escaneo y una planificación por escrito.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Se puede recambiar una corona metalocerámica sin que se note el cambio?",
        answer:
          "Sí, cuando el diseño digital y el color se planifican antes de tallar. El objetivo es que el resultado se vea natural y que la encía quede integrada.",
      },
      {
        question: "¿Qué pasa con el diente de debajo de la corona vieja?",
        answer:
          "Se evalúa en el diagnóstico. Si la pieza tiene la estructura necesaria, se trabaja sobre ella. Si no, se planifica el tratamiento que corresponda antes del recambio.",
      },
      {
        question: "¿Dónde se fabrican las restauraciones?",
        answer:
          "En el laboratorio propio de AM Estética Dental en Buenos Aires, con fresado CAD/CAM, y el seguimiento de la sede uruguaya en coordinación con la clínica.",
      },
    ],
    related: ["carillas-dentales-montevideo", "clinica-dental-carrasco"],
    whatsappContext: "Consulta sobre recambio de coronas metalocerámicas con línea metálica en la encía",
  },
};

export type TreatmentSlug = keyof typeof treatmentPages;

/** Slugs destacados en la grilla del home, en orden. */
export const FEATURED_TREATMENTS: string[] = [
  "carillas-dentales-montevideo",
  "diseno-de-sonrisa-montevideo",
  "implantes-dentales-montevideo",
  "estetica-dental-montevideo",
];

/** Rutas indexables del sitio. Las que redirigen fuera del dominio quedan afuera a propósito. */
export const INDEXABLE_ROUTES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/casos-clinicos", priority: 0.9, changeFrequency: "monthly" },
  ...Object.keys(treatmentPages).map((slug) => ({
    path: `/${slug}`,
    priority: 0.85,
    changeFrequency: "monthly" as const,
  })),
  { path: "/financiacion", priority: 0.8, changeFrequency: "monthly" },
  { path: "/dr-ariel-merino", priority: 0.8, changeFrequency: "monthly" },
  // Queda fuera del cluster hreflang a propósito: la página argentina equivalente
  // es una nota de blog con otro enfoque, no la versión es-AR de esta. Emparejar
  // páginas que no son equivalentes le pide a Google que reemplace una por otra.
  { path: "/penn-dental-medicine", priority: 0.8, changeFrequency: "monthly" },
  // Igual que Penn: sin equivalente es-AR, fuera del cluster hreflang.
  { path: "/congreso-odontologico-uruguayo-2026", priority: 0.8, changeFrequency: "monthly" },
  // Vuelve al sitemap: dejó de ser un redirect externo y ahora es una página real
  // con el formulario de postulación.
  { path: "/trabaja-en-am", priority: 0.75, changeFrequency: "monthly" },
  { path: "/prensa", priority: 0.7, changeFrequency: "monthly" },
];

/**
 * Cluster hreflang es-UY ↔ es-AR.
 *
 * Los dos sitios son español pero de países distintos, con contenido de intención
 * equivalente. Sin hreflang, Google elige uno y suprime el otro (canibalización).
 * La clave es la ruta uruguaya; el valor, su equivalente argentina.
 */

// Pares excluidos del cluster aunque la página uruguaya tenga equivalente argentina.
//
// `/precio-carillas-dentales-montevideo` queda afuera por datos: Search Console
// (may–ago 2026) muestra que la página argentina de precios se lleva 37 de los 97
// clics uruguayos del sitio, en posición 5,6. Declarar el par haría que Google le
// sirva a los uruguayos la versión .uy — sin autoridad y de una sede que todavía
// no atiende. El enlace hacia la página argentina se mantiene; lo que no se hace
// es pedirle a Google que la reemplace. Se suma cuando Carrasco abra.
//
// `/bruxismo-botox-placa-montevideo` queda afuera por el mismo mecanismo pero por
// una razón más simple: la página argentina publica la inversión y convierte por
// WhatsApp; la uruguaya no publica valores, porque todavía no están definidos.
// Declarar el par le pediría a Google que a un uruguayo le muestre la versión sin
// precio en lugar de la que puede resolverle la consulta hoy. Se suma cuando
// Carrasco abra y tenga sus propios valores.
const PARES_EN_ESPERA = new Set(["/precio-carillas-dentales-montevideo", "/bruxismo-botox-placa-montevideo"]);

export const AR_BY_UY: Record<string, string> = {
  "/": "/",
  ...Object.fromEntries(
    Object.entries(treatmentPages)
      .filter(([slug, page]) => page.arCounterpart && !PARES_EN_ESPERA.has(`/${slug}`))
      .map(([slug, page]) => [`/${slug}`, page.arCounterpart as string]),
  ),
  "/casos-clinicos": "/casos-antes-y-despues",
  "/dr-ariel-merino": "/dr-ariel-merino",
  "/prensa": "/prensa",
};

// Contraparte en inglés de cada página argentina que participa del cluster.
//
// Por qué vive acá y no sólo en el proyecto argentino: un cluster de hreflang es un
// CONJUNTO, y Google sólo lo respeta si todos sus miembros declaran el mismo conjunto.
// El sitemap argentino declara es-AR + en-US + es-UY; si el uruguayo declarara sólo
// es-AR + es-UY, los conjuntos no coinciden y Google puede descartar el cluster entero
// —justamente lo que este cluster existe para evitar—.
//
// Es el espejo de `EN_BY_ES` en `amesteticadental/src/lib/i18n-routes.ts`. Los dos
// proyectos se despliegan por separado y no comparten código, así que el mapa está
// duplicado a propósito. `scripts/verificar-hreflang.mjs` (raíz del repo) compara los
// dos sitemaps en vivo y avisa si se desincronizan.
//
// La clave es la ruta ARGENTINA; el valor, su equivalente en inglés.
const EN_BY_AR: Record<string, string> = {
  "/": "/en",
  "/carillas-dentales": "/en/porcelain-veneers-buenos-aires",
  "/diseno-de-sonrisa": "/en/smile-design-buenos-aires",
  "/estetica-dental": "/en/cosmetic-dentistry-buenos-aires",
  "/implantes-dentales-buenos-aires": "/en/dental-implants-buenos-aires",
  "/blanqueamiento-dental-precio-buenos-aires": "/en/teeth-whitening-buenos-aires",
  "/alineadores-invisibles": "/en/invisible-aligners-buenos-aires",
  "/lentes-de-contacto-dental": "/en/ultra-thin-veneers-buenos-aires",
  "/casos-antes-y-despues": "/en/before-after",
  "/dr-ariel-merino": "/en/dr-ariel-merino",
  "/prensa": "/en/press",
};

// Contraparte en portugués (pt-BR) de cada página argentina que participa del
// cluster. Espejo de `PT_BY_ES` en amesteticadental/src/lib/i18n-routes.ts.
const PT_BY_AR: Record<string, string> = {
  "/": "/pt",
  "/lentes-de-contacto-dental": "/pt/lentes-de-contato-dental-buenos-aires",
  "/carillas-dentales": "/pt/facetas-de-porcelana-buenos-aires",
  "/precio-carillas-dentales-buenos-aires": "/pt/preco-facetas-dentarias-buenos-aires",
  "/diseno-de-sonrisa": "/pt/design-de-sorriso-buenos-aires",
  "/implantes-dentales-buenos-aires": "/pt/implantes-dentarios-buenos-aires",
  "/turismo-dental": "/pt/turismo-odontologico-buenos-aires",
  "/blanqueamiento-dental-precio-buenos-aires": "/pt/clareamento-dental-buenos-aires",
};

// Contraparte en ruso (ru) de cada página argentina que participa del cluster.
// Espejo de `RU_BY_ES` en amesteticadental/src/lib/i18n-routes.ts.
const RU_BY_AR: Record<string, string> = {
  "/": "/ru",
  "/carillas-dentales": "/ru/porcelain-veneers-buenos-aires",
  "/precio-carillas-dentales-buenos-aires": "/ru/veneers-cost-buenos-aires",
  "/implantes-dentales-buenos-aires": "/ru/dental-implants-buenos-aires",
  "/precio-implantes-dentales-buenos-aires": "/ru/dental-implants-cost-buenos-aires",
  "/diseno-de-sonrisa": "/ru/smile-design-buenos-aires",
  "/blanqueamiento-dental-precio-buenos-aires": "/ru/teeth-whitening-buenos-aires",
  "/alineadores-invisibles": "/ru/invisible-aligners-buenos-aires",
};

/** Bloque `languages` de hreflang para una ruta uruguaya. */
export function hreflangFor(uyPath: string): Record<string, string> {
  const arPath = AR_BY_UY[uyPath];
  if (!arPath) return {};
  const arUrl = `${ARGENTINA_URL}${arPath === "/" ? "" : arPath}`;
  const enPath = EN_BY_AR[arPath];
  const ptPath = PT_BY_AR[arPath];
  const ruPath = RU_BY_AR[arPath];
  return {
    "es-UY": `${SITE_URL}${uyPath === "/" ? "" : uyPath}`,
    "es-AR": arUrl,
    ...(enPath ? { "en-US": `${ARGENTINA_URL}${enPath}` } : {}),
    ...(ptPath ? { "pt-BR": `${ARGENTINA_URL}${ptPath}` } : {}),
    ...(ruPath ? { ru: `${ARGENTINA_URL}${ruPath}` } : {}),
    "x-default": arUrl,
  };
}
