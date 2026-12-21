import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CasosClient from "./CasosClient";
import { getCasosPublicadosMerged } from "@/lib/public-cases";
import { CASOS_FIJOS, ordenarGaleria } from "@/lib/casos-galeria";
import { hreflangFor } from "@/lib/i18n-routes";

const CANONICAL = "https://www.amesteticadental.com/casos-antes-y-despues";
export const revalidate = 60;

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Casos Clínicos Antes y Después · Dr. Ariel Merino en Puerto Madero",
  url: CANONICAL,
  description: "Evidencia clínica real documentada paso a paso: carillas de porcelana, resinas 3D, ortodoncia invisible y rehabilitación oral en Puerto Madero.",
  publisher: {
    "@type": "Dentist",
    "@id": "https://www.amesteticadental.com/#clinic",
    name: "AM Estética Dental",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Camila O'Gorman 412, Oficina 101",
      addressLocality: "Puerto Madero, Ciudad Autónoma de Buenos Aires",
    },
  },
  author: {
    "@type": "Person",
    name: "Dr. Ariel Merino",
    identifier: "MN 34.869",
    jobTitle: "Especialista en Estética Dental y Rehabilitación Oral",
  },
};


export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "Antes y Después Reales: Casos Documentados | AM",
    description: "Casos reales del Dr. Ariel Merino con diagnóstico, técnica, fotos y seguimiento. Documentados uno por uno, no retocados.",
    alternates: {
        canonical: CANONICAL,
        languages: hreflangFor("/casos-antes-y-despues"),
    },
    openGraph: {
        title: "Antes y Después Reales | AM Estética Dental",
        description: "Galería de casos clínicos reales con historia, técnica, fotos y seguimiento en AM Estética Dental.",
        url: CANONICAL,
        locale: "es_AR",
        type: "website",
    },
};

export default async function CasosPage() {
    const casos = ordenarGaleria(await getCasosPublicadosMerged());
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <Navbar />
            <CasosClient todos={casos} fijos={CASOS_FIJOS} destacado={
                <section id="incisivo-central" className="mx-auto grid max-w-5xl scroll-mt-28 items-center gap-8 pb-12 text-crema md:grid-cols-2">
                <div>
                    <h2 className="mb-4 text-3xl">¿Se puede restaurar una sola paleta y que se parezca a la de al lado?</h2>
                    <p className="mb-4 leading-relaxed">Mirá primero el antes y el después. Fijate dónde se juntan las dos paletas y cómo se acompañan sus bordes. Para diseñar esta restauración, usamos la forma 3D del diente de al lado como referencia. En la consulta se puede evaluar qué tipo de restauración conviene según el estado de tu diente.</p>
                    <Link href="https://www.thedentalreview.com/casos/incisivo-central-biocopia-3d" className="underline underline-offset-4">Ver cómo se hizo la biocopia 3D</Link>
                </div>
                <Image src="https://res.cloudinary.com/drctvgyqd/image/upload/v1797797293/casos/incisivo-central-biocopia-3d/comparativa-frontal.jpg" alt="Comparación frontal de la sonrisa antes y después de restaurar un incisivo central" width={1440} height={1797} sizes="(max-width: 720px) 94vw, 660px" style={{ width: "100%", height: "auto", display: "block" }} />
            </section>
            } />
        </>
    );
}
