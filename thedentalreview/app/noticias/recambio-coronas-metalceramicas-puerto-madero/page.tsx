import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "../../components/SiteFooter";
import Firma, { autorSchema } from "../../components/Firma";

const CANONICAL = "https://www.thedentalreview.com/noticias/recambio-coronas-metalceramicas-puerto-madero";
const CASO_AM = "https://www.amesteticadental.com/casos/recambio-coronas-metalceramicas-linea-metalica-encia";

export const metadata: Metadata = {
  title: "Recambio de coronas metalocerámicas: el desafío de la línea gris en la encía",
  description:
    "Una clínica de Puerto Madero documentó el recambio de coronas metalocerámicas con borde metálico visible. Qué hace difícil el caso y cómo se planificó con flujo digital.",
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "Recambio de coronas metalocerámicas: el desafío de la línea gris",
    description:
      "Caso de odontología digital en Buenos Aires: recambio de 10 dientes superiores con zirconio y disilicato de litio.",
    url: CANONICAL,
    type: "article",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: "Recambio de coronas metalocerámicas: el desafío de la línea gris en la encía",
  description:
    "Cobertura de un caso de recambio de coronas metalocerámicas con diseño digital de sonrisa en Puerto Madero.",
  author: autorSchema,
  publisher: { "@type": "Organization", name: "The Dental Review", url: "https://www.thedentalreview.com" },
  inLanguage: "es-AR",
  mainEntityOfPage: CANONICAL,
};

const s = (obj: object) => JSON.stringify(obj);

export default function NoticiaRecambioCoronas() {
  const p = (text: React.ReactNode) => (
    <p style={{ fontSize: 17, lineHeight: 1.85, color: "var(--ink, #0e0e0e)", marginBottom: 24 }}>{text}</p>
  );
  const h2 = (text: string) => (
    <h2 style={{ fontFamily: "var(--font-playfair, Georgia, serif)", fontSize: 26, fontWeight: 400, marginBottom: 16, marginTop: 44 }}>{text}</h2>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: s(schema) }} />

      <div style={{ fontFamily: "var(--font-inter, Inter, sans-serif)" }}>
        <header style={{ borderBottom: "1px solid var(--paper-dim, #e8e4da)", padding: "16px 0" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
            <Link href="/" style={{ fontFamily: "var(--font-playfair, Georgia, serif)", fontSize: 20, fontWeight: 700, textDecoration: "none", color: "var(--ink, #0e0e0e)" }}>
              The Dental Review
            </Link>
          </div>
        </header>
        <div style={{ height: 2, background: "linear-gradient(90deg, transparent, var(--gold, #b8954a), transparent)" }} />

        <main style={{ maxWidth: 720, margin: "0 auto", padding: "60px 24px" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 20 }}>
            <span style={{ fontSize: 9, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--gold, #b8954a)" }}>Caso clínico</span>
            <span style={{ color: "var(--paper-dim, #e8e4da)" }}>·</span>
            <span style={{ fontSize: 11, color: "var(--muted, #6b6560)", letterSpacing: "0.1em" }}>Odontología digital</span>
          </div>

          <h1 style={{ fontFamily: "var(--font-playfair, Georgia, serif)", fontSize: 38, fontWeight: 400, lineHeight: 1.2, marginBottom: 24, color: "var(--ink, #0e0e0e)" }}>
            Recambio de coronas metalocerámicas: el desafío de la línea gris en la encía
          </h1>
          <p style={{ fontSize: 19, lineHeight: 1.6, color: "var(--muted, #6b6560)", marginBottom: 40, fontStyle: "italic" }}>
            Una clínica de Puerto Madero documentó el recambio de una rehabilitación anterior en 10 dientes superiores, con diseño digital previo y zirconio combinado con disilicato de litio.
          </p>

          {p("El metal de una corona antigua puede quedar a la vista en el borde de la encía con el paso de los años. Es uno de los problemas más frecuentes de las rehabilitaciones anteriores y uno de los más difíciles de resolver: la corona nueva debe igualar el color, la translucidez y el contorno de la encía al mismo tiempo.")}

          {h2("Un problema común con una solución técnica exigente")}
          {p("En la estética dental, el recambio de una corona metalocerámica no se limita a reemplazar una pieza. El nuevo trabajo debe integrarse con las piezas vecinas, con la línea gingival y con la expresión del rostro. Un error de color o de contorno vuelve a delatar la restauración.")}
          {p("El caso que documentó la clínica de Puerto Madero es un ejemplo de esa complejidad: no se reemplazó una corona aislada, sino una sonrisa completa de 10 dientes superiores.")}

          {h2("Diseño digital antes de tallar")}
          {p("El proceso empezó con un escaneo intraoral 3D y el diseño digital de la sonrisa. Ese diseño permite definir la forma y la posición de cada pieza antes de intervenir, y se prueba en boca con una impresión 3D de prueba.")}
          {p("Las restauraciones finales se fabricaron con fresado CAD/CAM en laboratorio propio. Se combinaron coronas de zirconio con carillas de disilicato de litio, según la función y el color de cada diente, para lograr un equilibrio de tono en el conjunto.")}

          {h2("Qué se resolvió")}
          {p("El resultado recupera la línea media, disimula el borde metálico y armoniza el color de la sonrisa con el rostro. Según la clínica, la diferencia se percibe en la expresión completa del paciente.")}
          {p("Como en cualquier caso clínico, el resultado corresponde a una situación particular. Cada rehabilitación requiere diagnóstico individual y planificación previa.")}

          {h2("Más información")}
          {p(<>El caso completo, con sus fotografías y la descripción del proceso, está publicado en{" "}
            <a href={CASO_AM} target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold, #b8954a)", textDecoration: "underline", textUnderlineOffset: 3 }}>
              amesteticadental.com
            </a>.</>)}

          <Firma seccion={"Caso clínico · Odontología digital"} />
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
