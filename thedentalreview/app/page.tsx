import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SiteFooter from "./components/SiteFooter";
import { notaCarillas3D } from "./noticias/carillas-resina-impresas-3d-2027/nota";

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
  return (
    <div style={{ fontFamily: "var(--font-inter, Inter, sans-serif)" }}>

      <header style={{ borderBottom: "1px solid var(--paper-dim, #e8e4da)", padding: "20px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ fontSize: 9, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--muted, #6b6560)", marginBottom: 4 }}>
              Publicación especializada
            </div>
            <h1 style={{ fontFamily: "var(--font-playfair, Georgia, serif)", fontSize: 26, fontWeight: 700, letterSpacing: "-0.01em", margin: 0 }}>
              The Dental Review
            </h1>
          </div>
          <nav aria-label="Navegación principal" style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase" }}>
            <Link href="/noticias" style={{ color: "var(--muted)", textDecoration: "none" }}>Noticias</Link>
            <Link href="/acerca-de" style={{ color: "var(--muted)", textDecoration: "none" }}>Acerca de</Link>
            <span style={{ color: "var(--gold, #b8954a)", border: "1px solid var(--gold, #b8954a)", padding: "6px 14px", borderRadius: 2 }}>Buenos Aires · Argentina</span>
          </nav>
        </div>
      </header>

      <div style={{ height: 2, background: "linear-gradient(90deg, transparent, var(--gold, #b8954a), transparent)" }} />

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 24px" }}>

        {/* Artículo destacado */}
        <Link href={ARTICULOS[0].href ?? `/casos/${ARTICULOS[0].slug}`} style={{ textDecoration: "none", color: "inherit", display: "block", marginBottom: 64 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 48, alignItems: "center" }}>
            <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", borderRadius: 2 }}>
              <Image src={ARTICULOS[0].portada} alt={ARTICULOS[0].portadaAlt} fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: "cover" }} priority />
            </div>
            <div>
              <div style={{ fontSize: 9, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--gold, #b8954a)", marginBottom: 16 }}>
                {ARTICULOS[0].categoria} · Destacado
              </div>
              <h2 style={{ fontFamily: "var(--font-playfair, Georgia, serif)", fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 400, lineHeight: 1.15, marginBottom: 16 }}>
                {ARTICULOS[0].titulo}
              </h2>
              <p style={{ fontSize: 15, lineHeight: 1.75, color: "var(--muted, #6b6560)", marginBottom: 24 }}>
                {ARTICULOS[0].subtitulo}
              </p>
              <div style={{ fontSize: 11, color: "var(--muted, #6b6560)", letterSpacing: "0.12em", display: "flex", gap: 10 }}>
                <span>{ARTICULOS[0].autor}</span>
                <span>·</span>
                <span>{ARTICULOS[0].fecha}</span>
              </div>
            </div>
          </div>
        </Link>

        <div style={{ borderTop: "1px solid var(--paper-dim, #e8e4da)", marginBottom: 48 }} />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 40 }}>
          {ARTICULOS.slice(1).map((art) => (
            <article key={art.slug}>
              <Link href={art.href ?? `/casos/${art.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden", borderRadius: 2, marginBottom: 20 }}>
                  <Image src={art.portada} alt={art.portadaAlt} fill sizes="(max-width: 768px) 100vw, 40vw" style={{ objectFit: "cover" }} />
                </div>
                <div style={{ fontSize: 9, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--gold, #b8954a)", marginBottom: 10 }}>{art.categoria}</div>
                <h2 style={{ fontFamily: "var(--font-playfair, Georgia, serif)", fontSize: 22, fontWeight: 400, lineHeight: 1.3, marginBottom: 10 }}>{art.titulo}</h2>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--muted, #6b6560)" }}>{art.subtitulo}</p>
              </Link>
            </article>
          ))}
        </div>

      </main>

      <SiteFooter />

    </div>
  );
}
