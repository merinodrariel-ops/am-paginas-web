import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../../components/SiteFooter";

const url = "https://www.thedentalreview.com/casos/incisivo-central-biocopia-3d";
const title = "Restauración de un incisivo central con biocopia 3D";
const description = "El Dr. Ariel Merino usó la forma del incisivo central vecino como referencia 3D para diseñar y fresar una restauración unitaria.";
const cover = "https://res.cloudinary.com/drctvgyqd/image/upload/v1797797293/casos/incisivo-central-biocopia-3d/comparativa-frontal.jpg";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "article", url, title, description, images: [{ url: cover, alt: "Comparación frontal de la sonrisa antes y después de restaurar un incisivo central" }] },
};

export default function IncisivoCentralPage() {
  return (
    <>
      <header style={{ maxWidth: 1100, margin: "0 auto", padding: "16px 24px" }}>
        <Link href="/">The Dental Review</Link>
      </header>
      <main style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px 64px" }}>
        <article style={{ fontSize: 17, lineHeight: 1.8 }}>
          <p>Técnica clínica · Caso documentado en septiembre de 2021</p>
          <h1 style={{ fontFamily: "var(--font-playfair, Georgia, serif)", fontSize: "clamp(30px, 6vw, 46px)", lineHeight: 1.15, margin: "16px 0" }}>{title}</h1>
          <p>{description}</p>
          <p>¿Cómo se compara una sola paleta restaurada con la de al lado? En las fotos, mirá dónde se encuentran los dos dientes en el centro y cómo se acompañan sus bordes.</p>
          <figure style={{ maxWidth: 540, margin: "24px auto 32px" }}>
            <Image src="https://res.cloudinary.com/drctvgyqd/image/upload/v1797797293/casos/incisivo-central-biocopia-3d/comparativa-frontal.jpg" alt="Comparación frontal de la sonrisa antes y después de restaurar un incisivo central" width={1440} height={1797} sizes="(max-width: 720px) 94vw, 660px" style={{ width: "100%", height: "auto", display: "block" }} priority />
            <figcaption>Comparativa frontal de la sonrisa.</figcaption>
          </figure>
          <h2 style={{ marginTop: 32, fontSize: 24 }}>El diente de al lado como modelo</h2>
          <p>El Dr. Ariel Merino restauró un solo incisivo central. Para diseñarlo tomó la forma del otro incisivo central, ubicado justo al otro lado de la línea media.</p>
          <h2 style={{ marginTop: 32, fontSize: 24 }}>Qué se copió en 3D</h2>
          <p>La biocopia se hizo en Exocad. El equipo trasladó la forma tridimensional del incisivo vecino al diseño de la restauración. Esa referencia permite trabajar con detalles de un diente real, como la curva del borde, la transición hacia los dientes vecinos y el relieve de la cara visible. El uso del incisivo contralateral como referencia digital también se describe en un <Link href="https://pubmed.ncbi.nlm.nih.gov/23395331/" style={{ textDecoration: "underline" }}>caso clínico de The Journal of Prosthetic Dentistry</Link>.</p>
          <figure style={{ maxWidth: 540, margin: "24px auto 32px" }}>
            <Image src="https://res.cloudinary.com/drctvgyqd/image/upload/v1797797294/casos/incisivo-central-biocopia-3d/biocopia-exocad.jpg" alt="Diseño digital del incisivo central junto a la restauración en boca" width={1440} height={1797} sizes="(max-width: 720px) 94vw, 660px" style={{ width: "100%", height: "auto", display: "block" }} />
            <figcaption>Diseño digital arriba y restauración en boca abajo.</figcaption>
          </figure>
          <h2 style={{ marginTop: 32, fontSize: 24 }}>Del diseño al acabado</h2>
          <p>La pieza se fresó con VHF a partir de un bloque Upcera BL4 HT y se caracterizó con BioMic. El fresado traslada el volumen diseñado al material. La caracterización permite trabajar los matices de la superficie. En una restauración unitaria esas dos tareas tienen un objetivo compartido: que la pieza se integre con el diente que tiene al lado.</p>
          <h2 style={{ marginTop: 32, fontSize: 24 }}>Qué mirar en las fotos</h2>
          <p>Mirá primero dónde termina cada borde y cómo se encuentran los dos incisivos en el centro. Después, observá cómo refleja la luz cada superficie. La foto frontal permite apreciar esa relación en la sonrisa.</p>
          <figure style={{ maxWidth: 540, margin: "24px auto 32px" }}>
            <Image src="https://res.cloudinary.com/drctvgyqd/image/upload/v1797797296/casos/incisivo-central-biocopia-3d/detalle-incisivo.jpg" alt="Detalle del incisivo antes y después de la restauración" width={1440} height={1797} sizes="(max-width: 720px) 94vw, 660px" style={{ width: "100%", height: "auto", display: "block" }} />
            <figcaption>Detalle clínico del incisivo restaurado.</figcaption>
          </figure>
          <p style={{ marginTop: 24 }}><Link href="https://www.amesteticadental.com/casos-antes-y-despues#incisivo-central" style={{ textDecoration: "underline" }}>Ver el caso en la galería de AM Estética Dental</Link></p>
          <p><Link href="https://www.instagram.com/p/CTzpPNfAUFE/" style={{ textDecoration: "underline" }}>Publicación original del Dr. Ariel Merino</Link></p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
