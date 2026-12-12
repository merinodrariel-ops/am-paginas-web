import type { Metadata } from "next";
import Link from "next/link";
import Contacto from "@/components/Contacto";
import CasosBanda from "@/components/CasosBanda";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIO } from "@/lib/anio";
import PrecioCarillasContenido from "@/components/precio-carillas/PrecioCarillasContenido";

const CANONICAL = "https://www.amesteticadental.com/pt/preco-facetas-dentarias-buenos-aires";

// Nota de marca: a URL e o <title> usam "preço/custo" porque é como as pessoas buscam.
// No corpo fala-se de INVESTIMENTO, nunca de "preço".
export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: `Custo de Facetas Dentárias em Buenos Aires (USD ${ANIO})`,
  description:
    "Quanto custam as facetas de porcelana em Buenos Aires: valores em USD por unidade, o que altera o investimento e o que está incluído.",
  alternates: {
    canonical: CANONICAL,
    languages: hreflangFor("/precio-carillas-dentales-buenos-aires"),
  },
  openGraph: {
    title: `Custo de Facetas Dentárias em Buenos Aires (USD ${ANIO}) | AM Estética Dental`,
    description:
      "Valores transparentes em USD para facetas de porcelana e de resina em Puerto Madero, com financiamento próprio e laboratório próprio.",
    url: CANONICAL,
    locale: "pt_BR",
    type: "website",
  },
};

export default function PrecoFacetasPage() {
  return (
    <PrecioCarillasContenido lang="pt">
        {/* RELACIONADOS */}
        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-t border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8 text-center">Você também pode se interessar</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { nombre: "Facetas de porcelana", desc: "Tipos, processo e o que esperar do tratamento.", href: "/pt/facetas-de-porcelana-buenos-aires" },
                { nombre: "Turismo odontológico", desc: "Como pacientes internacionais fazem em uma única viagem.", href: "/pt/turismo-odontologico-buenos-aires" },
                { nombre: "Antes e depois", desc: "Casos reais documentados com seus prazos.", href: "/casos-antes-y-despues" },
              ].map((t) => (
                <Link
                  key={t.nombre}
                  href={t.href}
                  className="border border-oro/15 rounded-2xl p-6 bg-carbon hover:border-oro/35 transition-colors group"
                >
                  <h3 className="text-crema font-manrope font-medium text-sm mb-2 group-hover:text-oro transition-colors">{t.nombre}</h3>
                  <p className="text-crema/55 font-manrope text-xs leading-relaxed">{t.desc}</p>
                  <span className="text-oro/40 group-hover:text-oro transition-colors text-sm mt-3 block">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

      <section className="py-16 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <CasosBanda
              lang="pt"
              tratamientos={["Veneers"]}
              cantidad={6}
              titulo="O que esse valor realmente entrega"
              bajada="Casos reais da clínica. Cada um indica a cerâmica usada e a técnica — que é onde está a diferença de investimento."
          />
        </div>
      </section>

      <Contacto lang="pt" />
    </PrecioCarillasContenido>
  );
}
