import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import MencionLaNacion from "@/components/MencionLaNacion";
import { hreflangFor } from "@/lib/i18n-routes";
import Contacto from "@/components/Contacto";
import CasosBanda from "@/components/CasosBanda";
import { ANIO } from "@/lib/anio";

const CANONICAL = "https://www.amesteticadental.com/en/blog/veneers-cost-argentina";
const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Hi!%20I%20read%20the%20article%20about%20veneer%20investment%20and%20I'd%20like%20a%20figure%20for%20my%20case.";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: `How Much Do Veneers Cost in Argentina? ${ANIO} Guide | AM`,
    description: `Veneer investment in Argentina ${ANIO}: USD figures per unit, what changes the number, and why international patients actually travel here.`,
    alternates: { canonical: CANONICAL, languages: hreflangFor("/blog/cuanto-cuestan-las-carillas-dentales-en-argentina") },
    openGraph: {
        title: "How much do veneers cost in Argentina?",
        description: "USD figures, what changes the investment, and the honest reason patients travel to Buenos Aires — it is time, not price.",
        url: CANONICAL,
        locale: "en_US",
        type: "article",
        publishedTime: "2026-07-29T00:00:00-03:00",
        modifiedTime: "2026-07-29T00:00:00-03:00",
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How much do veneers cost in Argentina?",
    "image": "https://www.amesteticadental.com/og-image.jpg",
    description: `Veneer investment in Argentina ${ANIO}: USD figures per unit, what changes the number, and why international patients actually travel here.`,
    inLanguage: "en",
    author: {
        "@type": "Person",
        name: "Dr. Ariel Merino",
        url: "https://www.wikidata.org/wiki/Q134287655",
        jobTitle: "Cosmetic Dentist",
    },
    publisher: {
        "@type": "Organization",
        name: "AM Estética Dental",
        url: "https://www.amesteticadental.com",
    },
    datePublished: "2026-07-29",
    dateModified: "2026-07-29",
    mainEntityOfPage: CANONICAL,
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": `How much does a dental veneer cost in Argentina in ${ANIO}?`,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It depends on the material and the level of the clinic. Composite resin veneers range from accessible fees in general practices up to USD 500 per tooth in clinics specialised in aesthetics. Laboratory ceramic veneers (lithium disilicate or feldspathic porcelain) span a wide market range, and in highly specialised premium clinics they cost between USD 1,000 and 1,500 per piece.",
            },
        },
        {
            "@type": "Question",
            "name": "Why is there such a difference in investment between clinics?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The three variables that weigh most are: the material (direct resin versus laboratory ceramic), the dental laboratory (a highly specialised ceramist costs several times more than a generic laboratory) and the experience of the specialist. A very cheap veneer almost always means resin or a low-end laboratory.",
            },
        },
        {
            "@type": "Question",
            "name": "How many veneers do I need to transform my smile?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It depends on your smile line. Some cases are resolved with 4 to 6 veneers on the upper front teeth, while full smile designs can involve 10, 12 or even 20 pieces. That is why a serious estimate is made after a clinical assessment, not over the phone.",
            },
        },
        {
            "@type": "Question",
            "name": "Can dental veneers be financed?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "At AM Estética Dental we work with in-house financing: a fixed annual rate of 18% (1.5% per month) on the financed balance, with plans of 3, 6 or 12 months. USD amounts are paid in pesos at the official Banco Nación exchange rate on the day of payment.",
            },
        },
        {
            "@type": "Question",
            "name": "Should I choose veneers based on the investment alone?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The investment matters, but veneers are a treatment that stays in your mouth for 10 to 20 years. The difference in cost between a budget veneer and a premium one, divided by the years of use, is small — and redoing a poorly executed treatment costs more than doing it well the first time.",
            },
        },
    ],
};

const RANGOS = [
    {
        material: "Composite resin veneers",
        rango: "From accessible fees up to USD 500/tooth",
        duracion: "5 – 7 years",
        nota: "Placed in the chair, in a single visit. The result depends almost entirely on the dentist's hands.",
    },
    {
        material: "Ceramic veneers (disilicate / feldspathic)",
        rango: "Wide market range · USD 1,000 – 1,500 in premium clinics",
        duracion: "10 – 20 years",
        nota: "Made by a ceramist in a dental laboratory. Here the laboratory explains much of the difference in investment.",
    },
    {
        material: "Dental contact lenses (0.2–0.3 mm)",
        rango: "USD 1,000 – 1,500/piece",
        duracion: "10 – 15 years",
        nota: "The most conservative version: in many cases with no wear on the natural tooth.",
    },
];

