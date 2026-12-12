import type { SiteLocale } from "@/lib/i18n-routes";
import { localizedPath } from "@/lib/i18n-routes";
import { CORONA, IMPLANTES } from "@/lib/precios-implantes";
import { implantTreatmentCopy, implantTreatmentLabels } from "@/lib/implant-treatment-copy";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Contacto from "@/components/Contacto";
import PrensaTema from "@/components/PrensaTema";
import ImplantHeroVideo from "@/components/ImplantHeroVideo";
import ImplantRehabilitationCase from "@/components/ImplantRehabilitationCase";

const ES_PATH = "/implantes-dentales-buenos-aires";

export default function ImplantTreatmentPage({ lang }: { lang: SiteLocale }) {
    const copy = implantTreatmentCopy[lang];
    const labels = implantTreatmentLabels[lang];
    const whatsappLink = `https://api.whatsapp.com/send?phone=5491170219298&text=${encodeURIComponent(labels.whatsapp)}`;
    const usd = (value: number) => `USD ${value.toLocaleString(labels.numberLocale)}`;
    const faq = [
        { q: copy.faqTimelineQ, a: copy.faqTimelineA },
        { q: copy.faqPainQ, a: copy.faqPainA },
        { q: copy.faqLifespanQ, a: copy.faqLifespanA },
        { q: copy.faqCandidateQ, a: copy.faqCandidateA },
        { q: copy.faqImagingQ, a: copy.faqImagingA },
        { q: copy.faqInvestmentQ, a: copy.faqInvestmentA },
        { q: copy.faqFullQ, a: copy.faqFullA },
    ];
    const schema = {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        name: copy.schemaName,
        url: `https://www.amesteticadental.com${localizedPath(ES_PATH, lang)}`,
        inLanguage: labels.numberLocale,
        about: { "@type": "MedicalProcedure", name: copy.procedure, bodyLocation: copy.location },
    };
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
        })),
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <Navbar />
            <main className="bg-carbon text-crema font-manrope min-h-screen">
                <section className="px-6 pt-36 pb-12 md:pt-40 md:pb-20">
                    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        <div>
                            <span className="text-oro uppercase tracking-[0.4em] text-xs block mb-6">{copy.heroEyebrow}</span>
                            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-crema leading-[1.02] mb-6">
                                {copy.heroTitle}<br /><span className="font-cormorant italic text-oro">{copy.heroAccent}</span>
                            </h1>
                            <p className="text-crema/65 text-lg font-light leading-relaxed mb-8 max-w-xl">
                                {copy.heroIntro}
                            </p>
                            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-semibold text-base hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">{copy.heroAction}</a>
                        </div>
                        <ImplantHeroVideo lang={lang} />
                    </div>
                </section>

                <ImplantRehabilitationCase lang={lang} />

                <section className="px-6 py-16 border-y border-oro/8 max-w-6xl mx-auto">
                    <h2 className="text-2xl font-light text-crema mb-10">{copy.investmentTitle}{" "} <span className="font-cormorant italic text-oro">{copy.investmentAccent}</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {[
                            { tipo: copy.neodent, precio: `${labels.from} ${usd(IMPLANTES.neodent.implante)}`, nota: copy.surgeryNote },
                            { tipo: copy.straumann, precio: `${labels.from} ${usd(IMPLANTES.straumann.implante)}`, nota: copy.surgeryNote },
                            { tipo: copy.crown, precio: usd(CORONA), nota: copy.crownNote },
                            { tipo: copy.total, precio: `${labels.from} ${usd(IMPLANTES.neodent.conCorona)}`, nota: `${usd(IMPLANTES.straumann.conCorona)} ${copy.totalNote}` },
                        ].map((o) => (
                            <div key={o.tipo} className="border border-oro/15 rounded-2xl p-6">
                                <p className="text-oro text-[9px] uppercase tracking-widest mb-2">{o.tipo}</p>
                                <p className="text-oro font-semibold text-xl mb-1">{o.precio}</p>
                                <p className="text-crema/40 text-xs">{o.nota}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-crema/30 text-xs mb-6">{copy.investmentNote}</p>
                    <div className="flex flex-wrap gap-4 text-xs font-manrope">
                        <Link href={localizedPath("/precio-implantes-dentales-buenos-aires", lang)} className="text-oro hover:text-oro-light underline underline-offset-4">
                            {copy.investmentLink}
                        </Link>
                        <Link href="/blog/implante-dental-sector-anterior-estetica-y-perfil-de-emergencia" className="text-crema/60 hover:text-oro underline underline-offset-4">
                            {copy.frontToothLink}
                        </Link>
                    </div>
                </section>

                <section className="px-6 py-16 border-t border-oro/8 max-w-6xl mx-auto">
                    <h2 className="text-2xl font-light text-crema mb-10">{copy.faqTitle}{" "} <span className="font-cormorant italic text-oro">{copy.faqAccent}</span></h2>
                    <div className="space-y-4 max-w-3xl">
                        {faq.map(({ q, a }) => (
                            <details key={q} className="border border-oro/12 rounded-xl group">
                                <summary className="px-6 py-4 cursor-pointer list-none flex items-center justify-between text-crema font-manrope text-sm font-medium select-none">
                                    {q}<span className="text-oro text-lg group-open:rotate-45 transition-transform duration-200">+</span>
                                </summary>
                                <p className="px-6 pb-5 text-crema/60 text-sm leading-relaxed">{a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className="px-6 py-16 border-t border-oro/8 max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                        <div className="relative aspect-square max-w-sm mx-auto">
                            <Image
                                src="https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/implantes-dentales-am/implante-dental-neodent-grupo-straumann-despiece-corona-pilar-tornillo-fondo-negro-am-estetica-dental-puerto-madero"
                                alt={copy.diagramAlt}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-contain"
                            />
                        </div>
                        <div>
                            <span className="text-oro uppercase tracking-[0.4em] text-xs block mb-4">{copy.brandsEyebrow}</span>
                            <h2 className="text-2xl font-light text-crema mb-4">{copy.brandsTitle}{" "} <span className="font-cormorant italic text-oro">{copy.brandsAccent}</span></h2>
                            <p className="text-crema/60 text-sm leading-relaxed mb-4">{copy.brandsIntro}</p>
                            <p className="text-crema/60 text-sm leading-relaxed mb-6">{copy.crownIntro}</p>
                            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-oro text-sm hover:text-oro/80 transition-colors">{copy.brandsAction}</a>
                        </div>
                    </div>
                </section>

                {/* ── EN LOS MEDIOS ── */}
                {/* La nota de La Nación sobre el fármaco japonés que regenera
                    piezas es la pregunta que todo paciente de implantes hace
                    antes de decidir: "¿no conviene esperar?". Acá está la
                    respuesta del Dr., publicada, y no es una venta. */}
                <section className="px-6 py-16 border-t border-oro/8">
                    <div className="mx-auto max-w-4xl">
                        <PrensaTema
                            tema="implantes"
                            titulo={labels.pressTitle}
                            bajada={labels.pressIntro}
                            lang={lang}
                            limite={2}
                        />
                    </div>
                </section>

                <section className="px-6 py-16 text-center border-t border-oro/10">
                    <h2 className="font-light text-3xl text-crema mb-4">{copy.finalTitle}{" "} <span className="font-cormorant italic text-oro">{copy.finalAccent}</span></h2>
                    <p className="text-crema/50 text-base mb-8 max-w-md mx-auto">{copy.finalIntro}</p>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-10 py-5 rounded-full font-semibold text-lg hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">{copy.finalAction}</a>
                    <p className="text-crema/25 text-xs mt-4">Camila O&apos;Gorman 412, Puerto Madero · Buenos Aires</p>
                </section>
                <Contacto lang={lang} />
            </main>
        </>
    );
}
