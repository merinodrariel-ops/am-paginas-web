import { ENTREVISTA_LA_NACION, notaPrensaSchema } from "../../amesteticadental/src/lib/prensa";

// Datos compartidos de arielmerino.com.
//
// Contexto de por qué este sitio creció: hasta 2026-09 arielmerino.com era UNA
// sola página de 526 palabras. La entidad "Ariel Merino" ya está reconocida por
// Google (knowledge panel + Wikidata Q134287655), pero no tenía dónde aterrizar:
// toda la autoridad de la persona se derramaba sobre amesteticadental.com o sobre
// perfiles de terceros. Este dominio es el ancla del @id de la Persona; el resto
// de la red (AM AR, AM UY, The Dental Review) apunta acá.
//
// REGLA: acá sólo entran datos verificables. Cada nota de prensa lleva su URL,
// cada credencial es chequeable contra una fuente pública. Es un perfil médico:
// una credencial inflada no es marketing agresivo, es un problema.

export const SITE = "https://www.arielmerino.com";
export const PERSON_ID = `${SITE}/#person`;

export const WA = (mensaje: string) =>
  `https://api.whatsapp.com/send?phone=5491170219298&text=${encodeURIComponent(mensaje)}`;

export const MATRICULA = "MN 34.869";

/**
 * Curso de educación continua del que es instructor titular en Penn.
 *
 * Hasta 2026-09 esta credencial existía en el sitio sólo como una URL suelta
 * dentro de `sameAs`: ningún visitante la veía y el schema no la declaraba como
 * docencia. Es la credencial internacional más fuerte del perfil —una escuela
 * dental de Estados Unidos pone su nombre como docente de un curso acreditado
 * para la recertificación de sus propios odontólogos—, así que vive acá, con
 * todos sus datos, y tiene página propia.
 *
 * Cada campo se corresponde literalmente con lo que publica el catálogo de Penn
 * en `URL`. Si algo no figura ahí, no se escribe acá.
 */
export const PENN = {
  curso: "Full Veneers",
  instructorEnCatalogo: "Ariel Merino, DDS",
  programa: "Continuing Dental Education",
  escuela: "University of Pennsylvania School of Dental Medicine",
  escuelaCorta: "Penn Dental Medicine",
  escuelaUrl: "https://www.dental.upenn.edu/",
  universidadUrl: "https://www.upenn.edu/",
  creditos: "1.5",
  idioma: "Inglés",
  modalidad: "Online, a ritmo del cursante",
  url: "https://cde.dental.upenn.edu/Course/38-Full-Veneers",
  path: "/penn-dental-medicine",
} as const;

/**
 * Año del título de grado (Odontología, Universidad Católica de La Plata) y años
 * de ejercicio derivados. Se calcula en vez de escribirse a mano: el sitio de la
 * clínica venía mezclando "+20 años" y "+15 años" según la página justamente por
 * tener el número hardcodeado en veinte lugares. Espejo de
 * `amesteticadental/src/lib/trayectoria.ts` — son dos apps Next separadas y no
 * comparten módulos, así que si cambia una hay que cambiar la otra.
 */
export const ANIO_TITULO = 2010;
export const ANIOS_TRAYECTORIA = new Date().getFullYear() - ANIO_TITULO;

export const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/trayectoria", label: "Trayectoria" },
  { href: "/carillas-de-porcelana", label: "Carillas" },
  { href: PENN.path, label: "Penn Dental Medicine" },
  { href: "/ia-en-la-consulta", label: "IA en la consulta" },
  { href: "/prensa", label: "Prensa" },
  { href: "/salud-bucal-y-longevidad", label: "Salud bucal y longevidad" },
  { href: "/contacto", label: "Contacto" },
];

// ---------------------------------------------------------------------------
// Credenciales — todas contrastables contra fuentes públicas.
// ---------------------------------------------------------------------------
export const FORMACION = [
  {
    titulo: "Odontología — Universidad Católica de La Plata",
    año: "2010",
    detalle: "Título de grado en Odontología por la UCALP.",
  },
  {
    titulo: "Posgrado en Rehabilitación Oral y Estética — AOA",
    año: "",
    detalle:
      "Posgrado en la Asociación Odontológica Argentina, la entidad de referencia del país en formación de posgrado odontológico.",
  },
  {
    titulo: "Matrícula Nacional 34.869",
    año: "",
    detalle:
      "Matrícula habilitante, publicada también en sus artículos firmados para La Nación y en su ficha de Expodent Buenos Aires.",
  },
];

/** `href` es opcional: sólo las credenciales que tienen página propia lo llevan. */
export type ItemDocencia = { titulo: string; institucion: string; detalle: string; href?: string };