const FACTORES = [
    {
        n: "01",
        titulo: "The material",
        texto: "A resin veneer and a lithium disilicate one are not the same product at different values: they are different products. Resin is sculpted on the spot and lasts 5 to 7 years. Laboratory ceramic mimics the translucency of natural enamel, does not change colour, and lasts 10 to 20 years. When you compare quotes, the first thing to confirm is which material they are talking about.",
    },
    {
        n: "02",
        titulo: "The laboratory",
        texto: "The dentist designs the ceramic veneer, but the ceramist fabricates it. A highly specialised laboratory charges several times more than a generic one — and that difference shows in the texture, translucency and naturalness of the result. If a ceramic quote is suspiciously low, the explanation is often here: same material on paper, different level of execution.",
    },
    {
        n: "03",
        titulo: "The specialist and the process",
        texto: "Prior digital smile design, a mock-up in the mouth so you can see the result before starting, minimally invasive preparation measured in tenths of a millimetre. That process takes more clinical hours than bonding standard veneers — and it is exactly what separates a result nobody notices from one that is noticed from a metre away.",
    },
    {
        n: "04",
        titulo: "The number of pieces",
        texto: "The investment per veneer drops only slightly in volume, but the total depends on how many pieces your smile needs: there are cases of 4 to 6 veneers on the upper front, and full rehabilitations of 20 pieces. Nobody can give you a serious figure without seeing your mouth — be wary of quotes given by phone.",
    },
];

