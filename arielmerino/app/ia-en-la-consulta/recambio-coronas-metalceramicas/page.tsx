import type { Metadata } from "next";
import Image from "next/image";
import { MATRICULA, SITE } from "../../site-data";
import { Nav, Hero, Footer, CtaWhatsapp, Jsonld, breadcrumb, crema, cremaDim, serif, oro } from "../../ui";

const PATH = "/ia-en-la-consulta/recambio-coronas-metalceramicas";
const CANONICAL = `${SITE}${PATH}`;
const CDN = "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/v1796393920/casos/recambio-coronas-metal-ceramica";
const FOTO_INTRAORAL = `${CDN}/mtuma639uxqx6ozepgqs.jpg`;
const FOTO_3D = "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/v1796393921/casos/recambio-coronas-metal-ceramica/vduzhu2qjn8dvao8dcwo.jpg";

export const metadata: Metadata = {
  title: "Recambio de coronas metalocerámicas: por qué cuesta tanto | Dr. Ariel Merino",
  description:
    "Qué hace difícil recambiar una corona metalocerámica que deja ver el metal en la encía, y cómo se planifica un recambio de 10 dientes superiores con flujo digital 3D.",
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "Recambio de coronas metalocerámicas: el desafío de la línea metálica | Dr. Ariel Merino",
    description:
      "Un caso de recambio de coronas, la aureola metálica en la encía y el flujo digital completo: escáner 3D, impresión 3D y fresado CAD/CAM.",
    url: CANONICAL,
    locale: "es_AR",
    type: "article",
    images: [{ url: FOTO_INTRAORAL }],
  },
};

const articuloSchema = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "@id": `${CANONICAL}#article`,
  headline: "Recambio de coronas metalocerámicas: el desafío de la línea metálica en la encía",
  description:
    "Análisis técnico del recambio de coronas metalocerámicas con borde metálico visible, con diseño digital de sonrisa de 10 dientes superiores.",
  author: { "@type": "Person", name: "Ariel Merino", url: "https://www.arielmerino.com" },
  datePublished: "2026-12-04",
  inLanguage: "es-AR",
  mainEntityOfPage: CANONICAL,
};