export const DOCENCIA: ItemDocencia[] = [
  {
    titulo: `Instructor del curso "${PENN.curso}"`,
    institucion: `${PENN.escuelaCorta} · ${PENN.programa}`,
    detalle: `Curso de educación continua sobre carillas de porcelana dictado en inglés para el programa de ${PENN.programa} de la ${PENN.escuela}, acreditado con ${PENN.creditos} créditos CE.`,
    href: PENN.path,
  },
  {
    titulo: "Ex docente de Operatoria Dental I y II",
    institucion: "Universidad Católica de La Plata",
    detalle:
      "Operatoria dental es la materia donde se enseña a trabajar sobre el diente sin destruirlo: exactamente la base técnica de la odontología mínimamente invasiva.",
  },
  {
    titulo: "Disertante internacional en más de 15 países",
    institucion: "Congresos y formaciones del sector",
    detalle:
      "Formación de odontólogos en diseño de sonrisa digital, carillas de porcelana y estética mínimamente invasiva.",
  },
  {
    titulo: "Disertante — Congreso Odontológico Uruguayo 2026",
    institucion: "Asociación Odontológica Uruguaya · Montevideo",
    detalle:
      "Conferencia sobre innovación en estética dental y odontología digital en el COU 2026, ante unos 800 profesionales, en el 80° aniversario de la AOU.",
    href: "/congreso-odontologico-uruguayo-2026",
  },
  {
    titulo: "Disertante — Expodent Buenos Aires",
    institucion: "Expodent",
    detalle: "Una de las exposiciones odontológicas de mayor convocatoria de la Argentina.",
  },
];

// ---------------------------------------------------------------------------
// Person schema. Este objeto es el ancla de la entidad para toda la red AM:
// amesteticadental.com y .uy referencian este mismo @id en su `founder`.
// ---------------------------------------------------------------------------
export const PERSON_SCHEMA = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Dr. Ariel Merino",
  givenName: "Ariel",
  familyName: "Merino",
  jobTitle: "Odontólogo experto en estética dental",
  description:
    `Odontólogo argentino recibido en ${ANIO_TITULO} por la Universidad Católica de La Plata, con ${ANIOS_TRAYECTORIA} años de ejercicio dedicados casi exclusivamente a la estética dental, las carillas de porcelana y el diseño de sonrisa digital. Fundador y director de AM Estética Dental, en Puerto Madero, Buenos Aires. Instructor del curso "${PENN.curso}" en el programa de ${PENN.programa} de la ${PENN.escuela}. Docente y disertante internacional en más de 15 países.`,
  url: SITE,
  image: [
    "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_1200,c_fill,g_face,q_auto,f_auto/equipo/dr-ariel-merino-director-clinico-am-estetica-dental-puerto-madero",
  ],
  identifier: {
    "@type": "PropertyValue",
    propertyID: "Matrícula Nacional",
    value: MATRICULA,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universidad Católica de La Plata",
    sameAs: "https://www.ucalp.edu.ar/",
  },
  worksFor: {
    "@type": "Dentist",
    "@id": "https://www.amesteticadental.com/#clinic",
    name: "AM Estética Dental",
    url: "https://www.amesteticadental.com",
  },
  affiliation: [
    // Penn va primero y como afiliación, no como `alumniOf`: no estudió ahí, enseña
    // ahí. Es la única entidad del perfil que no es propia de la marca, y por eso
    // es la que más pesa como señal externa.
    {
      "@type": "CollegeOrUniversity",
      name: PENN.escuela,
      url: PENN.escuelaUrl,
      parentOrganization: {
        "@type": "CollegeOrUniversity",
        name: "University of Pennsylvania",
        url: PENN.universidadUrl,
      },
    },
    {
      "@type": "Dentist",
      "@id": "https://www.amesteticadental.com/#clinic",
      name: "AM Estética Dental",
      url: "https://www.amesteticadental.com",
    },
    {
      "@type": "Dentist",
      "@id": "https://www.amesteticadental.uy/#clinic",
      name: "AM Estética Dental Uruguay",
      url: "https://www.amesteticadental.uy",
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Camila O'Gorman 412, Oficina 101",
    addressLocality: "Puerto Madero",
    addressRegion: "Ciudad Autónoma de Buenos Aires",
    postalCode: "C1107DED",
    addressCountry: "AR",
  },
  knowsAbout: [
    "Carillas de porcelana",
    "Diseño de sonrisa digital",
    "Lentes de contacto dental",
    "Odontología estética",
    "Odontología mínimamente invasiva",
    "Rehabilitación oral estética",
    "Bruxismo",
  ],
  knowsLanguage: ["es", "en"],
  sameAs: [
    "https://www.wikidata.org/wiki/Q134287655",
    "https://www.amesteticadental.com/dr-ariel-merino",
    "https://www.amesteticadental.uy/dr-ariel-merino",
    "https://www.thedentalreview.com",
    "https://www.instagram.com/drarielmerino",
    "https://www.tiktok.com/@drarielmerino",
    "https://www.linkedin.com/in/drarielmerino/",
    "https://www.youtube.com/@ArielMerino",
    "https://www.facebook.com/MerinoAriel/",
    "https://expodentbuenosaires.com.ar/portfolio-item/dr-ariel-merino/",
    "https://www.odontoespacio.net/autores/ariel-merino/",
    "https://www.doctoraliar.com/perfil/ariel-merino",
    "https://cde.dental.upenn.edu/Course/38-Full-Veneers",
  ],
  subjectOf: [notaPrensaSchema(ENTREVISTA_LA_NACION)],
};
