import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import MencionLaNacion from "@/components/MencionLaNacion";
import { hreflangFor } from "@/lib/i18n-routes";
import Contacto from "@/components/Contacto";
import CasosBanda from "@/components/CasosBanda";

const CANONICAL = "https://www.amesteticadental.com/en/blog/do-veneers-damage-your-teeth";
const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Hi!%20I%20read%20the%20article%20about%20veneers%20and%20enamel%20and%20I'd%20like%20to%20ask%20about%20my%20case.";
const WA_SIMULATOR_CTA = "/en/smile-simulator";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "Do Veneers Damage Your Teeth? The Honest Answer | AM",
    description: "Veneers need minimal enamel preparation in most cases. Why blanket 'no-prep' promises are a half-truth, and what genuinely damages teeth.",
    alternates: { canonical: CANONICAL, languages: hreflangFor("/blog/las-carillas-danan-los-dientes") },
    openGraph: {
        title: "Do veneers damage your teeth?",
        description: "The honest answer about enamel preparation, what 'no-prep' really means and the question to ask your dentist.",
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
    headline: "Do veneers damage your teeth?",
    "image": "https://www.amesteticadental.com/og-image.jpg",
    description: "Veneers need minimal enamel preparation in most cases. Why blanket 'no-prep' promises are a half-truth, and what genuinely damages teeth.",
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

const MITOS = [
    {
        mito: "\"Veneers destroy the enamel\"",
        realidad: "Preparation for modern veneers is minimal: between 0.3 and 0.7 mm for conventional porcelain veneers, and even less for dental contact lenses. For context, natural enamel is between 2 and 2.5 mm thick. The preparation needed represents less than 30% of the enamel layer, and only on the front surface. In most cases some preparation is needed: the goal is the least that still gives a stable result.",
        veredicto: "Myth",
    },
    {
        mito: "\"No-prep is always better: veneers with no preparation are always preferable\"",
        realidad: "Dental contact lenses (minimal or no preparation) are ideal for specific cases: teeth of good size and shape where you only want to change colour or soften the outline. When the tooth is large or badly positioned, bonding a veneer without preparing it produces a paddle-looking tooth, thicker than natural. The minimal preparation exists to achieve a result that looks natural.",
        veredicto: "Partly false",
    },
    {
        mito: "\"Once I get veneers, I have veneers for life\"",
        realidad: "True with nuances. Enamel that has been prepared does not regenerate, so that tooth will always need some kind of restoration on that surface. But that does not mean the treatment never changes: veneers have a lifespan and are eventually replaced. Replacement is a simpler process than the first placement.",
        veredicto: "Partly true",
    },
    {
        mito: "\"Veneers fall off easily\"",
        realidad: "With modern adhesives and correct technique, veneers have a very low failure rate. Clinical studies show survival rates of 90–95% at 10 years for feldspathic porcelain veneers placed correctly. Failures mainly happen due to unprotected bruxism, trauma or poor bonding technique.",
        veredicto: "Myth",
    },
    {
        mito: "\"Veneers cannot be done if I have decay or inflamed gums\"",
        realidad: "True, but it is not a permanent barrier. It is a treatment order: first any active condition (decay, periodontal disease) is resolved, and then the aesthetic treatment goes ahead. At AM Estética Dental we do the initial assessment to identify exactly what needs to be resolved before we start.",
        veredicto: "True — but with a solution",
    },
];

export default function DoVeneersDamageTeethPage() {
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
                            <span className="text-crema/40 font-manrope text-xs uppercase tracking-[0.25em]">Guide</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-[1.08] mb-6">
                            Do veneers damage your teeth?
                        </h1>
                        <p className="text-crema/65 font-manrope text-lg font-light leading-relaxed">
                            The honest answer is more nuanced than either side of the internet will tell you — and it starts with admitting that some preparation is usually needed. It is the question we hear most before someone decides, and it makes sense to ask it. Here we answer it straight, with the real clinical explanation: no marketing and no needless fears.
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
                                Veneers have an ambiguous reputation: for some they are the definitive solution; for others there is a lingering doubt about whether they &ldquo;ruin the natural tooth&rdquo;. The reality is more nuanced and depends on the type of veneer, the case and the operator&rsquo;s technique.
                            </p>
                        </div>

                        <nav className="border border-oro/15 rounded-2xl p-6 bg-carbon-soft">
                            <span className="text-oro/60 font-manrope uppercase tracking-[0.3em] text-[10px] block mb-4">In this article</span>
                            <ol className="space-y-2.5">
                                {[
                                    { n: "01", t: "What does happen when you get veneers", href: "#que-ocurre" },
                                    { n: "02", t: "The most common myths — and the reality", href: "#mitos" },
                                    { n: "03", t: "When veneers are not the best option", href: "#cuando-no" },
                                    { n: "04", t: "The conclusion", href: "#conclusion" },
                                ].map((item) => (
                                    <li key={item.href}>
                                        <a href={item.href} className="flex items-baseline gap-3 group">
                                            <span className="text-oro/40 font-manrope text-[11px] flex-none">{item.n}</span>
                                            <span className="text-crema/70 font-manrope text-sm group-hover:text-oro transition-colors">{item.t}</span>
                                        </a>
                                    </li>
                                ))}
                            </ol>
                        </nav>

                        <section id="que-ocurre" className="scroll-mt-28">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5 leading-snug">What does happen when you get veneers</h2>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed mb-6">
                                To understand the myths you need to know what the real process involves. There are two types of veneer, depending on how they relate to the enamel:
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                                <div className="border border-oro/15 rounded-xl p-6 bg-carbon-soft">
                                    <h3 className="text-crema font-manrope font-medium text-sm mb-3">Minimal-preparation veneers</h3>
                                    <p className="text-crema/60 font-manrope text-xs leading-relaxed mb-3">
                                        A superficial layer of enamel (0.3 to 0.7 mm) is removed so the veneer sits flush with the natural tooth. The result is indistinguishable from a real tooth.
                                    </p>
                                    <p className="text-crema/40 font-manrope text-xs">Feldspathic porcelain · IPS e.max</p>
                                </div>
                                <div className="border border-oro/15 rounded-xl p-6 bg-carbon-soft">
                                    <h3 className="text-crema font-manrope font-medium text-sm mb-3">Minimal-preparation veneers (dental contact lenses)</h3>
                                    <p className="text-crema/60 font-manrope text-xs leading-relaxed mb-3">
                                        They bond to the enamel with minimal preparation. They only apply to specific cases where the tooth has the right size and position.
                                    </p>
                                    <p className="text-crema/40 font-manrope text-xs">Lumineers · Dental contact lenses</p>
                                </div>
                            </div>

                            {/* Clinical wear meter */}
                            <div className="border border-oro/20 rounded-2xl p-6 bg-carbon-soft/50 my-10">
                                <h4 className="text-crema font-manrope font-semibold text-sm mb-2 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-oro animate-pulse" />
                                    Clinical Enamel Wear Meter
                                </h4>
                                <p className="text-crema/55 font-manrope text-xs leading-relaxed mb-6">
                                    Enamel on the front of a tooth is 2.0 to 2.5 mm thick. Compare the proportion of tissue that is actually prepared:
                                </p>

                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between text-[11px] font-manrope mb-1.5">
                                            <span className="text-crema/70">Average thickness of natural enamel</span>
                                            <span className="text-crema font-semibold">2.2 mm (100%)</span>
                                        </div>
                                        <div className="w-full h-3 bg-carbon rounded-full overflow-hidden border border-crema/10">
                                            <div className="h-full bg-crema/80 rounded-full w-full" />
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex justify-between text-[11px] font-manrope mb-1.5">
                                            <span className="text-crema/70 flex items-center gap-1.5">
                                                Minimal preparation <span className="text-oro/70">(ceramic veneer)</span>
                                            </span>
                                            <span className="text-oro font-semibold">0.4 mm (approx. 18%)</span>
                                        </div>
                                        <div className="w-full h-3 bg-carbon rounded-full overflow-hidden border border-oro/10 relative">
                                            <div className="h-full bg-oro rounded-full w-[18%] shadow-[0_0_8px_rgba(201,169,110,0.5)]" />
                                            <div className="absolute right-0 top-0 h-full w-[82%] bg-crema/25" title="Intact enamel preserved" />
                                        </div>
                                        <span className="text-[10px] text-crema/40 font-manrope mt-1 block">
                                            More than 80% of the total enamel thickness stays intact beneath the veneer.
                                        </span>
                                    </div>

                                    <div>
                                        <div className="flex justify-between text-[11px] font-manrope mb-1.5">
                                            <span className="text-crema/70">Minimal preparation <span className="text-green-400/70">(dental contact lens)</span></span>
                                            <span className="text-green-400 font-semibold">up to 0.3 mm (approx. 13%)</span>
                                        </div>
                                        <div className="w-full h-3 bg-carbon rounded-full overflow-hidden border border-green-500/20 relative">
                                            <div className="h-full bg-green-500/30 rounded-full w-[13%]" />
                                            <div className="absolute right-0 top-0 h-full w-[87%] bg-crema/80" />
                                        </div>
                                        <span className="text-[10px] text-green-400/60 font-manrope mt-1 block">
                                            The ultra-thin technique reduces preparation to a minimum. The exact amount is defined case by case.
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-6 pt-5 border-t border-oro/10 grid grid-cols-3 gap-2 text-center text-[10px] font-manrope text-crema/45">
                                    <div>
                                        <span className="text-oro block font-bold text-xs mb-0.5">ENAMEL</span>
                                        Outer layer only
                                    </div>
                                    <div className="border-x border-oro/10">
                                        <span className="text-crema/60 block font-bold text-xs mb-0.5">DENTINE</span>
                                        100% intact
                                    </div>
                                    <div>
                                        <span className="text-crema/60 block font-bold text-xs mb-0.5">NERVE</span>
                                        Fully protected
                                    </div>
                                </div>
                            </div>

                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                In both cases, the adhesive used to cement veneers is strong enough that the veneer-to-tooth bond is more resistant than natural enamel. The point of failure, when it happens, is the veneer — not the tooth underneath.
                            </p>
                        </section>

                        <figure className="rounded-2xl overflow-hidden border border-oro/15">
                            <div className="relative aspect-[16/10]">
                                <Image
                                    src="https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/bruxismo-carillas-ceramicas/bruxismo-desgaste-dental-antes-despues-carillas-ceramicas-labios-portada-dr-ariel-merino-am-estetica-dental-buenos-aires"
                                    alt="Before and after of a rehabilitation with ceramic veneers in a case of bruxism and wear — Dr. Ariel Merino, AM Estética Dental"
                                    fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover"
                                />
                            </div>
                            <figcaption className="px-5 py-3 bg-carbon-soft text-crema/45 font-manrope text-xs">
                                AM case · Rehabilitation with ceramic veneers over teeth with severe wear. The enamel is preserved; the result looks natural.
                            </figcaption>
                        </figure>

                        <section id="mitos" className="scroll-mt-28">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-8">
                                The most common myths — and the reality
                            </h2>
                            <div className="space-y-6">
                                {MITOS.map((item, i) => (
                                    <div key={i} className="border border-oro/12 rounded-2xl overflow-hidden">
                                        <div className="flex items-start justify-between gap-4 p-6 bg-carbon-soft">
                                            <p className="text-crema font-manrope font-medium text-sm italic">{item.mito}</p>
                                            <span className={`flex-none font-manrope text-[9px] uppercase tracking-widest px-3 py-1 rounded-full border ${
                                                item.veredicto === "Myth"
                                                    ? "border-red-800/40 text-red-400/70 bg-red-950/20"
                                                    : item.veredicto === "Partly false" || item.veredicto === "Partly true"
                                                        ? "border-oro/30 text-oro/70 bg-oro/5"
                                                        : "border-green-800/40 text-green-400/70 bg-green-950/20"
                                            }`}>
                                                {item.veredicto}
                                            </span>
                                        </div>
                                        <div className="px-6 py-5 border-t border-oro/8">
                                            <p className="text-crema/65 font-manrope text-sm leading-relaxed">{item.realidad}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5 leading-snug">The honest answer</h2>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">Veneers require some preparation of the enamel in the large majority of cases. Anyone who tells you otherwise as a blanket promise is overselling.</p>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">What we can say honestly is this: with minimally invasive technique, that preparation is minimal — and in exchange you get a result that is stable for 10 to 20 years. The goal is always to remove as little tooth structure as possible, not to claim we remove none.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5 leading-snug">Why &ldquo;no-prep&rdquo; is usually a half-truth</h2>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">Ultra-thin veneers of around 0.3 mm genuinely allow very conservative preparation. But whether they apply depends on the position of your tooth, the thickness of your enamel, your bite and the change you want.</p>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">If a tooth is already well positioned and you only want to refine colour or shape, preparation can be almost imperceptible. If a tooth is protruded, rotated or you want a significant change in volume, bonding a veneer without preparing it produces a bulky, artificial-looking result. In those cases the honest recommendation is minimal preparation, or moving the tooth first with aligners.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5 leading-snug">Is the process reversible?</h2>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">Once enamel has been prepared, it does not grow back. That is a fact worth understanding before you start, and it is why the decision deserves a proper diagnosis rather than an impulse.</p>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">This is exactly why we design the result in 3D first and only proceed once you approve it. The irreversible step should never be the step where you find out what the outcome looks like.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5 leading-snug">What genuinely damages teeth</h2>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">In our experience, the damage rarely comes from the veneer itself. It comes from poor indication: veneers placed on teeth that needed orthodontics first, or on gums that were not healthy, or with a bite that was never assessed.</p>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">A well-indicated, well-made veneer protects the tooth underneath it. A badly indicated one creates a problem that did not exist before.</p>
                        </section>

                        <section id="cuando-no" className="scroll-mt-28">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5">
                                When veneers are not the best option
                            </h2>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed mb-6">
                                Part of doing the work well is knowing when not to do it. There are situations where veneers are not the right indication:
                            </p>
                            <div className="space-y-3">
                                {[
                                    "Teeth with very little enamel available (the adhesive has no quality surface to anchor to)",
                                    "Severe bruxism with no possibility of a suitable night guard",
                                    "Active decay or untreated periodontal disease",
                                    "Severe crowding that requires orthodontics first",
                                    "Patients with very aggressive biting habits who are not willing to change them",
                                ].map((punto, i) => (
                                    <div key={i} className="flex items-start gap-4 py-3 border-b border-oro/8 last:border-0">
                                        <span className="text-oro/35 font-manrope text-sm flex-none mt-0.5">—</span>
                                        <p className="text-crema/65 font-manrope text-sm leading-relaxed">{punto}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-6 border border-oro/15 rounded-xl p-5 bg-carbon-soft">
                                <p className="text-crema/65 font-manrope text-sm leading-relaxed">
                                    <span className="text-oro font-medium">Note:</span> the initial assessment exists precisely to identify these cases. Not everyone is a direct candidate, and that is not a problem — there are alternatives for each situation.
                                </p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5 leading-snug">The question to ask your dentist</h2>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">Ask them to quantify it: roughly how much enamel will be removed in your case, and why that amount. If they cannot answer, or if they promise categorically that nothing will be touched, that tells you something.</p>
                            <p className="text-crema/72 font-manrope text-base leading-relaxed">Our principle is minimal intervention. We use ultra-thin veneers whenever the case allows it. When preparation is needed, we explain exactly how much and why, before anything begins.</p>
                        </section>

                        <section id="conclusion" className="border-t border-oro/15 pt-10 scroll-mt-28">
                            <h2 className="text-2xl font-manrope font-light text-crema mb-4">The conclusion</h2>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed mb-4">
                                Modern veneers, well indicated and well placed, do not damage teeth. The enamel removed with current techniques is minimal and controlled. Dental contact lenses, in turn, do not require removing any tooth structure in most cases.
                            </p>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                What can damage a tooth is a poorly placed veneer, with deficient adhesive, in a patient who was not properly assessed. That is why the operator and the protocol matter as much as the material.
                            </p>
                        </section>

                        {/* Simulator CTA */}
                        <section className="relative rounded-2xl overflow-hidden border border-oro/25">
                            <div className="absolute inset-0">
                                <Image
                                    src="https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/diseno-sonrisa-diastemas/diseno-sonrisa-cierre-diastemas-antes-despues-rostro-portada-dr-ariel-merino-am-estetica-dental-puerto-madero-buenos-aires"
                                    alt="Smile design with veneers — before and after — AM Estética Dental, Puerto Madero"
                                    fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover"
                                />
                                <div className="absolute inset-0 bg-carbon/80 backdrop-blur-[2px]" />
                            </div>
                            <div className="relative p-8 text-center">
                                <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">Before you decide, come with an idea</span>
                                <h3 className="text-crema font-manrope font-light text-xl mb-4">
                                    See how your smile could look <span className="font-cormorant italic text-oro">in seconds</span>
                                </h3>
                                <p className="text-crema/65 font-manrope text-sm mb-6 max-w-md mx-auto">
                                    Upload a photo and our AI simulator shows you a preview of your smile with veneers. No commitment, online.
                                </p>
                                <Link
                                    href={WA_SIMULATOR_CTA}
                                    className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-3.5 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
                                >
                                    Simulate my smile →
                                </Link>
                            </div>
                        </section>

                        <section className="border border-oro/20 rounded-2xl p-8 bg-carbon-soft text-center">
                            <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">Want to know if you are a candidate?</span>
                            <h3 className="text-crema font-manrope font-light text-xl mb-4">
                                We assess your case with clinical judgement
                            </h3>
                            <p className="text-crema/55 font-manrope text-sm mb-6 max-w-md mx-auto">
                                Send us photos of your smile on WhatsApp. We will tell you whether you are a candidate, which type of veneer applies to your case and what result you can expect.
                            </p>
                            <a
                                href={WA}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-3.5 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
                            >
                                Ask on WhatsApp →
                            </a>
                        </section>
                    </div>
                </article>

                <section className="px-6 md:px-12 pb-20">
                    <div className="max-w-3xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Keep reading</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { nombre: "Ultra-thin veneers", desc: "The most conservative ceramic option, explained.", href: "/en/ultra-thin-veneers-buenos-aires" },
                                { nombre: "How long do veneers last?", desc: "Durability, maintenance and replacement.", href: "/en/blog/how-long-do-porcelain-veneers-last" },
                                { nombre: "Questions before getting veneers", desc: "The five questions that clear up the enamel doubt.", href: "/blog/preguntas-antes-de-hacerse-carillas" },
                                { nombre: "Feldspathic porcelain vs lithium disilicate", desc: "How much enamel each material needs.", href: "/blog/carillas-disilicato-vs-porcelana-feldespatica" },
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
                      tratamientos={["Dental Erosion", "Ceramic Veneers"]}
                      cantidad={3}
                      titulo="Real cases, including worn enamel"
                      bajada="Some of these arrived with enamel already lost. The case file states how much tooth was prepared."
                    />
                  </div>
                </section>

                <Contacto lang="en" />
            </main>
        </>
    );
}
