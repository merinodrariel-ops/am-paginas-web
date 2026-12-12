import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Contacto from "@/components/Contacto";
import EquipoAM from "@/components/EquipoAM";
import Prensa from "@/components/Prensa";
import { CLINICA_REF } from "@/lib/equipo-schema";
import { ENTREVISTA_LA_NACION, notaPrensaSchema } from "@/lib/prensa";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIOS_TRAYECTORIA, ANIOS_LABEL, ANIO_TITULO } from "@/lib/trayectoria";
import { SAME_AS_DR } from "@/lib/entidad";
import { RESENAS } from "@/lib/reviews";

const CANONICAL = "https://www.amesteticadental.com/en/dr-ariel-merino";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: "Dr. Ariel Merino — Cosmetic Dentist, Buenos Aires | AM",
  description:
    `${ANIOS_TRAYECTORIA} years dedicated almost exclusively to high-complexity cosmetic dentistry. Founder of AM Estética Dental, featured by Forbes.`,
  alternates: {
    canonical: CANONICAL,
    languages: hreflangFor("/dr-ariel-merino"),
  },
  openGraph: {
    title: "Dr. Ariel Merino — Cosmetic Dentist in Buenos Aires",
    description:
      "Specialist in porcelain veneers, digital smile design and aesthetic rehabilitation. Puerto Madero, Buenos Aires.",
    url: CANONICAL,
    locale: "en_US",
    type: "profile",
  },
};

// Schema Physician/Person — señal de entidad clave para Google y para que las
// IAs citen al Dr. Merino como fuente en inglés.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.arielmerino.com/#person",
  name: "Dr. Ariel Merino",
  jobTitle: "Cosmetic Dentist",
  description:
    `Cosmetic dentist who qualified at the Universidad Católica de La Plata in ${ANIO_TITULO}, with ${ANIOS_TRAYECTORIA} years dedicated almost exclusively to high-complexity cosmetic dentistry. Founder and clinical director of AM Estética Dental in Puerto Madero, Buenos Aires.`,
  url: CANONICAL,
  sameAs: SAME_AS_DR,
  knowsLanguage: ["es", "en"],
  medicalSpecialty: "Dentistry",
  knowsAbout: [
    "Porcelain veneers",
    "Digital smile design",
    "Ultra-thin veneers",
    "Aesthetic oral rehabilitation",
    "Dental tourism",
  ],
  identifier: { "@type": "PropertyValue", propertyID: "National dental license", value: "MN 34.869" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "UCALP — Universidad Católica de La Plata" },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "University of Pennsylvania School of Dental Medicine",
    url: "https://www.dental.upenn.edu/",
  },
  worksFor: CLINICA_REF,
  subjectOf: [notaPrensaSchema(ENTREVISTA_LA_NACION)],

};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.amesteticadental.com/en" },
    { "@type": "ListItem", position: 2, name: "Dr. Ariel Merino", item: CANONICAL },
  ],
};

const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Hi!%20I'd%20like%20to%20book%20a%20consultation%20with%20Dr.%20Merino.";

const AREAS = [
  { titulo: "Porcelain Veneers", href: "/en/porcelain-veneers-buenos-aires", texto: "Cases with a complete change of shape, color and proportion, focused on naturalness and permanence." },
  { titulo: "Digital Smile Design", href: "/en/smile-design-buenos-aires", texto: "Visual planning of the result before any preparation or restoration begins." },
  { titulo: "Ultra-Thin Veneers", href: "/en/ultra-thin-veneers-buenos-aires", texto: "Ultra-conservative protocols for cases where the goal is to improve without overdoing it." },
  { titulo: "Invisible Aligners", href: "/en/invisible-aligners-buenos-aires", texto: "Correcting tooth position as part of a complete aesthetic plan." },
];

