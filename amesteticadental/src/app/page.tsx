import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Casos from "@/components/Casos";
import Testimonios from "@/components/Testimonios";
import Autoridad from "@/components/Autoridad";
import Tratamientos from "@/components/Tratamientos";
import Features from "@/components/Features";
import DrMerino from "@/components/DrMerino";
import Clinica from "@/components/Clinica";
import PorQueAM from "@/components/PorQueAM";
import Prensa from "@/components/Prensa";
import Internacional from "@/components/Internacional";
import ClientesVIP from "@/components/ClientesVIP";
import FinanciacionTeaser from "@/components/FinanciacionTeaser";
import FAQ from "@/components/FAQ";
import Contacto from "@/components/Contacto";
import BreadcrumbsSchema from "@/components/seo/BreadcrumbsSchema";
import { generateFaqSchema } from "@/data/faq";
import { hreflangFor } from "@/lib/i18n-routes";
import type { Metadata } from "next";

// La home hereda title/description del layout raíz; acá solo declaramos el par
// de idiomas (hreflang) para que no se aplique al resto de las páginas.
export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.amesteticadental.com",
    languages: hreflangFor("/"),
  },
};

const faqSchema = generateFaqSchema();

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <BreadcrumbsSchema items={[{ name: "Inicio", item: "/" }]} />
      <Navbar />

      {/* 1. HERO — impacto visual. */}
      <Hero />

      <div className="border-y border-oro/15 bg-carbon-soft px-6 py-4 text-center font-manrope text-sm text-crema/80">
        <Link href="/prensa" className="underline decoration-oro/50 underline-offset-4 hover:text-crema">Visto en La Nación, Forbes Argentina, Ámbito e Infobae</Link>
      </div>

      {/* 2. CASOS — pacientes reales primero. */}
      <Casos />

      {/* 3. DR. MERINO — quién está detrás de los casos. */}
      <DrMerino />

      {/* 4. TESTIMONIOS — videos y Google Reviews. */}
      <Testimonios />

      {/* 5. CLÍNICA — Puerto Madero, fotos reales del consultorio y ubicación. */}
      <Clinica />

      {/* 6. FEATURES — laboratorio propio y tecnología. */}
      <Features />

      {/* 7. TRATAMIENTOS — compactos, después de ver la clínica. */}
      <Tratamientos />

      {/* 8. AUTORIDAD — Forbes (Google ya está en Testimonios). */}
      <Autoridad />

      {/* 9. POR QUÉ AM — diferenciación explícita. */}
      <PorQueAM />

      {/* 10. INTERNACIONAL — diferencial de proyección internacional. */}
      <Internacional />

      {/* 11. PRENSA — autoridad editorial. */}
      <Prensa />

      {/* 12. CLIENTES VIP — prueba aspiracional. */}
      <ClientesVIP />

      {/* 13. FINANCIACIÓN — eslogan + invitación. */}
      <FinanciacionTeaser />

      {/* 14. FAQ — objeciones y búsquedas de alta intención. */}
      <FAQ />

      {/* 15. CONTACTO — cierre con CTA final. */}
      <Contacto />
    </main>
  );
}
