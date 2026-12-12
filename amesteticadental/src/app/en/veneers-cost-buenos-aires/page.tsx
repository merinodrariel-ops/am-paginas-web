import type { Metadata } from "next";
import Link from "next/link";
import Contacto from "@/components/Contacto";
import CasosBanda from "@/components/CasosBanda";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIO } from "@/lib/anio";
import PrecioCarillasContenido from "@/components/precio-carillas/PrecioCarillasContenido";

const CANONICAL = "https://www.amesteticadental.com/en/veneers-cost-buenos-aires";

// Nota de marca: la URL y el <title> usan "cost/price" porque es como busca la
// gente. En el cuerpo se habla de INVERSIÓN (investment), nunca de "precio".
export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: `Veneers Cost in Buenos Aires — USD Prices ${ANIO} | AM`,
  description:
    "What porcelain veneers cost in Buenos Aires: USD figures per unit, what changes the investment, and what is included.",
  alternates: {
    canonical: CANONICAL,
    languages: hreflangFor("/precio-carillas-dentales-buenos-aires"),
  },
  openGraph: {
    title: `Veneers Cost in Buenos Aires (USD ${ANIO}) | AM Estética Dental`,
    description:
      "Transparent USD figures for porcelain and composite veneers in Puerto Madero, with in-house financing and an in-house laboratory.",
    url: CANONICAL,
    locale: "en_US",
    type: "website",
  },
};

export default function VeneersCostPage() {
  return (
    <PrecioCarillasContenido lang="en">
        {/* RELATED */}
        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-t border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8 text-center">You may also be interested in</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { nombre: "Porcelain Veneers", desc: "Types, process and what to expect from the treatment.", href: "/en/porcelain-veneers-buenos-aires" },
                { nombre: "Dental Tourism", desc: "How international patients do it in a single trip.", href: "/en/dental-tourism-argentina" },
                { nombre: "Before & After", desc: "Real documented cases with their timelines.", href: "/en/before-after" },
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
              lang="en"
              tratamientos={["Veneers"]}
              cantidad={6}
              titulo="What that investment actually delivers"
              bajada="Real cases from the practice. Each one lists the ceramic used and the technique — which is where the difference in investment sits."
          />
        </div>
      </section>

      <Contacto lang="en" />
    </PrecioCarillasContenido>
  );
}
