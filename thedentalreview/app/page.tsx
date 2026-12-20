import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SiteFooter from "./components/SiteFooter";
import { notaCarillas3D } from "./noticias/carillas-resina-impresas-3d-2027/nota";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "The Dental Review — Odontología Estética de Alto Nivel",
  alternates: { canonical: "https://www.thedentalreview.com" },
};

type Articulo = {
  slug: string;
  href?: string;
  categoria: string;
  titulo: string;
  subtitulo: string;
  autor: string;
  fecha: string;
  portada: string;
  portadaAlt: string;
};

const ARTICULOS: Articulo[] = [
  {
    slug: "incisivo-central-biocopia-3d",
    categoria: "Técnica clínica",
    titulo: "Restauración de un incisivo central con biocopia 3D",
    subtitulo: "El Dr. Ariel Merino usó la forma del incisivo central vecino como referencia 3D para diseñar y fresar una restauración unitaria.",
    autor: "Dr. Ariel Merino · caso clínico",
    fecha: "Diciembre 2026",
    portada: "https://res.cloudinary.com/drctvgyqd/image/upload/v1797797293/casos/incisivo-central-biocopia-3d/comparativa-frontal.jpg",
    portadaAlt: "Comparación frontal de la sonrisa antes y después de restaurar un incisivo central",
  },
  {
    slug: notaCarillas3D.slug,
    href: notaCarillas3D.href,
    categoria: "Tecnología clínica",
    titulo: notaCarillas3D.title,
    subtitulo: notaCarillas3D.description,
    autor: "Dr. Ariel Merino",
    fecha: "Diciembre 2026",
    portada: notaCarillas3D.image,
    portadaAlt: notaCarillas3D.alt,
  },
  {
    slug: "alineadores-memoria-de-forma-impresion-3d-directa-2026",
    href: "/noticias/alineadores-memoria-de-forma-impresion-3d-directa-2026",
    categoria: "Tecnología",
    titulo: "Alineadores con memoria de forma: el salto del termoformado a la impresión 3D directa",
    subtitulo:
      "Polímeros con memoria de forma (SMP), activación por temperatura intraoral y calibración de espesor por vóxeles: la biomecánica ortodóncica entra en su fase aditiva definitiva.",
    autor: "The Dental Review",
    fecha: "Noviembre 2026",
    portada:
      "https://res.cloudinary.com/drctvgyqd/image/upload/v1791888815/alineadores/alineador-impreso-3d-memoria-de-forma-am.jpg",
    portadaAlt: "Alineador transparente impreso en 3D con tecnología de memoria de forma",
  },
  {
    slug: "cou-2026-dr-ariel-merino-innovacion-estetica-dental-odontologia-digital",
    href: "/conferencias/cou-2026-dr-ariel-merino-innovacion-estetica-dental-odontologia-digital",
    categoria: "Conferencia",
    titulo: "COU 2026: el Dr. Ariel Merino y la vanguardia en estética dental y odontología digital",
    subtitulo:
      "Invitado por la Asociación Odontológica Uruguaya en su 80° aniversario, el Dr. Merino habló en Montevideo sobre qué significa innovar en estética dental frente a unos 800 profesionales.",
    autor: "Dr. Ariel Merino",
    fecha: "Noviembre 2026",
    portada:
      "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_900,c_fill,g_auto,q_auto,f_auto/casos/cou-2026/cou-2026-dr-ariel-merino-selfie-publico-charla-innovacion-estetica-dental.jpg",
    portadaAlt: "Dr. Ariel Merino con el público de su charla en el Congreso Odontológico Uruguayo 2026",
  },
  {
    slug: "ia-diagnostico-odontologico",
    href: "/noticias/ia-diagnostico-odontologico",
    categoria: "Actualidad",
    titulo: "Inteligencia Artificial en Diagnóstico Odontológico: Mayor Precisión en Detección",
    subtitulo:
      "Los sistemas asistidos por IA elevan la sensibilidad en la detección de caries interproximales y lesiones periapicales. Qué resuelven hoy y dónde sigue mandando el criterio del profesional.",
    autor: "Dr. Ariel Merino",
    fecha: "Agosto 2026",
    portada:
      "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,q_auto,f_auto/casos/diseno-sonrisa-diastemas/fragmentos-ceramicos-lentes-contacto-dental-dedo-escala-carillas-am-dr-ariel-merino-am-estetica-dental",
    portadaAlt: "Tecnología de diagnóstico asistido por inteligencia artificial en odontología",
  },
  {
    slug: "implantes-ceramica-zirconio-2026",
    href: "/noticias/implantes-ceramica-zirconio-2026",
    categoria: "Actualidad",
    titulo: "Implantes de Cerámica sin Metal: La Alternativa Biocompatible",
    subtitulo:
      "Óxido de zirconio consolidó su posición en 2026 como alternativa estética y biológicamente superior. Biocompatibilidad, menor placa bacteriana y excelente integración ósea.",
    autor: "Dr. Ariel Merino",
    fecha: "Agosto 2026",
    portada:
      "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-intraoral-implantes-dentales-24-ceramicas-rehabilitacion-completa-dr-ariel-merino-am-estetica-dental-buenos-aires",
    portadaAlt: "Implantes de cerámica sin metal — rehabilitación estética y biocompatible",
  },
  {
    slug: "carillas-ultrafinas-additive-dentistry-2026",
    href: "/noticias/carillas-ultrafinas-additive-dentistry-2026",
    categoria: "Actualidad",
    titulo: "Cada vez se lima menos: el auge de las carillas ultrafinas en 2026",
    subtitulo:
      "La odontología aditiva y la resina impresa en 3D empujan el límite de lo conservador. La pregunta ya no es cuánto se puede modificar un diente, sino cuán poco es necesario tocarlo.",
    autor: "Dr. Ariel Merino",
    fecha: "Julio 2026",
    portada:
      "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,q_auto,f_auto/casos/diseno-sonrisa-diastemas/fragmentos-ceramicos-lentes-contacto-dental-dedo-escala-carillas-am-dr-ariel-merino-am-estetica-dental",
    portadaAlt: "Carilla ultrafina de 0,2 mm en la yema de un dedo — AM Estética Dental, Puerto Madero, Buenos Aires",
  },
  {
    slug: "mercado-implantes-dentales-digital-2026",
    href: "/noticias/mercado-implantes-dentales-digital-2026",
    categoria: "Actualidad",
    titulo: "El implante dental se vuelve digital: un mercado rumbo a los US$ 12.600 millones",
    subtitulo:
      "Un informe proyecta el mercado global de implantes en US$ 12.600 millones hacia 2032. La odontología digital, la IA y la impresión 3D redefinen la planificación.",
    autor: "Dr. Ariel Merino",
    fecha: "Julio 2026",
    portada:
      "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-intraoral-implantes-dentales-24-ceramicas-rehabilitacion-completa-dr-ariel-merino-am-estetica-dental-buenos-aires",
    portadaAlt: "Rehabilitación con implantes dentales — vista intraoral, AM Estética Dental, Puerto Madero, Buenos Aires",
  },
  {
    slug: "nobel-biocare-s-series-implantologia-2026",
    href: "/noticias/nobel-biocare-s-series-implantologia-2026",
    categoria: "Actualidad",
    titulo: "Nobel Biocare S Series: una nueva era en diseño de implantes",
    subtitulo:
      "La plataforma unificada de implantes lanzada en marzo de 2026 simplifica la implantología mediante una única conexión protésica que reduce complejidad operativa y mejora predictibilidad.",
    autor: "Dr. Ariel Merino",
    fecha: "Agosto 2026",
    portada:
      "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-intraoral-implantes-dentales-24-ceramicas-rehabilitacion-completa-dr-ariel-merino-am-estetica-dental-buenos-aires",
    portadaAlt: "Plataforma de implantes dentales — implantología digital de precisión",
  },
  {
    slug: "ia-diseno-sonrisa-digital-dsd-2026",
    href: "/noticias/ia-diseno-sonrisa-digital-dsd-2026",
    categoria: "Actualidad",
    titulo: "IA y diseño digital de sonrisa: cuando el paciente prefiere el diseño de la máquina",
    subtitulo:
      "Estudios 2025-2026 demuestran que inteligencia artificial supera a diseñadores expertos. Pacientes prefieren diseños generados por IA en 69,7% de los casos.",
    autor: "Dr. Ariel Merino",
    fecha: "Agosto 2026",
    portada:
      "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,g_face,q_auto,f_auto/casos/diseno-sonrisa-diastemas/diseno-sonrisa-cierre-diastemas-antes-despues-rostro-portada-dr-ariel-merino-am-estetica-dental-puerto-madero-buenos-aires",
    portadaAlt: "Diseño digital de sonrisa con inteligencia artificial — simulación estética predictiva",
  },
  {
    slug: "gingivectomia-laser-micro-diseno-sonrisa-resina",
    categoria: "Técnica Clínica",
    titulo: "El equilibrio invisible: cuando una sonrisa empieza en la encía",
    subtitulo:
      "Gingivectomía láser y micro diseño de sonrisa en resina. La estética no se juega solo en los dientes, sino en la relación entre la encía y el borde incisal. Un caso documentado en Puerto Madero.",
    autor: "Dr. Ariel Merino",
    fecha: "Julio 2026",
    portada:
      "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,g_face,q_auto,f_auto/casos/carillas-resina-caries/transformacion-extrema-caries-carillas-resina-gingivectomia-laser-antes-despues-rostro-labios-portada-dr-ariel-merino-am-estetica-dental-buenos-aires",
    portadaAlt: "Antes y después de gingivectomía láser y diseño de sonrisa en resina — AM Estética Dental",
  },
  {
    slug: "straumann-vs-neodent-comparativa-implantes-dentales-premium",
    categoria: "Análisis Clínico",
    titulo: "Straumann vs. Neodent: ¿Cuáles son las diferencias reales entre los dos líderes en implantes dentales?",
    subtitulo:
      "Ambos sistemas pertenecen al mismo grupo suizo y representan la elite de la implantología digital de titanio. Analizamos qué los separa en términos de predictibilidad y costo.",
    autor: "Dr. Ariel Merino",
    fecha: "Julio 2026",
    portada:
      "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-intraoral-implantes-dentales-24-ceramicas-rehabilitacion-completa-dr-ariel-merino-am-estetica-dental-buenos-aires",
    portadaAlt: "Detalle intraoral de rehabilitación de implantes dentales en boca",
  },
  {
    slug: "expodent-2026-dr-ariel-merino-inteligencia-artificial-diseno-sonrisa",
    href: "/conferencias/expodent-2026-dr-ariel-merino-inteligencia-artificial-diseno-sonrisa",
    categoria: "Conferencia",
    titulo: "Expodent 2026 en La Rural: el Dr. Ariel Merino y la inteligencia artificial aplicada al diseño de sonrisa",
    subtitulo:
      "La presentación del Dr. Ariel Merino combinó planificación digital, experiencia clínica y una lectura concreta del rol de la IA en odontología estética.",
    autor: "Dr. Ariel Merino",
    fecha: "Junio 2026",
    portada:
      "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/expodent-2026/expodent-2026-dr-ariel-merino-charla-ia-odontologia-portada.jpg",
    portadaAlt: "Dr. Ariel Merino dando una charla de inteligencia artificial en Expodent 2026",
  },
  {
    slug: "odontologo-argentino-inteligencia-artificial-simular-sonrisa",
    categoria: "Tecnología Clínicas",
    titulo: "Odontólogo argentino usa inteligencia artificial para simular una sonrisa antes del tratamiento",
    subtitulo: "La herramienta permite generar una referencia visual inicial. Su utilidad no está en prometer un resultado, sino en abrir una conversación más concreta antes de la evaluación clínica.",
    autor: "Dr. Ariel Merino",
    fecha: "Junio 2026",
    portada: "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,g_face,q_auto,f_auto/casos/diseno-sonrisa-diastemas/diseno-sonrisa-cierre-diastemas-antes-despues-rostro-portada-dr-ariel-merino-am-estetica-dental-puerto-madero-buenos-aires",
    portadaAlt: "Antes y después de un caso de diseño de sonrisa documentado",
  },
  {
    slug: "inteligencia-artificial-diseno-sonrisa-limites-clinicos",
    categoria: "Tecnología Clínica",
    titulo: "IA y diseño de sonrisa: qué cambió y qué sigue dependiendo del odontólogo",
    subtitulo: "Dos años después de la nota de Forbes sobre IA aplicada a carillas, revisamos qué aporta la tecnología, dónde falla y por qué el diagnóstico clínico no se automatiza.",
    autor: "Dr. Ariel Merino",
    fecha: "Junio 2026",
    portada: "/images/diseno-digital-sonrisa/analisis-facial-diseno-sonrisa-digital-am.jpeg",
    portadaAlt: "Análisis facial digital para diseño de sonrisa con líneas guía",
  },
  {
    slug: "diseno-sonrisa-cierre-diastemas-viral-facebook-dr-ariel-merino",
    categoria: "Caso Clínico",
    titulo: "El caso que se viralizó antes de que existiera Instagram",
    subtitulo: "Diseño de sonrisa con cierre de diastemas y dientes conoidos. Primero en YouTube. Reconocido por profesores de odontología de todo el mundo.",
    autor: "Dr. Ariel Merino",
    fecha: "Abril 2026",
    portada: "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,g_face,q_auto,f_auto/casos/diseno-sonrisa-diastemas/diseno-sonrisa-cierre-diastemas-antes-despues-rostro-portada-dr-ariel-merino-am-estetica-dental-puerto-madero-buenos-aires",
    portadaAlt: "Diseño de sonrisa con cierre de diastemas antes y después — Dr. Ariel Merino AM Estética Dental",
  },
];

