import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import CalculadoraFinanciacion from "@/components/CalculadoraFinanciacion";
import BreadcrumbsSchema from "@/components/seo/BreadcrumbsSchema";
import { CLINICA_REF } from "@/lib/equipo-schema";
import { localizedPath, type SiteLocale } from "@/lib/i18n-routes";
import { TEXTOS } from "./textos";

const ES_PATH = "/precio-carillas-dentales-buenos-aires";

// Diseño único de la página de inversión en carillas (ES, EN, PT, RU).
export default function PrecioCarillasContenido({ lang, children }: { lang: SiteLocale; children?: ReactNode }) {
  const t = TEXTOS[lang];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.items.map((f) => ({
      "@type": "Question",
      name: f.pregunta,
      acceptedAnswer: { "@type": "Answer", text: f.respuesta },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t.servicio.nombre,
    description: t.servicio.descripcion,
    serviceType: t.servicio.tipo,
    provider: CLINICA_REF,
    areaServed: { "@type": "Place", name: t.servicio.zona },
    url: `https://www.amesteticadental.com${localizedPath(ES_PATH, lang)}`,
  };

  return (
    <>
      <BreadcrumbsSchema
        items={[
          { name: t.breadcrumbs[0], item: localizedPath("/", lang) },
          { name: t.breadcrumbs[1], item: localizedPath(ES_PATH, lang) },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Navbar />

      <main className="bg-carbon text-crema font-manrope">
        {/* ── HERO ── */}
        <section className="relative min-h-[90dvh] flex items-center px-6 md:px-12 pt-32 pb-24">
          <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
          <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8">
                {t.hero.eyebrow}
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-light text-crema leading-[1.0] mb-7">
                {t.hero.titulo[0]}
                <br />
                <span className="font-cormorant italic text-oro">{t.hero.titulo[1]}</span>
              </h1>
              <p className="text-crema/68 font-manrope text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
                {t.hero.texto}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <a href={t.waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors">
                  {t.hero.cta}
                </a>
                <Link href={localizedPath("/carillas-dentales", lang)} className="inline-flex items-center gap-2 text-crema/55 font-manrope text-sm hover:text-crema transition-colors pt-3 sm:pt-4">
                  {t.hero.volver}
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] md:aspect-[16/10] lg:aspect-[4/5] w-full rounded-2xl overflow-hidden border border-oro/15 mt-10 lg:mt-0">
              <Image
                src="https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/diseno-sonrisa-plano-quebrado-carillas-ceramicas-paciente-italia-milan/diseno-sonrisa-plano-quebrado-carillas-ceramicas-antes-despues-portada-paciente-italia-milan-dr-ariel-merino-am-estetica-dental"
                alt={t.hero.alt}
                fill priority sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon/50 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 inline-flex items-center gap-1.5 border border-oro/30 bg-carbon/80 backdrop-blur-sm rounded-full px-3 py-1.5 text-[9px] uppercase tracking-[0.3em] text-oro">
                {t.hero.etiqueta}
              </span>
            </div>
          </div>
        </section>

        {/* ── TABLA DE PRECIOS ── */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">
              {t.tabla.eyebrow}
            </span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-4 text-center">
              {t.tabla.titulo[0]}{" "}
              <span className="font-cormorant italic text-oro">{t.tabla.titulo[1]}</span>{t.tabla.titulo[2]}
            </h2>
            <p className="text-crema/55 font-manrope text-sm text-center max-w-2xl mx-auto mb-12">
              {t.tabla.texto}
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-oro/20">
                    <th className="text-left py-4 px-6 text-oro font-manrope text-xs uppercase tracking-widest">{t.tabla.columnas[0]}</th>
                    <th className="text-center py-4 px-6 text-oro font-manrope text-xs uppercase tracking-widest">{t.tabla.columnas[1]}</th>
                    <th className="text-center py-4 px-6 text-oro font-manrope text-xs uppercase tracking-widest">{t.tabla.columnas[2]}</th>
                    <th className="text-center py-4 px-6 text-oro font-manrope text-xs uppercase tracking-widest">{t.tabla.columnas[3]}</th>
                  </tr>
                </thead>
                <tbody>
                  {t.tabla.filas.map(([tratamiento, monto, duracion, sesiones], i) => (
                    <tr key={tratamiento} className={`border-b border-oro/10 ${i % 2 === 0 ? "bg-carbon" : "bg-carbon-soft"}`}>
                      <td className="py-4 px-6 text-crema font-manrope text-sm font-medium">{tratamiento}</td>
                      <td className="py-4 px-6 text-oro font-manrope text-sm font-semibold text-center">{monto}</td>
                      <td className="py-4 px-6 text-crema/60 font-manrope text-sm text-center">{duracion}</td>
                      <td className="py-4 px-6 text-crema/60 font-manrope text-sm text-center">{sesiones}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-crema/40 font-manrope text-xs mt-6 text-center">
              {t.tabla.nota}
            </p>
          </div>
        </section>

        {/* ── QUÉ INFLUYE EN EL PRECIO ── */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">
              {t.factores.eyebrow}
            </span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              {t.factores.titulo[0]}{" "}
              <span className="font-cormorant italic text-oro">{t.factores.titulo[1]}</span>{t.factores.titulo[2]}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.factores.items.map((item) => (
                <div key={item.titulo} className="border border-oro/15 rounded-2xl p-6 bg-carbon-soft">
                  <h3 className="text-crema font-manrope font-medium text-base mb-3">{item.titulo}</h3>
                  <p className="text-crema/60 font-manrope text-sm leading-relaxed">{item.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PORCELANA VS RESINA ── */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-10 text-center">
              {t.materiales.titulo[0]}{" "}
              <span className="font-cormorant italic text-oro">{t.materiales.titulo[1]}</span>{t.materiales.titulo[2]}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Porcelana - Tarjeta Premium Destacada */}
              <div className="border border-oro/40 rounded-2xl p-8 bg-carbon relative overflow-hidden shadow-lg shadow-oro/5">
                <div className="absolute top-5 right-[-38px] rotate-45 bg-oro text-carbon font-manrope text-[9px] font-bold uppercase tracking-widest px-12 py-1">
                  {t.materiales.recomendado}
                </div>
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="text-crema font-cormorant italic text-2xl">{t.materiales.porcelana.nombre}</h3>
                  <span className="text-oro/60 font-manrope text-[10px] uppercase tracking-[0.2em] mr-8">{t.materiales.porcelana.plazo}</span>
                </div>
                <p className="text-oro font-manrope font-semibold text-xl mb-6">{t.materiales.porcelana.monto} <span className="text-crema/40 text-xs font-light">{t.materiales.porPieza}</span></p>
                <ul className="space-y-3 mb-8">
                  {t.materiales.porcelana.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-crema/70 font-manrope text-sm">
                      <span className="text-oro mt-1 text-xs">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="pt-6 border-t border-oro/10">
                  <Link href={localizedPath("/carillas-de-porcelana-vs-resina", lang)} className="inline-flex items-center gap-1.5 text-oro text-sm hover:text-oro-light transition-colors">
                    {t.materiales.porcelana.link} <span>→</span>
                  </Link>
                </div>
              </div>

              {/* Resina - Tarjeta Alternativa */}
              <div className="border border-oro/15 rounded-2xl p-8 bg-carbon flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className="text-crema font-cormorant italic text-2xl">{t.materiales.resina.nombre}</h3>
                    <span className="text-crema/40 font-manrope text-[10px] uppercase tracking-[0.2em]">{t.materiales.resina.plazo}</span>
                  </div>
                  <p className="text-oro font-manrope font-semibold text-xl mb-6">{t.materiales.resina.monto} <span className="text-crema/40 text-xs font-light">{t.materiales.porPieza}</span></p>
                  <ul className="space-y-3 mb-8">
                    {t.materiales.resina.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-crema/70 font-manrope text-sm">
                        <span className="text-oro/50 mt-1 text-xs">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 border-t border-oro/10">
                  <Link href={localizedPath("/carillas-de-porcelana-vs-resina", lang)} className="inline-flex items-center gap-1.5 text-oro/70 hover:text-oro transition-colors text-sm">
                    {t.materiales.resina.link} <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CALCULADORA DE FINANCIACIÓN ── */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">
              {t.calculadora.eyebrow}
            </span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-4 text-center">
              {t.calculadora.titulo[0]}{" "}
              <span className="font-cormorant italic text-oro">{t.calculadora.titulo[1]}</span>{t.calculadora.titulo[2]}
            </h2>
            <p className="text-crema/55 font-manrope text-sm text-center max-w-xl mx-auto mb-12">
              {t.calculadora.texto}
            </p>

            <CalculadoraFinanciacion lang={lang} />
          </div>
        </section>

        {/* ── COMPARACIÓN CON OTRAS CLÍNICAS ── */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6 text-center">
              {t.porQue.titulo[0]}{" "}
              <span className="font-cormorant italic text-oro">{t.porQue.titulo[1]}</span>{t.porQue.titulo[2]}
            </h2>
            <p className="text-crema/55 font-manrope text-sm text-center max-w-2xl mx-auto mb-12">
              {t.porQue.texto}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.porQue.items.map((item) => (
                <div key={item.titulo} className="border border-oro/15 rounded-2xl p-6 bg-carbon">
                  <h3 className="text-crema font-manrope font-medium text-base mb-3">{item.titulo}</h3>
                  <p className="text-crema/60 font-manrope text-sm leading-relaxed">{item.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── GUÍA COMPLETA SEO ── */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-8">
              {t.guia.titulo[0]}{" "}
              <span className="font-cormorant italic text-oro">{t.guia.titulo[1]}</span>{t.guia.titulo[2]}
            </h2>

            <div className="prose prose-invert max-w-none space-y-8 text-crema/65 font-manrope text-sm leading-relaxed">
              <p>{t.guia.intro}</p>
              {t.guia.bloques.map((bloque) => (
                <Fragment key={bloque.titulo}>
                  <h3 className="text-crema font-manrope font-medium text-xl mt-10 mb-4">{bloque.titulo}</h3>
                  {bloque.parrafos.map((parrafo, i) => (
                    <p key={i}>{parrafo}</p>
                  ))}
                </Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA FINAL ── */}
        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-crema font-manrope font-medium text-lg mb-1">{t.cta.titulo}</p>
              <p className="text-crema/55 font-manrope text-sm">{t.cta.texto}</p>
            </div>
            <a href={t.waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors flex-none">
              {t.cta.boton}
            </a>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-3xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">{t.faq.eyebrow}</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              {t.faq.titulo[0]}{" "}
              <span className="font-cormorant italic text-oro">{t.faq.titulo[1]}</span>{t.faq.titulo[2]}
            </h2>
            <SeoFaq items={t.faq.items} />
          </div>
        </section>
        {children}
      </main>
    </>
  );
}
