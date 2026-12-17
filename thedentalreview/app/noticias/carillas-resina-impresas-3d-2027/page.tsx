import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Firma, { autorSchema } from "../../components/Firma";
import SiteFooter from "../../components/SiteFooter";
import { notaCarillas3D as nota } from "./nota";

const SITE = "https://www.thedentalreview.com";
const CANONICAL = SITE + nota.href;
const CASE_URL = "https://www.amesteticadental.com/casos/sonrisa-disenada-transformacion-con-8-carillas-ceramicas";
const REVIEW = "https://pubmed.ncbi.nlm.nih.gov/38551205/";
const FOLLOW_UP = "https://doi.org/10.1111/jerd.13491";
const PLAN = "https://res.cloudinary.com/drctvgyqd/image/upload/w_1000,c_limit,q_auto,f_auto/v1797466238/casos/sonrisa-disenada-transformacion-con-8-carillas-ceramicas/07-07-planificacion-3d-final-visualizacion-completa-del-proyecto-de-sonrisa-disenado-a-jpg.jpg";
const RESULT = "https://res.cloudinary.com/drctvgyqd/image/upload/w_1000,c_limit,q_auto,f_auto/v1797466232/casos/sonrisa-disenada-transformacion-con-8-carillas-ceramicas/03-03-comparativa-antes-y-despues-del-maxilar-superior-tras-el-tratamiento-con-carilla-jpg.jpg";
const paragraph = { fontSize: 17, lineHeight: 1.8, margin: "0 0 20px" };
const heading = { fontFamily: "var(--font-playfair, Georgia, serif)", fontWeight: 500, fontSize: "clamp(23px, 3vw, 30px)", margin: "38px 0 15px" };
const link = { color: "inherit", textDecoration: "underline", textUnderlineOffset: 4 };

export const metadata: Metadata = {
  title: nota.title,
  description: nota.description,
  alternates: { canonical: CANONICAL },
  openGraph: { title: nota.title, description: nota.description, url: CANONICAL, type: "article", publishedTime: nota.date, images: [{ url: nota.image, alt: nota.alt }] },
};

function ClinicalImage({ src, alt, caption, preload }: { src: string; alt: string; caption: string; preload?: boolean }) {
  return (
    <figure style={{ margin: "28px 0", maxWidth: 600 }}>
      <Image src={src} alt={alt} width={640} height={640} sizes="(max-width: 700px) 90vw, 600px" preload={preload} style={{ width: "100%", height: "auto", display: "block" }} />
      <figcaption style={{ fontSize: 13, lineHeight: 1.6, color: "var(--muted)", marginTop: 9 }}>{caption}</figcaption>
    </figure>
  );
}

export default function CarillasResina2027() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": CANONICAL + "#article",
    headline: nota.title,
    description: nota.description,
    datePublished: nota.date,
    author: autorSchema,
    publisher: { "@type": "Organization", name: "The Dental Review", url: SITE },
    image: [nota.image, PLAN, RESULT],
    inLanguage: "es-AR",
    mainEntityOfPage: CANONICAL,
    citation: [REVIEW, FOLLOW_UP, CASE_URL],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header style={{ borderBottom: "1px solid var(--paper-dim)", padding: "18px 24px" }}>
        <div style={{ maxWidth: 1040, margin: "0 auto", display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <Link href="/" style={{ ...link, fontFamily: "var(--font-playfair, Georgia, serif)", fontSize: 22, textDecoration: "none" }}>The Dental Review</Link>
          <Link href="/noticias" style={link}>Noticias</Link>
        </div>
      </header>
      <main style={{ maxWidth: 744, margin: "0 auto", padding: "52px 24px 68px" }}>
        <article>
          <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 16 }}>Tecnología clínica · <time dateTime={nota.date}>16 de diciembre de 2026</time></p>
          <h1 style={{ fontFamily: "var(--font-playfair, Georgia, serif)", fontWeight: 400, fontSize: "clamp(34px, 5vw, 52px)", lineHeight: 1.13, marginBottom: 18 }}>{nota.title}</h1>
          <p style={{ ...paragraph, color: "var(--muted)" }}>{nota.description}</p>
          <Firma seccion="Perspectivas para 2027" />

          <ClinicalImage src={nota.image} alt={nota.alt} caption="Diseño con soportes de impresión y resultado en boca. Caso de AM Estética Dental, Buenos Aires." preload />

          <p style={paragraph}>En la impresión directa, el diseño digital se convierte en la propia restauración de resina. En 2027, una forma de seguir su evolución será mirar qué publican los equipos clínicos después de la colocación. El espesor muestra lo que se puede fabricar. El seguimiento muestra cómo se comporta esa pieza en boca.</p>

          <h2 style={heading}>Qué aporta un caso de ocho carillas</h2>
          <p style={paragraph}>AM Estética Dental documentó en Puerto Madero un diseño revisado con el paciente antes de fabricar ocho carillas de resina de 0,1 a 0,2 mm. El equipo planteó una intervención conservadora con el esmalte y completó ese caso en tres a cuatro días. Las imágenes permiten seguir el paso del diseño al resultado inicial. <Link href={CASE_URL} style={link}>Ver el caso documentado</Link>.</p>

          <ClinicalImage src={PLAN} alt="Resultado clínico, malla digital y diseño de las carillas del caso de Buenos Aires" caption="Tres vistas del mismo caso. La malla del centro muestra la geometría de las piezas antes de imprimir." />

          <h2 style={heading}>Qué puede sostener la evidencia</h2>
          <p style={paragraph}>Una revisión sistemática de 2024 concluyó que es factible fabricar restauraciones de entre 0,1 y 0,2 mm con tecnología aditiva. La revisión incluyó trabajos sobre distintos tipos de restauración y señaló la susceptibilidad a las manchas como un aspecto por mejorar. <Link href={REVIEW} style={link}>Leer la revisión sistemática</Link>.</p>
          <p style={paragraph}>En 2025, Higashi y colaboradores publicaron un caso de restauraciones de resina impresas con dos años de seguimiento. Ese diseño de estudio describe la evolución de un paciente. Para estimar cuánto duran estas restauraciones en distintos casos, hacen falta series más amplias y comparaciones clínicas por material. <Link href={FOLLOW_UP} style={link}>Ver el seguimiento de dos años</Link>.</p>

          <ClinicalImage src={RESULT} alt="Comparación intraoral del maxilar superior antes y después de colocar las carillas de resina" caption="Antes y después del caso de AM. Las fotos ilustran el resultado inicial del tratamiento." />

          <h2 style={heading}>Qué datos conviene mirar en 2027</h2>
          <p style={paragraph}>Además del espesor, vale la pena pedir que los trabajos informen qué resina se usó, cuánta preparación se hizo y cómo evolucionaron el color y los márgenes. También importa saber si hubo fracturas, desprendimientos o reparaciones durante los controles. Con esos datos se puede discutir en qué casos la impresión directa aporta una ventaja clínica concreta.</p>
          <p style={{ ...paragraph, fontSize: 14, color: "var(--muted)", borderTop: "1px solid var(--paper-dim)", paddingTop: 18, marginTop: 34 }}>The Dental Review es editada por el equipo de AM Estética Dental. El caso de Buenos Aires fue realizado en esa clínica.</p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