export default function HomePage() {
  const cover = ARTICULOS[0];

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.masthead}>
          <div>
            <h1>The Dental Review</h1>
            <p>Publicación especializada</p>
          </div>
          <div className={styles.headerDetails}>
            <span>Buenos Aires, Argentina</span>
            <nav aria-label="Navegación principal">
              <Link href="/noticias">Noticias</Link>
              <Link href="/acerca-de">Acerca de</Link>
            </nav>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <article className={styles.cover}>
          <Link
            href={ARTICULOS[0].href ?? `/casos/${ARTICULOS[0].slug}`}
            aria-labelledby="cover-title"
            className={styles.coverLink}
          >
            <div className={styles.coverCopy}>
              <h2 id="cover-title">{cover.titulo}</h2>
              <p>{cover.subtitulo}</p>
              <ul className={styles.byline}>
                <li>{cover.categoria}</li>
                <li>{cover.autor}</li>
                <li>{cover.fecha}</li>
              </ul>
              <span className={styles.read}>Leer artículo destacado</span>
            </div>
            <div className={styles.coverImage}>
              <Image
                src={cover.portada}
                alt={cover.portadaAlt}
                fill
                sizes="(max-width: 832px) 100vw, (max-width: 1264px) 50vw, 600px"
                priority
              />
            </div>
          </Link>
        </article>

        <div className={styles.articles}>
          {ARTICULOS.slice(1).map((art) => (
            <article key={art.slug}>
              <Link className={styles.articleLink} href={art.href ?? `/casos/${art.slug}`}>
                <div className={styles.articleImage}>
                  <Image
                    src={art.portada}
                    alt={art.portadaAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  />
                </div>
                <h2>{art.titulo}</h2>
                <p className={styles.category}>{art.categoria}</p>
                <p className={styles.articleLead}>{art.subtitulo}</p>
              </Link>
            </article>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