export default function RecambioCoronas() {
  return (
    <>
      <Jsonld data={breadcrumb([{ name: "Inicio", path: "/" }, { name: "IA y Tecnología", path: "/ia-en-la-consulta" }, { name: "Recambio de coronas metalocerámicas", path: PATH }])} />
      <Jsonld data={articuloSchema} />

      <Nav actual={PATH} />

      <Hero
        eyebrow={`Protocolo clínico · Odontología digital · ${MATRICULA}`}
        titulo="Recambio de coronas metalocerámicas:"
        destacado="el desafío de la línea metálica."
        bajada="Por qué es uno de los trabajos más difíciles de la estética dental, qué se ve en la encía cuando el metal queda a la vista y cómo se planifica un recambio de 10 dientes superiores."
      />

      <article style={{ background: "#0a0a0a", color: crema, padding: "3rem 1.5rem" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", fontSize: "1.15rem", lineHeight: "1.8" }}>

          <div style={{ marginBottom: "3rem", borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(201,169,110,0.3)" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "4/3", background: "#000" }}>
              <Image
                src={FOTO_INTRAORAL}
                alt="Vista intraoral antes y después del recambio: borde metálico de la corona anterior frente a la encía integrada — Dr. Ariel Merino"
                fill
                style={{ objectFit: "cover" }}
                priority
              />
            </div>
            <div style={{ padding: "12px 20px", background: "#141414", fontSize: "0.85rem", color: cremaDim }}>
              Antes y después: el borde metálico de la corona anterior, y la encía integrada tras el recambio.
            </div>
          </div>

          <p style={{ fontSize: "1.3rem", color: "#fff", fontStyle: "italic", borderLeft: `3px solid ${oro}`, paddingLeft: "1.5rem", margin: "2.5rem 0" }}>
            «Recambiar una corona vieja no es solo reemplazar una pieza. Es lograr que el conjunto vuelva a verse como un solo diente sano, sin que el paciente note que hubo un cambio.»
          </p>

          <h2 style={{ fontFamily: serif, fontSize: "2rem", color: "#fff", marginTop: "3rem", marginBottom: "1rem" }}>
            1. La línea gris que la gente odia
          </h2>
          <p>
            Con los años, el metal de una corona metalocerámica puede quedar visible en el borde de la encía. Es la queja que más escucho en consulta de quien ya tuvo una rehabilitación anterior: el diente parece correcto, pero se ve una aureola oscura que delata el metal.
          </p>
          <p>
            Esa línea no siempre viene de una mala corona. Muchas veces la encía se retrae, cambia de color o queda más fina, y el metal que antes estaba escondido aparece. Por eso el problema tiene dos partes: el color del material y la relación con el tejido gingival.
          </p>

          <h2 style={{ fontFamily: serif, fontSize: "2rem", color: "#fff", marginTop: "3rem", marginBottom: "1rem" }}>
            2. Por qué el recambio es tan difícil
          </h2>
          <p>
            Un recambio exige igualar varias cosas a la vez, en una boca que ya tiene una historia:
          </p>
          <ul style={{ paddingLeft: "1.5rem", marginBottom: "2rem" }}>
            <li style={{ marginBottom: "0.5rem" }}>
              <strong>Color y translucidez:</strong> el zirconio y el disilicato de litio no se comportan igual. Hay que combinarlos para que la luz atraviese las piezas de manera natural.
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <strong>Contorno gingival:</strong> el margen de la nueva corona tiene que quedar donde la encía lo sostiene, sin dejar una nueva línea a la vista.
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <strong>Armonía de la sonrisa:</strong> si cambia una pieza, cambia la comparación con las vecinas. Por eso en este caso se diseñaron los 10 dientes superiores.
            </li>
          </ul>

          <h2 style={{ fontFamily: serif, fontSize: "2rem", color: "#fff", marginTop: "3rem", marginBottom: "1rem" }}>
            3. El flujo digital que usamos
          </h2>
          <p>
            Primero se hace un escaneo intraoral 3D y se diseña la sonrisa completa en software, antes de tocar un diente. Así se define cómo debe verse el resultado, y se prueba en boca antes de fabricar la versión final.
          </p>

          <div style={{ margin: "2.5rem 0", borderRadius: "14px", overflow: "hidden", border: "1px solid rgba(201,169,110,0.2)" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "1/1" }}>
              <Image
                src={FOTO_3D}
                alt="Secuencia inicial, diseño digital 3D y final de los 10 dientes superiores"
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
            <div style={{ padding: "10px 18px", background: "#141414", fontSize: "0.8rem", color: cremaDim }}>
              Secuencia: estado inicial, diseño digital 3D y resultado final.
            </div>
          </div>

          <p>
            Las restauraciones se fabrican con impresión 3D para la prueba y fresado CAD/CAM para la pieza definitiva. Combinamos coronas de zirconio con carillas de disilicato de litio, según la función y el color de cada diente.
          </p>

          <h2 style={{ fontFamily: serif, fontSize: "2rem", color: "#fff", marginTop: "3rem", marginBottom: "1rem" }}>
            4. Qué se ve al final
          </h2>
          <p>
            El resultado recupera la línea media, disimula el borde metálico y armoniza el color de toda la sonrisa. La diferencia se nota en el rostro, no solo en los dientes.
          </p>
          <p>
            Cada caso requiere diagnóstico individual. Un recambio así se planifica con fotos, escaneo y un plan por escrito antes de empezar.
          </p>

          <div style={{ marginTop: "3rem", textAlign: "center" }}>
            <CtaWhatsapp mensaje="Hola Dr. Merino, tengo coronas viejas con una línea metálica en la encía y quiero una evaluación" texto="Consultar por un recambio" />
          </div>
        </div>
      </article>

      <Footer />
    </>
  );
}
