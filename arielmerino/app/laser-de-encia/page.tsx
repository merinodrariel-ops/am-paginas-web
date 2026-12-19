import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "../site-data";
import { Footer, Hero, Nav, crema, oro } from "../ui";

const path = "/laser-de-encia";
const title = "Qué miro antes de indicar un láser de encía";

export const metadata: Metadata = {
  title: { absolute: title },
  description: "El Dr. Ariel Merino explica cómo evalúa el contorno de la encía antes de decidir si un láser de diodo puede aportar al diseño de sonrisa.",
  alternates: { canonical: SITE + path },
};

export default function LaserDeEnciaPage() {
  return (
    <>
      <Nav actual={path} />
      <Hero
        eyebrow="Criterio clínico · Dr. Ariel Merino"
        titulo={title}
        bajada="Qué observo en la sonrisa, la encía y el diente antes de elegir una técnica."
      />
      <article style={{ maxWidth: 760, margin: "0 auto", padding: "0 24px 64px", color: crema, lineHeight: 1.8 }}>
        <p style={{ marginBottom: 20 }}>Cuando alguien me dice que un diente se ve más corto que el de al lado, le pido que hable y que sonría. Me interesa ver qué pasa con el labio y con el borde de la encía cuando la cara se mueve. Una foto de frente es útil, pero hay información que aparece recién ahí.</p>
        <p style={{ marginBottom: 20 }}>Después reviso cuánta estructura dental se ve, dónde está el hueso y si la encía está sana. Si el tejido es lo que cambia la proporción y la evaluación indica que podemos intervenir en ese margen, el láser de diodo es una herramienta para remodelarlo. Si la diferencia viene de otro lugar, cambio el plan.</p>
        <p style={{ marginBottom: 20 }}>Cuando hay una restauración prevista, vuelvo a mirar el contorno en el control. Esa segunda mirada ayuda a decidir dónde debe terminar la restauración y cuándo conviene avanzar.</p>
        <p style={{ marginBottom: 20 }}>
          <Link
            href="https://www.amesteticadental.com/blog/gingivectomia-estetica-sonrisa-gingival-carillas"
            style={{ color: oro, textDecoration: "underline" }}
          >
            Leer la guía sobre gingivectomía y sonrisa gingival
          </Link>
        </p>
        <figure style={{ width: "100%", maxWidth: 340, margin: "24px auto" }}>
          <video
            src="https://res.cloudinary.com/drctvgyqd/video/upload/w_720,c_limit,q_auto:good,vc_h264,ac_aac/v1797715328/editorial/gingivectomia-laser-ariel-merino-voz.mp4"
            poster="https://res.cloudinary.com/drctvgyqd/video/upload/so_1,w_680,c_limit/v1797715328/editorial/gingivectomia-laser-ariel-merino-voz.jpg"
            aria-label="El Dr. Ariel Merino explica cuándo se usa el láser de diodo en la encía"
            controls
            playsInline
            preload="none"
            style={{ display: "block", width: "100%", height: "auto", aspectRatio: "9 / 16", border: 0, borderRadius: 8, background: "#141414" }}
          />
          <figcaption style={{ fontSize: 14, marginTop: 8 }}>
            Video de la serie Criterio clínico del Dr. Ariel Merino.{" "}
            <a href="https://www.youtube.com/shorts/PWPWq2ZsY44" style={{ textDecoration: "underline" }}>
              Ver en YouTube
            </a>
          </figcaption>
        </figure>

      </article>
      <Footer />
    </>
  );
}
