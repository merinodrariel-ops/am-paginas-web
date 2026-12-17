import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MATRICULA, PERSON_ID, SITE } from "../../site-data";
import { Footer, Hero, Jsonld, Nav, Seccion, breadcrumb, cremaDim, oro } from "../../ui";

const PATH = "/ia-en-la-consulta/diseno-sonrisa-impresion-3d";
const CANONICAL = SITE + PATH;
const TITLE = "Por qué incorporé la impresión 3D al diseño de sonrisa";
const DESCRIPTION = "Ariel Merino cuenta cómo combinó la planificación con el paciente y la impresión de ocho carillas ultrafinas de resina en Buenos Aires.";
const CASE_URL = "https://www.amesteticadental.com/casos/sonrisa-disenada-transformacion-con-8-carillas-ceramicas";
const PLAN = "https://res.cloudinary.com/drctvgyqd/image/upload/w_1000,c_limit,q_auto,f_auto/v1797466238/casos/sonrisa-disenada-transformacion-con-8-carillas-ceramicas/07-07-planificacion-3d-final-visualizacion-completa-del-proyecto-de-sonrisa-disenado-a-jpg.jpg";
const RESULT = "https://res.cloudinary.com/drctvgyqd/image/upload/w_1000,c_limit,q_auto,f_auto/v1797466232/casos/sonrisa-disenada-transformacion-con-8-carillas-ceramicas/03-03-comparativa-antes-y-despues-del-maxilar-superior-tras-el-tratamiento-con-carilla-jpg.jpg";
const paragraph = { maxWidth: 720, fontSize: 17, lineHeight: 1.8, color: cremaDim, marginBottom: 18 };

export const metadata: Metadata = {
  title: "Diseño de sonrisa e impresión 3D",
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: CANONICAL, type: "article", locale: "es_AR", images: [{ url: PLAN }] },
};

function ClinicalImage({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure style={{ maxWidth: 620, margin: "28px 0 0" }}>
      <Image src={src} alt={alt} width={640} height={640} sizes="(max-width: 700px) 90vw, 620px" style={{ display: "block", width: "100%", height: "auto" }} />
      <figcaption style={{ color: cremaDim, fontSize: 14, marginTop: 10 }}>{caption}</figcaption>
    </figure>
  );
}

export default function DisenoSonrisaImpresion3D() {
  return (
    <>
      <Jsonld data={breadcrumb([{ name: "Inicio", path: "/" }, { name: "IA en la consulta", path: "/ia-en-la-consulta" }, { name: TITLE, path: PATH }])} />
      <Jsonld data={{
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": CANONICAL + "#article",
        headline: TITLE,
        description: DESCRIPTION,
        author: { "@id": PERSON_ID },
        datePublished: "2026-12-16",
        image: [PLAN, RESULT],
        inLanguage: "es-AR",
        mainEntityOfPage: CANONICAL,
        citation: CASE_URL,
      }} />
      <Nav actual={PATH} />
      <main>
        <Hero eyebrow={`Odontología digital · Dr. Ariel Merino · ${MATRICULA}`} titulo={TITLE} bajada={DESCRIPTION} />

        <Seccion titulo="Primero, decidir juntos">
          <p style={paragraph}>Una de las partes que más disfruto del diseño de sonrisa es sentarme con el paciente frente a la pantalla. Le muestro qué cambiaría, vemos cómo se relacionan las proporciones y ajustamos el diseño juntos antes de fabricar las piezas.</p>
          <p style={paragraph}>Eso fue lo que me interesó de incorporar la impresión 3D al consultorio en Buenos Aires. En un mismo flujo puedo conversar el diseño con el paciente y trabajar con el laboratorio para convertirlo en láminas de resina muy finas cuando el caso lo permite.</p>
          <ClinicalImage src={PLAN} alt="Resultado en boca, malla digital y diseño de las ocho carillas de resina" caption="Planificación digital y resultado del mismo caso realizado en Puerto Madero." />
        </Seccion>

        <Seccion titulo="Ocho láminas y un objetivo concreto">
          <p style={paragraph}>En este caso imprimimos ocho carillas de entre 0,1 y 0,2 mm. Quería mejorar la sonrisa conservando la mayor cantidad posible de esmalte. El espesor de la carilla y la preparación del diente son decisiones distintas que tomo después de evaluar la forma, el color de base y la mordida.</p>
          <p style={paragraph}>Completamos el caso en tres a cuatro días. Para mí, el avance está en acortar el camino entre una idea que el paciente entiende y el trabajo que hacemos en clínica.</p>
          <ClinicalImage src={RESULT} alt="Antes y después del maxilar superior con ocho carillas de resina impresas en 3D" caption="Comparación intraoral antes y después del tratamiento." />
          <p style={{ marginTop: 26 }}><Link href={CASE_URL} style={{ color: oro, textUnderlineOffset: 4 }}>Ver la planificación y las imágenes del caso en AM Estética Dental</Link></p>
        </Seccion>
      </main>
      <Footer />
    </>
  );
}
