import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import MencionLaNacion from "@/components/MencionLaNacion";
import { hreflangFor } from "@/lib/i18n-routes";
import Contacto from "@/components/Contacto";
import CasosBanda from "@/components/CasosBanda";

const CANONICAL = "https://www.amesteticadental.com/en/blog/how-long-do-porcelain-veneers-last";
const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Hi!%20I%20read%20the%20article%20on%20veneer%20durability%20and%20I'd%20like%20to%20ask%20about%20my%20case.";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "How Long Do Porcelain Veneers Last? | AM Estética Dental",
    description: "Porcelain veneers last 10 to 20 years with the right care. What wears them down, how to protect them and when they need replacing. By Dr. Ariel Merino.",
    alternates: { canonical: CANONICAL, languages: hreflangFor("/blog/cuanto-duran-las-carillas-de-porcelana") },
    openGraph: {
        title: "How long do porcelain veneers last?",
        description: "10 to 20 years with the right care. Everything about durability, maintenance and the signs it is time to renew them.",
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
    headline: "How long do porcelain veneers last?",
    "image": "https://www.amesteticadental.com/og-image.jpg",
    description: "Porcelain veneers last 10 to 20 years with the right care. What wears them down, how to protect them and when they need replacing. By Dr. Ariel Merino.",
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

const MATERIALES = [
    {
        tipo: "Feldspathic porcelain veneers",
        duracion: "12 to 20 years",
        detalle: "The most natural-looking material. It mimics the translucency of natural enamel perfectly. It requires a very precise placement technique, but when it is well made it is the most durable and natural option.",
    },
    {
        tipo: "IPS e.max veneers (lithium disilicate)",
        duracion: "10 to 18 years",
        detalle: "More resistant to fracture than feldspathic porcelain. Excellent aesthetics and very good durability. It is the material most widely used in premium clinics around the world.",
    },
    {
        tipo: "Dental contact lenses",
        duracion: "8 to 15 years",
        detalle: "Because they are thinner (0.3 mm), they are slightly more sensitive to impact. Their advantage is that they usually require minimal or no tooth reduction, which makes them especially conservative.",
    },
    {
        tipo: "Composite resin veneers",
        duracion: "5 to 7 years",
        detalle: "Lower investment and placement in a single session. They stain more over time and need periodic polishing. A good option for specific cases with a tighter budget.",
    },
];

const DESGASTE = [
    {
        n: "01",
        titulo: "Bruxism without a night guard",
        texto: "Bruxism (clenching or grinding your teeth during sleep) is the number one enemy of veneers. The force it generates can fracture even the strongest porcelain. If you have bruxism, a custom night guard is mandatory, not optional.",
    },
    {
        n: "02",
        titulo: "Biting hard objects",
        texto: "Pens, ice, nails, very hard foods. Porcelain handles normal chewing well, but sudden high-intensity impacts can cause microfractures or chip the veneer.",
    },
    {
        n: "03",
        titulo: "Abrasive toothpastes",
        texto: "Whitening pastes with abrasive micro-particles do not significantly damage the porcelain, but they can wear down the bonding at the margin. The advisable choice is a neutral fluoride toothpaste without strong whitening agents.",
    },
    {
        n: "04",
        titulo: "Poor placement technique",
        texto: "This is the factor people underestimate most. A veneer bonded with the wrong adhesive, contaminated by moisture during cementation, or with a poorly adjusted bite will fail sooner. The dentist's technique matters as much as the material.",
    },
];

const CUIDADOS = [
    { icono: "→", t: "Routine dental hygiene", d: "Brush twice a day with a neutral toothpaste and floss daily. Veneers cannot decay, but the gums and the tooth underneath still need care." },
    { icono: "→", t: "Night guard if you grind", d: "Custom-made, not the generic pharmacy version. It is the difference between 10 and 20 years of durability." },
    { icono: "→", t: "Annual dental check-up", d: "Your dentist can detect wear or microfractures at the margins before they become a bigger problem." },
    { icono: "→", t: "Avoid frontal impacts", d: "Contact sports: wear a mouthguard. Do not open packages or containers with your teeth." },
];

const CUANDO_REEMPLAZAR = [
    "Visible fracture or chipping",
    "Leakage at the bonding margin (can cause sensitivity or decay underneath)",
    "Significant colour change in the cement resin (the edge darkens)",
    "The patient wants to update the design or the shade",
    "Changes in the bite or in adjacent teeth that affect the fit",
];

export default function HowLongVeneersLastPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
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
                            <span className="text-crema/40 font-manrope text-xs uppercase tracking-[0.25em]">Veneers</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-[1.08] mb-6">
                            How long do porcelain veneers last?
                        </h1>
                        <p className="text-crema/65 font-manrope text-lg font-light leading-relaxed">
                            Ten to twenty years with the right care — but the range depends on three things most patients are never told about. It depends on the material, on how they were placed and on a few habits you can control. Here we explain it all.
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
                                Porcelain veneers are a long-term investment. They are not like whitening that has to be repeated every year. Well placed with first-class materials, they keep their shine and colour for decades. But like any quality dental work, their lifespan depends on several factors.
                            </p>
                        </div>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5 leading-snug">The short answer: 10 to 20 years</h2>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">Well-made porcelain veneers, correctly indicated and properly cared for, last between 10 and 20 years. Composite veneers have a shorter usable life, typically 5 to 7 years.</p>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">Those are not marketing numbers. They are what we see in our own follow-ups: at AM Estética Dental we follow our cases over time and document them with photographs, because longevity is the part nobody can fake.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5">
                                Lifespan by material
                            </h2>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed mb-6">
                                Not all veneers last the same. The material is the most decisive factor:
                            </p>
                            <div className="space-y-4">
                                {MATERIALES.map((m) => (
                                    <div key={m.tipo} className="border border-oro/12 rounded-xl p-6 bg-carbon-soft">
                                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                                            <h3 className="text-crema font-manrope font-medium text-sm">{m.tipo}</h3>
                                            <span className="text-oro font-manrope font-semibold text-sm flex-none">{m.duracion}</span>
                                        </div>
                                        <p className="text-crema/55 font-manrope text-xs leading-relaxed">{m.detalle}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5 leading-snug">What actually wears them down</h2>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">Three things shorten the life of a veneer more than anything else. The first is bruxism: if you clench or grind at night and do not wear a guard, you are applying forces the ceramic was never designed to absorb.</p>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">The second is using your teeth as tools — opening packaging, biting nails, chewing ice. Ceramic is extremely resistant to compression but vulnerable to sharp impact.</p>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">The third, and the one people underestimate, is the gum. A veneer is only as stable as the tissue around it. Neglected gum health eventually shows at the margin, no matter how good the ceramic is.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5">
                                Habits and factors that shorten their life
                            </h2>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed mb-6">
                                Veneers do not stain or wear from normal use. The factors that can shorten their lifespan are specific, and most of them you can control:
                            </p>
                            <div className="space-y-5">
                                {DESGASTE.map((item) => (
                                    <div key={item.n} className="flex gap-5">
                                        <span className="text-oro/35 font-manrope text-xs font-medium tracking-widest pt-0.5 flex-none w-6">{item.n}</span>
                                        <div>
                                            <h3 className="text-crema font-manrope font-medium text-sm mb-2">{item.titulo}</h3>
                                            <p className="text-crema/60 font-manrope text-sm leading-relaxed">{item.texto}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5">
                                What does NOT wear them down
                            </h2>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">Coffee, wine and tea do not stain properly glazed porcelain the way they stain natural enamel or composite. That is one of the real advantages of ceramic over resin.</p>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">Normal chewing does not wear them either. Neither does regular brushing — in fact, routine hygiene is what protects the margins where veneer meets tooth.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5">
                                How to make them last at the top of the range
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {CUIDADOS.map((item) => (
                                    <div key={item.t} className="border border-oro/12 rounded-xl p-5 bg-carbon-soft">
                                        <div className="flex items-start gap-3 mb-2">
                                            <span className="text-oro text-sm flex-none mt-0.5">{item.icono}</span>
                                            <h3 className="text-crema font-manrope font-medium text-sm">{item.t}</h3>
                                        </div>
                                        <p className="text-crema/55 font-manrope text-xs leading-relaxed pl-5">{item.d}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed mt-6">Patients who keep these four habits get the most out of their veneers. Patients who ignore the night guard are the ones who come back early.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5">
                                When it is time to replace them
                            </h2>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed mb-6">
                                Veneers do not have a fixed expiry date. They are replaced when there is a specific clinical or aesthetic reason:
                            </p>
                            <div className="space-y-3">
                                {CUANDO_REEMPLAZAR.map((punto, i) => (
                                    <div key={i} className="flex items-start gap-4 py-3 border-b border-oro/8 last:border-0">
                                        <span className="text-oro/40 font-manrope text-xs pt-0.5 flex-none">—</span>
                                        <p className="text-crema/70 font-manrope text-sm leading-relaxed">{punto}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 border border-oro/20 rounded-xl p-6 bg-carbon-soft">
                                <p className="text-crema/70 font-manrope text-sm leading-relaxed">
                                    <span className="text-oro font-medium">Clinical note:</span> when well-placed veneers are replaced, the process is much simpler than the first placement. The tooth already has the right preparation, and the new work rests on a known base.
                                </p>
                            </div>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed mt-6">Replacing a veneer is a planned procedure, not a rescue. When a case is well documented from the start, the replacement is straightforward because we know exactly what was done and why.</p>
                        </section>

                        <section className="border-t border-oro/15 pt-10">
                            <h2 className="text-2xl font-manrope font-light text-crema mb-4">In short</h2>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed mb-4">
                                Porcelain veneers offer the best balance of result and durability among aesthetic dental treatments. With first-class materials and correct technique, 10 to 20 years without complex maintenance is entirely achievable.
                            </p>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                Untreated bruxism without a guard is the only factor that can compromise that prognosis. If you have it, mention it before starting — it changes the treatment plan.
                            </p>
                        </section>
                    </div>
                </article>

                <section className="px-6 md:px-12 pb-24 pt-16">
                    <div className="max-w-3xl mx-auto border border-oro/20 rounded-2xl p-8 md:p-10 bg-carbon-soft text-center">
                        <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-4">
                            Want to know what your case needs?
                        </h2>
                        <p className="text-crema/60 font-manrope text-sm mb-8 max-w-lg mx-auto">
                            We assess your dentition, your bite and your goal, and tell you honestly which option gives the most durable result.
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
                                { nombre: "Do veneers damage your teeth?", desc: "The honest answer about enamel preparation.", href: "/en/blog/do-veneers-damage-your-teeth" },
                                { nombre: "Porcelain vs composite", desc: "Durability, naturalness and investment compared.", href: "/en/porcelain-vs-composite-veneers" },
                                { nombre: "Disilicate vs feldspathic porcelain", desc: "The material is what defines the lifespan.", href: "/blog/carillas-disilicato-vs-porcelana-feldespatica" },
                                { nombre: "How many sessions do veneers take?", desc: "The appointment plan, step by step.", href: "/blog/cuantas-sesiones-se-necesitan-para-las-carillas" },
                                { nombre: "Dyson electric toothbrush: a dentist's view (in Spanish)", desc: "How to look after veneers day to day.", href: "/blog/cepillo-electrico-dyson-opinion-odontologo" },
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
                      tratamientos={["Ceramic Veneers"]}
                      cantidad={3}
                      titulo="Ceramic veneer cases from the practice"
                      bajada="Each file lists the material and the technique, which is what longevity depends on."
                    />
                  </div>
                </section>

                <Contacto lang="en" />
            </main>
        </>
    );
}
