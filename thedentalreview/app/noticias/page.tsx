import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../components/SiteFooter";
import { notaCarillas3D } from "./carillas-resina-impresas-3d-2027/nota";

export const metadata: Metadata = {
  title: "Noticias de odontología estética y digital",
  description: "Actualidad, tecnología, mercado y técnicas emergentes en odontología estética, implantología y rehabilitación oral.",
  alternates: { canonical: "https://www.thedentalreview.com/noticias" },
};

// Todas las notas publicadas. El índice es el único enlace interno que alcanza
// a cada nota: si una no figura acá, queda huérfana para el rastreador.
// Al publicar una nota nueva hay que agregarla en este array Y en app/sitemap.ts.
const NEWS = [
  notaCarillas3D,
  {
    href: "/noticias/alineadores-memoria-de-forma-impresion-3d-directa-2026",
    title: "Alineadores con memoria de forma: el salto del termoformado a la impresión 3D directa",
    description: "Polímeros con memoria de forma (SMP), activación por temperatura intraoral y calibración de espesor por vóxeles: la biomecánica ortodóncica entra en su fase aditiva definitiva.",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/v1791888815/alineadores/alineador-impreso-3d-memoria-de-forma-am.jpg",
    alt: "Alineador transparente impreso en 3D con tecnología de memoria de forma",
  },
  {
    href: "/conferencias/cou-2026-dr-ariel-merino-innovacion-estetica-dental-odontologia-digital",
    title: "COU 2026: vanguardia en estética dental y odontología digital en Montevideo",
    description: "El Dr. Ariel Merino disertó en el Congreso Odontológico Uruguayo, invitado por la AOU en su 80° aniversario, ante unos 800 profesionales.",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,g_auto,q_auto,f_auto/casos/cou-2026/cou-2026-dr-ariel-merino-selfie-publico-charla-innovacion-estetica-dental.jpg",
    alt: "Dr. Ariel Merino con el público de su charla en el Congreso Odontológico Uruguayo 2026",
  },
  {
    href: "/noticias/resinas-3d-carillas-dentales-fin-tecnica-manual-2026",
    title: "Resinas impresas en 3D: ¿el fin de la técnica a mano alzada en estética dental?",
    description: "La combinación de fotopolímeros híbridos con más del 60% de carga cerámica y sistemas de escaneo óptico plantea un debate que divide aguas en la odontología restauradora.",
    image: "https://i.ytimg.com/vi/QzcwYPHyYDU/maxresdefault.jpg",
    alt: "Carillas impresas en resina 3D sostenidas por el Dr. Ariel Merino en AM Estética Dental",
  },
  {
    href: "/noticias/pacientes-llegan-con-sonrisa-generada-por-ia",
    title: "Los pacientes llegan con la sonrisa ya diseñada por IA",
    description: "Cinco de cada diez primeras consultas de una clínica porteña se originan hoy en una conversación con un asistente de inteligencia artificial. Hace seis meses la categoría no existía.",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,g_center,q_auto,f_auto/articulos/ia-en-el-consultorio/dr-ariel-merino-explica-diseno-de-sonrisa-sobre-imagen-de-ia.jpg",
    alt: "Un odontólogo señala sobre la pantalla de un teléfono la imagen de sonrisa que el paciente generó con inteligencia artificial",
  },
  {
    href: "/noticias/dyson-cepillo-dientes-camara-ia-2026",
    title: "Dyson entra en la higiene bucal: un cepillo con cámara, IA e irrigador",
    description: "Retroalimentación visual en tiempo real por unos US$ 500. Qué aporta de verdad y dónde termina la evidencia.",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,q_auto,f_auto/noticias/imagen-1788675695725",
    alt: "Cepillo de dientes eléctrico blanco sobre fondo neutro con un arco de gotas de agua",
  },
  {
    href: "/noticias/ia-diagnostico-odontologico",
    title: "Inteligencia artificial en diagnóstico: más patología detectada",
    description: "Los sistemas asistidos por IA elevan la sensibilidad diagnóstica en radiografía y tomografía dental.",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,q_auto,f_auto/casos/expodent-2026/expodent-2026-dr-ariel-merino-charla-ia-odontologia-portada.jpg",
    alt: "Presentación sobre inteligencia artificial aplicada a la odontología",
  },
  {
    href: "/noticias/implantes-ceramica-zirconio-2026",
    title: "Implantes de cerámica: el zirconio busca su lugar frente al titanio",
    description: "Estética del margen gingival, biocompatibilidad y los límites que todavía tiene la evidencia a largo plazo.",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,q_auto,f_auto/noticias/imagen-1788675731018",
    alt: "Pilar cerámico de zirconio para implante dental sobre superficie neutra",
  },
  {
    href: "/noticias/estetica-dental-uruguay-montevideo-carrasco-2026",
    title: "Montevideo entra al mapa de la estética dental premium",
    description: "El corredor odontológico rioplatense se reconfigura: ahora son las clínicas las que cruzan el río.",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,q_auto,f_auto/casos/carillas-sin-ortodoncia/diseno-sonrisa-carillas-labios-frontal-antes-despues-am-estetica-dental",
    alt: "Resultado de diseño de sonrisa con carillas cerámicas",
  },
  {
    href: "/noticias/carillas-ultrafinas-additive-dentistry-2026",
    title: "Cada vez se lima menos: el auge de las carillas ultrafinas en 2026",
    description: "La odontología aditiva y la resina impresa en 3D empujan el límite de lo conservador.",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,q_auto,f_auto/casos/diseno-sonrisa-diastemas/fragmentos-ceramicos-lentes-contacto-dental-dedo-escala-carillas-am-dr-ariel-merino-am-estetica-dental",
    alt: "Carilla dental ultrafina sostenida sobre la yema de un dedo",
  },
  {
    href: "/noticias/mercado-implantes-dentales-digital-2026",
    title: "El implante dental se vuelve digital: un mercado rumbo a los US$ 12.600 millones",
    description: "La planificación digital, la inteligencia artificial y la impresión 3D redefinen el sector.",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-intraoral-implantes-dentales-24-ceramicas-rehabilitacion-completa-dr-ariel-merino-am-estetica-dental-buenos-aires",
    alt: "Rehabilitación oral con implantes dentales y restauraciones cerámicas",
  },
  {
    href: "/noticias/nobel-biocare-s-series-implantologia-2026",
    title: "Nobel Biocare S Series: una nueva era en diseño de implantes",
    description: "Una única conexión protésica para toda la plataforma. Qué cambia en el flujo clínico.",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,q_auto,f_auto/casos/rehabilitacion-completa-sonrisa/rehabilitacion-oral-completa-antes-despues-rostro-labios-portada-carillas-coronas-implantes-dr-ariel-merino-am-estetica-dental-puerto-madero-buenos-aires.png",
    alt: "Rehabilitación oral completa con coronas e implantes dentales",
  },
  {
    href: "/noticias/ia-diseno-sonrisa-digital-dsd-2026",
    title: "IA y diseño digital de sonrisa: cuando el paciente prefiere el diseño de la máquina",
    description: "Hasta dónde llega el algoritmo en la planificación estética y dónde empieza el criterio clínico.",
    image: "https://res.cloudinary.com/drctvgyqd/image/upload/w_1200,h_800,c_fill,q_auto,f_auto/casos/diseno-sonrisa-diastemas/diseno-sonrisa-cierre-diastemas-antes-despues-rostro-portada-dr-ariel-merino-am-estetica-dental-puerto-madero-buenos-aires.png",
    alt: "Diseño de sonrisa con cierre de diastemas, antes y después",
  },
];