export default function VeneersCostArgentinaPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <Navbar />
            <main className="bg-carbon text-crema font-manrope min-h-screen">

                <section className="relative pt-40 pb-16 px-6 md:px-12">
                    <div className="absolute right-0 top-[20%] w-[500px] h-[400px] rounded-full bg-oro/4 blur-[130px] pointer-events-none" />
                    <div className="max-w-3xl mx-auto">
                        <div className="flex items-center gap-3 mb-8">
                            <Link href="/en/blog" className="text-oro/70 hover:text-oro font-manrope text-xs uppercase tracking-[0.25em] transition-colors">
                                ← Blog
                            </Link>
                            <span className="text-crema/20">·</span>
                            <span className="text-crema/40 font-manrope text-xs uppercase tracking-[0.25em]">Investment</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-[1.08] mb-6">
                            How much do veneers cost in Argentina?
                        </h1>
                        <p className="text-crema/65 font-manrope text-lg font-light leading-relaxed">
                            Real figures in USD for {ANIO}, what actually moves the number, and an honest note on why patients fly here. Why one veneer can cost three times another, and how to read a quote so you know what you are actually buying.
                        </p>
                        <p className="text-crema/30 font-manrope text-xs mt-8">
                            By Dr. Ariel Merino · <MencionLaNacion lang="en" /> · AM Estética Dental, Puerto Madero, Buenos Aires · <time dateTime="2026-07-29">Jul 29, 2026</time>
                        </p>
                    </div>
                </section>

                <article className="px-6 md:px-12 pb-20">
                    <div className="max-w-3xl mx-auto space-y-12">

                        <div className="border-l-2 border-oro/30 pl-6">
                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                If you searched &ldquo;how much do veneers cost&rdquo; you probably found everything: figures that look impossibly low and others that scare you. Both extremes are real, because under the word &ldquo;veneers&rdquo; very different products are sold. This guide explains the market ranges in Argentina and, more importantly, what explains the difference.
                            </p>
                        </div>

                        <div className="border border-oro/25 rounded-2xl p-6 bg-carbon-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <span className="text-oro font-manrope uppercase tracking-[0.25em] text-[10px] block mb-1.5">AM Estética Dental investment {ANIO}</span>
                                <p className="text-crema font-manrope text-sm leading-relaxed">
                                    To review current porcelain and resin values or simulate instalments, visit our{" "}
                                    <Link href="/en/veneers-cost-buenos-aires" className="text-oro hover:text-oro-light underline underline-offset-2 font-medium">
                                        official veneer investment page in Buenos Aires
                                    </Link>.
                                </p>
                            </div>
                            <Link
                                href="/en/veneers-cost-buenos-aires"
                                className="inline-flex items-center gap-2 border border-oro/40 text-oro px-5 py-2.5 rounded-full font-manrope text-xs font-medium hover:bg-oro hover:text-carbon transition-colors flex-none"
                            >
                                Simulate investment →
                            </Link>
                        </div>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5 leading-snug">Reference figures</h2>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">At AM Estética Dental, ceramic (porcelain) veneers are in the range of USD 1,000 to 1,500 per unit. Composite veneers are around USD 500 per unit. A full smile design with ceramic veneers usually involves 8 to 12 front units, with an estimated investment of USD 8,000 to 18,000, depending on the number of units, the complexity of the case and the laboratory used.</p>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">USD amounts are paid in pesos at the official Banco Nación exchange rate on the day of payment, and we offer in-house financing at a fixed 18% annual rate.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-6">
                                Investment ranges by material <span className="font-cormorant italic text-oro">({ANIO})</span>
                            </h2>
                            <div className="space-y-4">
                                {RANGOS.map((r) => (
                                    <div key={r.material} className="border border-oro/15 rounded-xl p-5 bg-carbon-soft">
                                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                                            <h3 className="text-crema font-manrope font-medium text-base">{r.material}</h3>
                                            <span className="text-oro font-manrope font-semibold text-sm">{r.rango}</span>
                                        </div>
                                        <p className="text-crema/45 font-manrope text-xs mb-2">Estimated lifespan: {r.duracion}</p>
                                        <p className="text-crema/60 font-manrope text-sm leading-relaxed">{r.nota}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="text-crema/35 font-manrope text-xs mt-4 leading-relaxed">
                                * Market ranges vary by area and by each clinic&rsquo;s level of specialisation. AM Estética Dental&rsquo;s reference values are published on our <Link href="/en/veneers-cost-buenos-aires" className="text-oro/70 hover:text-oro underline underline-offset-2">investment page</Link> and are paid in pesos at the official Banco Nación exchange rate on the day of payment.
                            </p>
                        </section>

                        <figure className="my-2">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-oro/12 bg-carbon">
                                <Image
                                    src="https://res.cloudinary.com/drctvgyqd/image/upload/v1789965349/blog/carillas/carilla-resina-vs-porcelana-corte-comparativo.png"
                                    alt="Comparative cross-section of two incisors: on the left a composite resin veneer, thicker and more opaque; on the right a porcelain veneer, thinner and translucent"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 700px"
                                    className="object-contain"
                                />
                            </div>
                            <figcaption className="mt-3 font-manrope text-xs leading-relaxed text-crema/35">
                                The difference in investment starts with the material. Resin is thicker and opaque; porcelain is thinner and lets light through, which is why it does not look like a veneer. Illustration.
                            </figcaption>
                        </figure>

                        <section className="space-y-10">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                The 4 variables that explain <span className="font-cormorant italic text-oro">the difference in investment</span>
                            </h2>
                            {FACTORES.map((f) => (
                                <div key={f.n} className="flex items-start gap-4">
                                    <span className="text-oro/35 font-manrope text-xs font-medium tracking-widest pt-1.5 flex-none w-6">{f.n}</span>
                                    <div>
                                        <h3 className="text-xl font-manrope font-light text-crema mb-3">{f.titulo}</h3>
                                        <p className="text-crema/65 font-manrope text-base leading-relaxed">{f.texto}</p>
                                    </div>
                                </div>
                            ))}
                        </section>

                        <section className="border border-oro/20 rounded-2xl p-8 bg-carbon-soft">
                            <h2 className="text-2xl font-manrope font-light text-crema mb-4">
                                The calculation almost nobody makes: <span className="font-cormorant italic text-oro">cost per year</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed mb-4">
                                A premium ceramic veneer at USD 1,000 that lasts 15 years costs about USD 67 per year. A budget veneer that has to be redone at year 5 can end up costing the same or more — with the added issue that each re-intervention wears your natural tooth a little more, and that is irreversible.
                            </p>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                This does not mean the most expensive option is always the right one. It means the right question is not &ldquo;how much does it cost&rdquo; but &ldquo;what am I buying and how long will it last&rdquo;.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-4">
                                What if I can&rsquo;t cover the <span className="font-cormorant italic text-oro">full amount?</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed mb-4">
                                At AM Estética Dental we work with in-house financing: a 30% or 50% deposit and the balance in 3, 6 or 12 instalments at a fixed annual rate of 18% (1.5% per month). You can simulate your plan on the <Link href="/en/veneers-cost-buenos-aires" className="text-oro/70 hover:text-oro underline underline-offset-2">investment page</Link>.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5 leading-snug">What should be included</h2>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">A serious quote includes the digital smile design, the diagnostic study, the laboratory work, all placement sessions, the final adjustments and clinical follow-up. If any of those appear as extras at the end, that is a red flag.</p>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">Ask what happens if something needs adjusting after you return home. Full clinical documentation is what makes remote follow-up possible.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5 leading-snug">Why patients travel here</h2>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">Argentina is a well-known dental tourism destination. The investment is part of the picture, but in our experience it is rarely the deciding factor for the patients who actually travel.</p>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">What decides it is time. Our own in-house laboratory means a full smile transformation is completed in a single 10 to 14 day trip, instead of the months a comparable treatment takes when the lab work is outsourced.</p>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">For a professional with a demanding schedule, the real cost is not the quote. It is the number of trips and the number of months.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5 leading-snug">Being straightforward about it</h2>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">AM is not the cheapest option in Buenos Aires, and does not try to be. We compete on result and on time, not on being the cheapest.</p>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">If the lowest quote is your main criterion, we will tell you honestly that we are probably not the right fit — and that is a better outcome for everyone than a treatment chosen for the wrong reason.</p>
                        </section>
                    </div>
                </article>

                <section className="px-6 md:px-12 pb-24">
                    <div className="max-w-3xl mx-auto border border-oro/20 rounded-2xl p-8 md:p-10 bg-carbon-soft text-center">
                        <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">Real quote, not an estimate</span>
                        <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-4">
                            Want a figure for your specific case?
                        </h2>
                        <p className="text-crema/60 font-manrope text-sm mb-8 max-w-lg mx-auto">
                            In a clinical assessment we evaluate your smile, define how many pieces you need and give you the quote in writing. No surprises later.
                        </p>
                        <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-manrope font-semibold text-base hover:bg-oro-light transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">
                            Ask on WhatsApp →
                        </a>
                    </div>
                </section>

                <section className="px-6 md:px-12 pb-20">
                    <div className="max-w-3xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Keep reading</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { nombre: "Investment in veneers", desc: "Full breakdown by treatment and financing.", href: "/en/veneers-cost-buenos-aires" },
                                { nombre: "Dental tourism", desc: "How to complete treatment in a single trip.", href: "/en/dental-tourism-argentina" },
                                { nombre: "How long do porcelain veneers last?", desc: "10 to 20 years with the right care.", href: "/en/blog/how-long-do-porcelain-veneers-last" },
                                { nombre: "Dental implants cost in Argentina", desc: "The implant investment guide, with the same logic.", href: "/en/blog/dental-implants-cost-argentina" },
                                { nombre: "Dental mock-up: try it in your mouth first (in Spanish)", desc: "How you approve your smile before any preparation starts.", href: "/blog/mock-up-dental-prueba-sonrisa-antes-de-carillas" },
                                { nombre: "Porcelain veneers and bruxism (in Spanish)", desc: "How they cope with clenching, and the role of a rigid night guard.", href: "/blog/carillas-de-porcelana-con-bruxismo-mitos-y-cuidados" },
                                { nombre: "Porcelain vs composite veneers", desc: "Real differences in material, aesthetics and durability.", href: "/en/porcelain-vs-composite-veneers" },
                                { nombre: "Real case: composite veneers and smile design (in Spanish)", desc: "10 composite veneers and laser gingivectomy in a young patient.", href: "/casos/carillas-resina-diseno-sonrisa-gingivectomia-laser" },
                            ].map((t) => (
                                <Link key={t.href} href={t.href} className="border border-oro/15 rounded-2xl p-6 bg-carbon-soft hover:border-oro/35 transition-colors group">
                                    <h3 className="text-crema font-manrope font-medium text-sm mb-2 group-hover:text-oro transition-colors">{t.nombre}</h3>
                                    <p className="text-crema/55 font-manrope text-xs leading-relaxed">{t.desc}</p>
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
                      cantidad={3}
                      titulo="Real cases from the practice"
                      bajada="What a quote buys is easier to judge against finished work."
                    />
                  </div>
                </section>

                <Contacto lang="en" />
            </main>
        </>
    );
}
