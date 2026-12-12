import { CLINICA_REF } from "@/lib/equipo-schema";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Contacto from "@/components/Contacto";
import SeoFaq from "@/components/seo/SeoFaq";
import CalculadoraFinanciacion from "@/components/CalculadoraFinanciacion";
import BreadcrumbsSchema from "@/components/seo/BreadcrumbsSchema";
import ImplantHeroVideo from "@/components/ImplantHeroVideo";
import ImplantRehabilitationCase from "@/components/ImplantRehabilitationCase";
import { ANIO } from "@/lib/anio";
import { IMPLANTES, CORONA } from "@/lib/precios-implantes";
import { localizedPath } from "@/lib/i18n-routes";
import { implantInvestmentCopy, implantInvestmentDetails } from "@/lib/implant-investment-copy";

const ES_PATH = "/precio-implantes-dentales-buenos-aires";

export default function ImplantInvestmentPage({ lang }: { lang: "es" | "en" | "ru" }) {
  const copy = implantInvestmentCopy[lang];
  const details = implantInvestmentDetails[lang];
  const canonicalPath = localizedPath(ES_PATH, lang);
  const treatmentPath = localizedPath("/implantes-dentales-buenos-aires", lang);
  const usd = (amount: number) => `USD ${amount.toLocaleString(details.numberLocale)}`;
  const systems = [
    { ...IMPLANTES.neodent, origin: details.neodentOrigin },
    { ...IMPLANTES.straumann, origin: details.straumannOrigin },
  ];
  const whatsappLink = `https://api.whatsapp.com/send?phone=5491170219298&text=${encodeURIComponent(details.whatsapp)}`;

  const faqItems = [
    {
      pregunta: copy.faqInvestmentQ,
      respuesta: copy.faqInvestmentA,
    },
    {
      pregunta: copy.faqSystemsQ,
      respuesta: copy.faqSystemsA,
    },
    {
      pregunta: copy.faqScopeQ,
      respuesta: copy.faqScopeA,
    },
    {
      pregunta: copy.faqFinancingQ,
      respuesta: copy.faqFinancingA,
    },
    {
      pregunta: copy.faqFirstVisitQ,
      respuesta: copy.faqFirstVisitA,
    },
    {
      pregunta: copy.faqLifespanQ,
      respuesta: copy.faqLifespanA,
    },
    {
      pregunta: copy.faqCurrencyQ,
      respuesta: copy.faqCurrencyA,
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.pregunta,
      acceptedAnswer: { "@type": "Answer", text: f.respuesta },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: copy.serviceName,
    description: copy.serviceDescription,
    serviceType: copy.serviceType,
    provider: CLINICA_REF,
    areaServed: {
      "@type": "Place",
      name: copy.serviceArea,
    },
    url: `https://www.amesteticadental.com${canonicalPath}`,
  };

  return (
    <>
      <BreadcrumbsSchema
        items={[
          { name: copy.breadcrumbHome, item: localizedPath("/", lang) },
          { name: copy.serviceName, item: treatmentPath },
          { name: copy.breadcrumbInvestment, item: canonicalPath }
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Navbar />

      <main className="bg-carbon text-crema font-manrope">
        {/* ── HERO ── */}
        <section className="relative min-h-[90dvh] overflow-hidden flex items-center px-6 md:px-12 pt-36 pb-24">
          <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
          <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-oro font-manrope uppercase tracking-[0.25em] md:tracking-[0.4em] text-xs block mb-8">
                {copy.heroEyebrow} {ANIO}
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-manrope font-light text-crema leading-[1.0] mb-7">
                {copy.heroTitle}
                <br />
                <span className="font-cormorant italic text-oro">{copy.heroLocation}</span>
              </h1>
              <p className="text-crema/68 font-manrope text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
                {copy.heroIntro}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors">
                  {copy.heroAction}
                </a>
                <Link href={treatmentPath} className="inline-flex items-center gap-2 text-crema/55 font-manrope text-sm hover:text-crema transition-colors pt-3 sm:pt-4">
                  {copy.heroTreatment}
                </Link>
              </div>
            </div>
            <ImplantHeroVideo lang={lang} />
          </div>
        </section>

        <ImplantRehabilitationCase lang={lang} />

        {/* ── TABLA DE PRECIOS ── */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">
              {copy.systemsEyebrow} {ANIO}
            </span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-4 text-center">
              {copy.systemsTitle}{" "}
              <span className="font-cormorant italic text-oro">{copy.systemsTitleAccent}</span>
            </h2>
            <p className="text-crema/55 font-manrope text-sm text-center max-w-2xl mx-auto mb-12">
              {copy.systemsIntro}{" "} <strong className="text-crema/80 font-medium">{copy.startingAt}</strong> {" "}{copy.systemsIntroEnd}
            </p>

            {/* Celular: una ficha por sistema. La tabla de abajo mide 585px y en un
                teléfono la columna del total quedaba fuera de pantalla — justo la
                cifra que la persona vino a buscar. */}
            <div className="grid grid-cols-1 gap-4 md:hidden">
              {systems.map((sistema) => (
                <div key={sistema.marca} className="border border-oro/20 rounded-2xl p-6 bg-carbon">
                  <h3 className="text-crema font-cormorant italic text-xl">{sistema.marca}</h3>
                  <p className="text-crema/40 font-manrope text-[11px] mt-1 mb-5">{sistema.origin}</p>
                  <div className="flex items-end justify-between gap-4 pb-4 border-b border-oro/10">
                    <span className="text-crema/60 font-manrope text-sm">{copy.implantLabel}</span>
                    <span className="text-right">
                      <span className="block text-crema/40 font-manrope text-[10px] leading-none mb-1">{copy.startingAt}</span>
                      <span className="text-oro font-manrope font-semibold text-lg whitespace-nowrap">{usd(sistema.implante)}</span>
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-4 py-4 border-b border-oro/10">
                    <span className="text-crema/60 font-manrope text-sm">{copy.crownLabel}</span>
                    <span className="text-crema/70 font-manrope font-medium text-base whitespace-nowrap">{usd(CORONA)}</span>
                  </div>
                  <div className="flex items-end justify-between gap-4 pt-4">
                    <span className="text-crema font-manrope text-sm font-medium">{copy.totalLabel}</span>
                    <span className="text-right">
                      <span className="block text-crema/40 font-manrope text-[10px] leading-none mb-1">{copy.startingAt}</span>
                      <span className="text-oro font-manrope font-semibold text-xl whitespace-nowrap">{usd(sistema.conCorona)}</span>
                    </span>
                  </div>
                  <p className="text-crema/40 font-manrope text-[11px] mt-5 pt-4 border-t border-oro/10">
                    {copy.integrationLabel}{" "} {details.integration} {" "}{copy.integrationEnd}
                  </p>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto hidden md:block">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-oro/20">
                    <th className="text-left py-4 px-6 text-oro font-manrope text-xs uppercase tracking-widest">{copy.systemLabel}</th>
                    <th className="text-center py-4 px-6 text-oro font-manrope text-xs uppercase tracking-widest">{copy.implantLabel}</th>
                    <th className="text-center py-4 px-4 text-crema/50 font-manrope text-xs uppercase tracking-widest">{copy.crownLabel}</th>
                    <th className="text-center py-4 px-6 text-oro font-manrope text-xs uppercase tracking-widest">{copy.totalLabel}</th>
                  </tr>
                </thead>
                <tbody>
                  {systems.map((sistema, i) => (
                    <tr key={sistema.marca} className={`border-b border-oro/10 ${i === 1 ? "bg-oro/5" : "bg-carbon"}`}>
                      <td className="py-6 px-6 font-manrope text-sm font-medium text-crema">
                        {sistema.marca}
                        <span className="block text-crema/40 text-xs font-normal mt-1">{sistema.origin}</span>
                      </td>
                      <td className="py-6 px-6 font-manrope text-center">
                        <span className="text-crema/45 text-xs block">{copy.startingAt}</span>
                        <span className="text-oro font-semibold text-lg whitespace-nowrap">{usd(sistema.implante)}</span>
                        <span className="block text-crema/35 text-[10px] mt-1">{copy.implantOnly}</span>
                      </td>
                      <td className="py-6 px-4 font-manrope text-center">
                        <span className="text-crema/60 font-medium text-base whitespace-nowrap">{usd(CORONA)}</span>
                        <span className="block text-crema/35 text-[10px] mt-1">{copy.sameCrown}</span>
                      </td>
                      <td className="py-6 px-6 font-manrope text-center">
                        <span className="text-crema/45 text-xs block">{copy.startingAt}</span>
                        <span className="text-oro font-semibold text-xl whitespace-nowrap">{usd(sistema.conCorona)}</span>
                        <span className="block text-crema/35 text-[10px] mt-1">{copy.completeTooth}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-crema/40 font-manrope text-xs mt-6 text-center max-w-2xl mx-auto">
              {copy.crownNote}{" "} {details.integration} {" "}{copy.crownNoteEnd}
            </p>
          </div>
        </section>

        {/* ── EL IMPLANTE, GIRANDO ── */}
        {/* Va entre la tabla de precios y el despiece a proposito: la persona
            acaba de leer una cifra de cuatro digitos y todavia no vio la cosa.
            Un objeto que gira retiene la mirada donde un parrafo la pierde.

            Es un <video> y no un GIF: el GIF maneja 256 colores y este plano es
            negro con reflejos dorados — saldria con bandas y pesaria diez veces
            mas. Sin controles, mudo y con playsInline se comporta como un GIF
            para el visitante. El poster evita el hueco mientras carga.

            (El giro salio bien acá y no salio con la placa de bruxismo por un
            motivo concreto: el titanio es opaco. El acrilico transparente de la
            placa refracta, y ahi la IA no puede inferir la geometria.) */}
        <section className="py-24 px-6 md:px-12 bg-carbon border-b border-oro/10">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative w-full overflow-hidden rounded-3xl border border-oro/15 bg-carbon-soft" style={{ aspectRatio: "1 / 1" }}>
              <video
                src="https://res.cloudinary.com/drctvgyqd/video/upload/q_auto/v1789965489/implantes-dentales-am/implante-giro-360-corona-pilar-tornillo.mp4"
                poster="https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto,w_800/v1789965491/implantes-dentales-am/implante-giro-360-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={copy.rotationAlt}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-5">
                {copy.rotationEyebrow}
              </span>
              <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-5">
                {copy.rotationTitle}{" "}
                <span className="font-cormorant italic text-oro">{copy.rotationAccent}</span>
              </h2>
              <p className="text-crema/65 font-manrope text-base leading-relaxed mb-4">
                {copy.rotationIntro}
              </p>
              <p className="text-crema/65 font-manrope text-base leading-relaxed">
                {copy.rotationCompare}
              </p>
            </div>
          </div>
        </section>

        {/* ── POR QUÉ ES UNA INVERSIÓN INTEGRAL ── */}
        {/* Va acá, despues del numero y de ver la pieza, porque es el momento
            exacto en que aparece la objecion: "¿y que mas me van a sumar?". La
            respuesta no es bajar la cifra, es mostrar que adentro ya esta lo que
            en otro lado se cotiza aparte y aparece al final. */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">{copy.includedEyebrow}</span>
              <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-5">
                {copy.includedTitle}{" "}
                <span className="font-cormorant italic text-oro">{copy.includedAccent}</span>
              </h2>
              <p className="text-crema/60 font-manrope text-base leading-relaxed max-w-2xl mx-auto">
                {copy.includedIntro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <div className="border border-oro/30 rounded-2xl p-8 bg-carbon">
                <span className="text-oro font-manrope uppercase tracking-[0.25em] text-[10px] block mb-5">{copy.includedLabel}</span>
                <div className="space-y-4">
                  {details.included.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="text-oro flex-none mt-1 text-xs">◆</span>
                      <p className="text-crema/75 font-manrope text-sm leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
                <p className="text-crema/60 font-manrope text-sm mt-6 pt-6 border-t border-oro/10 leading-relaxed">
                  {details.includedNote}
                </p>
                <p className="text-crema/45 font-manrope text-xs mt-4">
                  {copy.includedFrom}{" "}<span className="text-crema/70">{copy.startingAt}</span>{copy.includedFromEnd}
                </p>
              </div>

              <div className="border border-crema/10 rounded-2xl p-8 bg-carbon/40">
                <span className="text-crema/40 font-manrope uppercase tracking-[0.25em] text-[10px] block mb-5">{copy.itemisedLabel}</span>
                <div className="space-y-4">
                  {[
                    copy.itemisedFixture,
                    copy.itemisedExtraction,
                    copy.itemisedGraft,
                    copy.itemisedMembrane,
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="text-crema/25 flex-none mt-1 text-xs">◇</span>
                      <p className="text-crema/50 font-manrope text-sm leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
                <p className="text-crema/45 font-manrope text-xs mt-6 pt-6 border-t border-crema/10">
                  {copy.itemisedTotal}
                </p>
              </div>
            </div>

            <p className="text-crema/65 font-manrope text-base leading-relaxed max-w-3xl mx-auto text-center">
              {copy.includedSummary}{" "}
              <strong className="text-crema font-medium">{copy.includedSummaryAccent}</strong>{copy.includedSummaryEnd}
            </p>
          </div>
        </section>

        {/* ── ESTRUCTURA DE UN IMPLANTE (ESQUEMA VISUAL) ── */}
        <section className="py-24 px-6 md:px-12 bg-carbon border-b border-oro/10">
          <div className="max-w-5xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">
              {copy.anatomyEyebrow}
            </span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-4 text-center">
              {copy.anatomyTitle}{" "}
              <span className="font-cormorant italic text-oro">{copy.anatomyAccent}</span>?
            </h2>
            <p className="text-crema/55 font-manrope text-sm text-center max-w-2xl mx-auto mb-16">
              {copy.anatomyIntro}{" "} {usd(IMPLANTES.neodent.conCorona)} {" "}{copy.anatomyNeodent}{" "} {usd(IMPLANTES.straumann.conCorona)} {" "}{copy.anatomyStraumann}
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Columna Izquierda: Diagrama SVG */}
              <div className="lg:col-span-5 flex justify-center bg-carbon-soft p-8 rounded-3xl border border-oro/10 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-oro/5 via-transparent to-transparent opacity-50 pointer-events-none" />
                <Image
                  src="https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/implantes-dentales-am/implante-dental-straumann-despiece-corona-pilar-tornillo-fondo-blanco-am-estetica-dental-buenos-aires"
                  alt={copy.anatomyAlt}
                  width={400}
                  height={400}
                  className="w-full max-w-[320px] h-auto drop-shadow-[0_0_30px_rgba(201,169,110,0.12)] relative z-10"
                />
                <div className="absolute top-[15%] left-4 lg:left-6 border-l border-oro/30 pl-3 z-20">
                  <span className="text-[10px] text-oro tracking-[0.2em] block">{copy.crownRole}</span>
                  <span className="text-xs text-crema font-medium">{copy.crownNumber}</span>
                </div>
                <div className="absolute top-[42%] right-4 lg:right-6 border-r border-oro/30 pr-3 text-right z-20">
                  <span className="text-[10px] text-oro tracking-[0.2em] block">{copy.abutmentRole}</span>
                  <span className="text-xs text-crema font-medium">{copy.abutmentNumber}</span>
                </div>
                <div className="absolute bottom-[18%] left-4 lg:left-6 border-l border-oro/30 pl-3 z-20">
                  <span className="text-[10px] text-oro tracking-[0.2em] block">{copy.fixtureRole}</span>
                  <span className="text-xs text-crema font-medium">{copy.fixtureNumber}</span>
                </div>
              </div>

              {/* Columna Derecha: Tarjetas Descriptivas */}
              <div className="lg:col-span-7 space-y-6">
                {[
                  {
                    num: "01",
                    titulo: copy.crownTitle(usd(CORONA)),
                    rol: copy.crownSubtitle,
                    desc: copy.crownDescription,
                    incluido: copy.includedBadge
                  },
                  {
                    num: "02",
                    titulo: copy.abutmentTitle,
                    rol: copy.abutmentSubtitle,
                    desc: copy.abutmentDescription,
                    incluido: copy.includedBadge
                  },
                  {
                    num: "03",
                    titulo: copy.fixtureTitle(usd(IMPLANTES.neodent.implante)),
                    rol: copy.fixtureSubtitle,
                    desc: copy.fixtureDescription(usd(IMPLANTES.neodent.implante), usd(IMPLANTES.straumann.implante)),
                    incluido: copy.includedBadge
                  }
                ].map((item) => (
                  <div key={item.num} className="border border-oro/15 hover:border-oro/40 bg-carbon-soft p-6 rounded-2xl transition-[color,background-color,border-color,opacity,box-shadow,transform,filter] duration-300 group flex items-start gap-5">
                    <span className="font-cormorant italic text-3xl text-oro/40 group-hover:text-oro transition-colors leading-none pt-1">
                      {item.num}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2 mb-2">
                        <h3 className="text-crema font-manrope font-semibold text-base">{item.titulo}</h3>
                        <span className="text-[10px] text-oro/60 font-manrope uppercase tracking-wider">· {item.rol}</span>
                      </div>
                      <p className="text-crema/60 font-manrope text-sm leading-relaxed mb-3">
                        {item.desc}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-oro font-semibold bg-oro/5 px-2.5 py-1 rounded-full border border-oro/15">
                        {item.incluido}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── COMPARATIVA DE MARCAS: STRAUMANN vs NEODENT ── */}
        <section className="py-24 px-6 md:px-12 border-t border-oro/10 bg-carbon-soft">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-4">
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">
                {copy.brandsEyebrow}
              </span>
              <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
                {copy.brandsTitle}{" "} <span className="font-cormorant italic text-oro">{copy.brandsAccent}</span> {" "}{copy.brandsTitleEnd}
              </h2>
              <p className="text-crema/60 font-manrope text-base leading-relaxed max-w-2xl mx-auto mb-4">
                {copy.brandsIntro}
              </p>
              <p className="text-oro/70 font-manrope text-xs uppercase tracking-[0.2em] mb-14">
                {copy.brandsGroup}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Neodent */}
              <div className="border border-oro/15 rounded-2xl p-8 bg-carbon flex flex-col">
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="text-crema font-cormorant italic text-2xl">Neodent®</h3>
                  <span className="text-oro/60 font-manrope text-[10px] uppercase tracking-[0.2em]">{copy.straumannGroup}</span>
                </div>
                <div className="mb-6">
                  <p className="text-oro font-manrope font-semibold text-2xl leading-none">{copy.startingAt}{" "} {usd(IMPLANTES.neodent.implante)}</p>
                  <p className="text-crema/45 font-manrope text-xs mt-2">{copy.fixtureShort}{" "} {usd(IMPLANTES.neodent.conCorona)} {" "}{copy.finishedShort}</p>
                </div>
                <div className="space-y-3 flex-1">
                  {[
                    copy.neodentGroup,
                    copy.neodentPosition,
                    copy.neodentTitanium,
                    copy.brandIncludes,
                  ].map((t) => (
                    <div key={t} className="flex items-start gap-3">
                      <span className="text-oro/50 flex-none mt-1 text-xs">◆</span>
                      <p className="text-crema/65 font-manrope text-sm leading-relaxed">{t}</p>
                    </div>
                  ))}
                </div>
                <p className="text-crema/45 font-manrope text-xs mt-6 pt-6 border-t border-oro/10">
                  {copy.neodentFit}
                </p>
              </div>

              {/* Straumann */}
              <div className="border border-oro/40 rounded-2xl p-8 bg-carbon flex flex-col relative overflow-hidden">
                <span className="absolute top-5 right-[-38px] rotate-45 bg-oro text-carbon font-manrope text-[9px] font-bold uppercase tracking-widest px-12 py-1">{copy.premiumBadge}</span>
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="text-crema font-cormorant italic text-2xl">Straumann®</h3>
                  <span className="text-crema/40 font-manrope text-[10px] uppercase tracking-[0.2em]">{copy.switzerland}</span>
                </div>
                <div className="mb-6">
                  <p className="text-oro font-manrope font-semibold text-2xl leading-none">{copy.startingAt}{" "} {usd(IMPLANTES.straumann.implante)}</p>
                  <p className="text-crema/45 font-manrope text-xs mt-2">{copy.fixtureShort}{" "} {usd(IMPLANTES.straumann.conCorona)} {" "}{copy.finishedShort}</p>
                </div>
                <div className="space-y-3 flex-1">
                  {[
                    copy.straumannReference,
                    copy.straumannEvidence,
                    copy.straumannAesthetics,
                    copy.brandIncludes,
                  ].map((t) => (
                    <div key={t} className="flex items-start gap-3">
                      <span className="text-oro flex-none mt-1 text-xs">◆</span>
                      <p className="text-crema/75 font-manrope text-sm leading-relaxed">{t}</p>
                    </div>
                  ))}
                </div>
                <p className="text-crema/45 font-manrope text-xs mt-6 pt-6 border-t border-oro/10">
                  {copy.straumannFit}
                </p>
              </div>
            </div>

            <p className="text-crema/40 font-manrope text-xs mt-8 text-center max-w-2xl mx-auto">
              {copy.clinicalChoice}
            </p>
          </div>
        </section>

        {/* ── QUÉ INFLUYE EN EL PRECIO ── */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">
              {copy.factorsEyebrow}
            </span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              {copy.factorsTitle}{" "}
              <span className="font-cormorant italic text-oro">{copy.factorsAccent}</span> {" "}{copy.factorsEnd}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { titulo: copy.boneTitle, texto: copy.boneDescription },
                { titulo: copy.materialTitle, texto: copy.materialDescription },
                { titulo: copy.complexityTitle, texto: copy.complexityDescription },
              ].map((item) => (
                <div key={item.titulo} className="border border-oro/15 rounded-2xl p-6 bg-carbon-soft">
                  <h3 className="text-crema font-manrope font-medium text-base mb-3">{item.titulo}</h3>
                  <p className="text-crema/60 font-manrope text-sm leading-relaxed">{item.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CALCULADORA ── */}
        <section className="py-24 px-6 md:px-12 bg-carbon">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">
              {copy.calculatorEyebrow}
            </span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              {copy.calculatorTitle}{" "}
              <span className="font-cormorant italic text-oro">{copy.calculatorAccent}</span>
            </h2>
            <CalculadoraFinanciacion lang={lang} defaultMonto={IMPLANTES.neodent.conCorona} />
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="py-24 px-6 md:px-12 bg-carbon">
          <div className="max-w-3xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">
              {copy.faqEyebrow}
            </span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              {copy.faqTitle}{" "} <span className="font-cormorant italic text-oro">{copy.faqAccent}</span>
            </h2>
            <SeoFaq items={faqItems} />
          </div>
        </section>

        {/* ── CTA FINAL ── */}
        <section className="py-24 px-6 md:px-12 border-t border-oro/10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">
              Dr. Ariel Merino
            </span>
            <h2 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
              {copy.finalTitle}{" "} <span className="font-cormorant italic text-oro">{copy.finalAccent}</span>
            </h2>
            <p className="text-crema/60 font-manrope text-lg leading-relaxed max-w-xl mx-auto mb-10">
              {copy.finalIntro}
            </p>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-5 rounded-full font-manrope font-semibold text-lg hover:bg-oro-light transition-colors">
              {copy.finalAction}
            </a>
          </div>
        </section>
        <Contacto lang={lang} />
      </main>
    </>
  );
}