export default function NoticiasPage() {
  return (
    <div style={{ fontFamily: "var(--font-inter, Inter, sans-serif)" }}>
      <header style={{ borderBottom: "1px solid var(--paper-dim)", padding: "20px 24px" }}>
        <div style={{ maxWidth: 1040, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
          <Link href="/" style={{ color: "inherit", textDecoration: "none", fontFamily: "var(--font-playfair, Georgia, serif)", fontSize: 24, fontWeight: 700 }}>The Dental Review</Link>
          <Link href="/acerca-de" style={{ color: "var(--muted)", textDecoration: "none", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase" }}>Acerca de</Link>
        </div>
      </header>
      <main style={{ maxWidth: 1040, margin: "0 auto", padding: "72px 24px" }}>
        <p style={{ color: "var(--gold)", textTransform: "uppercase", letterSpacing: "0.32em", fontSize: 10, marginBottom: 18 }}>Actualidad</p>
        <h1 style={{ fontFamily: "var(--font-playfair, Georgia, serif)", fontWeight: 400, fontSize: "clamp(42px, 7vw, 68px)", lineHeight: 1.08, marginBottom: 20 }}>Noticias de odontología</h1>
        <p style={{ maxWidth: 680, color: "var(--muted)", fontSize: 17, lineHeight: 1.7, marginBottom: 56 }}>Tecnología, mercado y nuevas formas de pensar la estética dental y la rehabilitación oral.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 40 }}>
          {NEWS.map((item) => (
            <article key={item.href}>
              <Link href={item.href} style={{ color: "inherit", textDecoration: "none" }}>
                <div style={{ position: "relative", aspectRatio: "16/10", overflow: "hidden", marginBottom: 22 }}>
                  <Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 50vw" style={{ objectFit: "cover" }} />
                </div>
                <h2 style={{ fontFamily: "var(--font-playfair, Georgia, serif)", fontSize: 28, lineHeight: 1.25, fontWeight: 500, marginBottom: 12 }}>{item.title}</h2>
                <p style={{ color: "var(--muted)", fontSize: 15, lineHeight: 1.7 }}>{item.description}</p>
              </Link>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
