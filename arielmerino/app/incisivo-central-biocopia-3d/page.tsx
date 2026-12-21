import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "../site-data";
import { Footer, Hero, Nav, crema, oro } from "../ui";

const path = "/incisivo-central-biocopia-3d";
const title = "La forma ya estaba en la boca";

export const metadata: Metadata = {
  title: { absolute: title + " | Dr. Ariel Merino" },
  description: "Cómo usé el otro incisivo central como modelo 3D para restaurar una sola paleta.",
  alternates: { canonical: SITE + path },
  openGraph: { type: "article", images: ["https://res.cloudinary.com/drctvgyqd/image/upload/v1797797293/casos/incisivo-central-biocopia-3d/comparativa-frontal.jpg"] },
};

export default function IncisivoCentralPage() {
  return (
    <>
      <Nav actual={path} />
      <Hero eyebrow="Criterio clínico · Dr. Ariel Merino" titulo={title}
        bajada="¿Cómo hago para que una sola paleta se parezca a la de al lado?" />
      <article style={{ maxWidth: 720, margin: "0 auto", padding: "0 24px 64px", color: crema, lineHeight: 1.8 }}>
        <figure style={{ maxWidth: 480, margin: "24px auto" }}>
          <Image src="https://res.cloudinary.com/drctvgyqd/image/upload/v1797797293/casos/incisivo-central-biocopia-3d/comparativa-frontal.jpg" alt="Comparación frontal de la sonrisa antes y después de restaurar un incisivo central" width={1440} height={1797} sizes="(max-width: 720px) 94vw, 660px" style={{ width: "100%", height: "auto", display: "block" }} />
          <figcaption>Comparación frontal del caso, documentado en 2021.</figcaption>
        </figure>
        <p style={{ marginBottom: 24 }}>En la comparativa, te propongo mirar primero la línea del medio y seguir el borde de cada paleta. Cuando trabajé este caso, tomé la forma del incisivo de al lado como referencia y la trasladé al diseño en 3D. Después fresamos la pieza y trabajamos los matices del acabado.</p>
        <Link href="https://www.thedentalreview.com/casos/incisivo-central-biocopia-3d" style={{ color: oro, textDecoration: "underline" }}>
          Ver las imágenes del diseño y el resultado
        </Link>
      </article>
      <Footer />
    </>
  );
}