export default function DrMerinoEnPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Navbar />

      <main className="bg-carbon text-crema font-manrope overflow-hidden" lang="en">

        {/* HERO */}
        <section className="relative px-6 md:px-12 pt-36 pb-20">
          <div className="absolute right-[-8%] top-[10%] w-[520px] h-[520px] rounded-full bg-oro/6 blur-[140px] pointer-events-none" />
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
            <div>
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-7">
                Professional profile · Puerto Madero · Buenos Aires
              </span>
              <h1 className="text-5xl md:text-6xl font-manrope font-light text-crema leading-[1.0] mb-4">
                Dr. Ariel Merino
              </h1>
              <p className="text-oro font-manrope text-lg mb-8">
                Cosmetic Dentist · Founder of AM Estética Dental
              </p>
              <Link href={`/en/press#${ENTREVISTA_LA_NACION.id}`} className="inline-block mb-5 text-sm text-crema/65 underline underline-offset-4">
                Interviewed by La Nación (December 2026)
              </Link>
              <p className="text-crema/70 font-manrope text-base leading-relaxed mb-5">
                {ANIOS_TRAYECTORIA} years of practice since his degree in {ANIO_TITULO}, dedicated almost exclusively to high-complexity cosmetic dentistry.
              </p>
              <p className="text-crema/70 font-manrope text-base leading-relaxed mb-10">
                Specialist in porcelain veneers, digital smile design and aesthetic rehabilitation. He personally handles every case from Puerto Madero, with an approach built on clinical precision and a natural result.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
                >
                  Book a consultation with Dr. Merino →
                </a>
                <Link
                  href="/en/cosmetic-dentistry-buenos-aires"
                  className="inline-flex items-center gap-2 text-crema/55 font-manrope text-sm hover:text-crema transition-colors pt-3 sm:pt-4"
                >
                  ← See cosmetic dentistry treatments
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-8 mt-12 pt-8 border-t border-oro/10">
                {[
                  { v: "MN 34.869", l: "national dental licence" },
                  { v: ANIOS_LABEL.replace("años", "years"), l: "of practice in cosmetic dentistry" },
                  { v: "UCALP", l: `dental degree, ${ANIO_TITULO}` },
                  { v: "Forbes", l: "editorial recognition" },
                  { v: "AOA", l: "postgraduate degree in oral rehabilitation and aesthetics" },
                  { v: RESENAS.estrellas, l: RESENAS.en },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="text-oro font-manrope font-semibold text-lg">{s.v}</div>
                    <div className="text-crema-muted font-manrope text-xs">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
            <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden border border-oro/15 bg-carbon-soft">
              <Image
                src="https://res.cloudinary.com/drctvgyqd/image/upload/v1784870282/dr-merino/dr-ariel-merino-traje-perfil.webp"
                alt="Dr. Ariel Merino in a blue suit at AM Estética Dental, Puerto Madero"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon/70 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-2 md:-left-8 bg-carbon border border-oro/20 rounded-2xl px-5 py-4 shadow-xl max-w-[240px]">
              <p className="text-oro font-manrope text-[10px] uppercase tracking-[0.3em] mb-2">Direct consultation</p>
              <p className="text-crema/75 font-manrope text-xs leading-relaxed">
                Evaluation, planning and final definition of the case with Dr. Merino&apos;s direct judgement.
              </p>
            </div>
            </div>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-14 items-center">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-oro/10 bg-carbon">
              <Image
                src="https://res.cloudinary.com/drctvgyqd/image/upload/v1784870272/dr-merino/dr-ariel-merino-ambo-principal.webp"
                alt="Dr. Ariel Merino in clinical scrubs at AM Estética Dental"
                fill
                sizes="(max-width: 1024px) 100vw, 36vw"
                className="object-cover object-top"
              />
            </div>
            <div>
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Trajectory</span>
              <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-10">
                A practice focused exclusively on{" "}
                <span className="font-cormorant italic text-oro">cosmetic dentistry</span>
              </h2>
              <div className="space-y-6 max-w-3xl">
                <p className="text-crema/70 font-manrope text-base leading-relaxed">
                  Ariel Merino trained as a dentist at UCALP and completed a postgraduate degree in Oral Rehabilitation and Aesthetics at AOA. Since then he has oriented his entire practice toward treatments where the visual result has to live up to the patient&apos;s face, profession and lifestyle.
                </p>
                <p className="text-crema/70 font-manrope text-base leading-relaxed">
                  At AM Estética Dental he works on porcelain veneer cases, ultra-thin veneers, digital smile design and complex aesthetic rehabilitations. The focus is not on doing more, but on intervening as little as necessary to achieve a decisive, natural change.
                </p>
                <p className="text-crema/70 font-manrope text-base leading-relaxed">
                  He was a guest lecturer in prosthodontics at the <strong className="text-crema">University of Pennsylvania School of Dental Medicine (Penn Dental)</strong>, one of the most prestigious dental schools in the United States, where he gave a lecture on Full Veneers.
                </p>
                <p className="text-crema/70 font-manrope text-base leading-relaxed">
                  His name appears in media, public profiles and editorial pieces as part of building real authority: clinical practice, visible cases, brand presence and consistent public information.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-b border-oro/10">
          <div className="max-w-5xl mx-auto">
            <span className="text-oro uppercase tracking-[0.4em] text-xs block mb-6">International teaching · Penn Dental Medicine</span>
            <h2 className="text-3xl md:text-4xl font-light leading-tight mb-6">Instructor for <span className="font-cormorant italic text-oro">&ldquo;Full Veneers&rdquo;</span> at the University of Pennsylvania</h2>
            <div className="space-y-5 max-w-3xl text-crema/70 leading-relaxed">
              <p>The University of Pennsylvania School of Dental Medicine is one of the founding dental schools of the United States. In the catalogue of its <em>Continuing Dental Education</em> programme, the porcelain veneers course <em>Full Veneers</em> is listed under the name of Ariel Merino, DDS.</p>
              <p>It is taught in English and accredited with 1.5 CE credits: the ones an American dentist needs to renew their licence. Unlike a conference talk, an accredited course is backed by the school, which reviews who teaches and what they teach before granting the credits.</p>
            </div>
            <div className="flex flex-wrap gap-5 mt-7 text-oro">
              <Link href="/blog/curso-carillas-universidad-de-pensilvania" hrefLang="es" className="underline underline-offset-4">What this credential means (in Spanish) →</Link>
              <a href="https://cde.dental.upenn.edu/Course/38-Full-Veneers" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">See the course in Penn’s catalogue →</a>
            </div>
          </div>
        </section>


        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Conferences · Expodent 2026</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-8">
              Artificial intelligence applied to{" "}
              <span className="font-cormorant italic text-oro">smile design</span>
            </h2>
            <div className="space-y-5 max-w-3xl">
              <p className="text-crema/70 font-manrope text-base leading-relaxed">
                At Expodent 2026, held at La Rural in Buenos Aires, Dr. Ariel Merino presented a conference on artificial intelligence, digital planning and 3D technology applied to cosmetic dentistry.
              </p>
              <p className="text-crema/70 font-manrope text-base leading-relaxed">
                The presentation addressed how digital tools can help structure communication with the patient, visualise alternatives and support clinical decision-making without replacing dental diagnosis.
              </p>
            </div>
            <a
              href="https://youtu.be/4tH0A3Qoj4A"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-8 border border-oro/30 text-oro px-6 py-3 rounded-full font-manrope font-semibold text-sm hover:bg-oro/10 transition-colors"
            >
              Watch the conference on YouTube →
            </a>
          </div>
        </section>

        <section className="px-6 md:px-12 pb-20">
          <figure className="max-w-4xl mx-auto rounded-2xl border border-oro/15 overflow-hidden">
            <iframe
              title="Dr. Ariel Merino at Expodent 2026 (in Spanish)"
              src="https://www.youtube-nocookie.com/embed/4tH0A3Qoj4A"
              className="block w-full aspect-video border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <figcaption className="px-6 py-4 text-sm text-crema/65">
              Full video: Smile Design with AI, the Digital Revolution in Modern Dentistry. Original presentation in Spanish.{" "}
              <a href="https://youtu.be/4tH0A3Qoj4A" className="text-oro underline underline-offset-4" target="_blank" rel="noopener noreferrer">Watch on YouTube →</a>
            </figcaption>
          </figure>
        </section>

        {/* AREAS */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Specialities</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-12">
              Areas in which{" "}
              <span className="font-cormorant italic text-oro">Dr. Merino</span> works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {AREAS.map((a) => (
                <Link key={a.titulo} href={a.href} className="block border border-oro/15 rounded-2xl p-7 bg-carbon hover:border-oro/30 transition-colors">
                  <h3 className="text-crema font-manrope font-medium text-base mb-3">{a.titulo}</h3>
                  <p className="text-crema/65 font-manrope text-sm leading-relaxed">{a.texto}</p>
                  <span className="text-oro/40 text-sm mt-4 block">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* RELATED */}
        <section className="py-16 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8 text-center">Explore</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { nombre: "Before & After", desc: "Real documented clinical cases.", href: "/en/before-after" },
                { nombre: "The Team", desc: "The multidisciplinary team behind every case.", href: "/en/team" },
                { nombre: "Dental Tourism", desc: "For patients traveling from abroad.", href: "/en/dental-tourism-argentina" },
              ].map((t) => (
                <Link
                  key={t.nombre}
                  href={t.href}
                  className="border border-oro/15 rounded-2xl p-6 bg-carbon-soft hover:border-oro/35 transition-colors group"
                >
                  <h3 className="text-crema font-manrope font-medium text-sm mb-2 group-hover:text-oro transition-colors">{t.nombre}</h3>
                  <p className="text-crema/55 font-manrope text-xs leading-relaxed">{t.desc}</p>
                  <span className="text-oro/40 group-hover:text-oro transition-colors text-sm mt-3 block">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { titulo: "Training", detalle: "Dentist · UCALP (2010) · National licence (M.N.) 34.869\nPostgraduate degree in Oral Rehabilitation and Aesthetics · AOA\nInstructor of the \"Full Veneers\" course · Penn Dental Medicine · University of Pennsylvania" },
              { titulo: "Location", detalle: "Camila O'Gorman 412, Office 101\nPuerto Madero, Buenos Aires" },
              { titulo: "Public profiles", detalle: "LinkedIn, Instagram, YouTube, TikTok and Wikidata with consistent data about the doctor and the clinic." },
            ].map((item) => (
              <div key={item.titulo} className="border border-oro/15 rounded-2xl p-6 bg-carbon">
                <p className="text-oro font-manrope text-[10px] uppercase tracking-[0.3em] mb-3">{item.titulo}</p>
                <p className="text-crema/70 font-manrope text-sm leading-relaxed whitespace-pre-line">{item.detalle}</p>
              </div>
            ))}
          </div>
        </section>

        <Prensa lang="en" />

        <section className="py-28 px-6 md:px-12 text-center">
          <div className="max-w-2xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Next step</span>
            <h2 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
              If you want to be treated by <span className="font-cormorant italic text-oro">Dr. Merino</span>, start with an initial evaluation
            </h2>
            <p className="text-crema/60 font-manrope text-base mb-10">
              The consultation serves to understand your case, define whether you need veneers, aligners or smile design, and set out a realistic plan before making any decision.
            </p>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-manrope font-semibold text-base hover:bg-oro-light transition-colors"
            >
              Chat on WhatsApp →
            </a>
          </div>
        </section>

        <Contacto lang="en" />
        <EquipoAM lang="en" />
      </main>
    </>
  );
}
