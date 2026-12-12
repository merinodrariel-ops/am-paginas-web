import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import Contacto from "@/components/Contacto";
import CasosBanda from "@/components/CasosBanda";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIOS_TRAYECTORIA } from "@/lib/trayectoria";
import { RESENAS } from "@/lib/reviews";

const CANONICAL = "https://www.amesteticadental.com/en/cosmetic-dentistry-buenos-aires";
const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Hi!%20I'd%20like%20to%20know%20which%20treatment%20fits%20my%20case.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: "Cosmetic Dentistry in Buenos Aires | AM Estética Dental",
  description:
    "Porcelain veneers, digital smile design, invisible aligners and implants in Puerto Madero. In-house lab, and featured by Forbes.",
  alternates: { canonical: CANONICAL, languages: hreflangFor("/estetica-dental") },
  openGraph: {
    title: "Cosmetic Dentistry in Buenos Aires | AM Estética Dental",
    description: "Veneers, smile design, aligners and implants in Puerto Madero. Featured by Forbes.",
    url: CANONICAL,
    locale: "en_US",
    type: "website",
  },
};

const faqItems = [
  {
    pregunta: "What is cosmetic dentistry?",
    respuesta:
      "Cosmetic dentistry is the branch of dentistry dedicated to improving the appearance of the teeth, the gums and the smile overall. It includes treatments such as porcelain veneers, digital smile design, ambulatory whitening, invisible aligners, gum contouring and aesthetic implants. Unlike general dentistry, the focus is on the visual result and how it integrates with the whole face.",
  },
  {
    pregunta: "What is the difference between cosmetic and general dentistry?",
    respuesta:
      "General dentistry deals with health: cavities, gums, pain. Cosmetic dentistry deals with the visual result: colour, shape, symmetry, proportions. At AM Estética Dental we only take aesthetic cases, with treatments planned for durable and natural results.",
  },
  {
    pregunta: "How do I know which treatment I need?",
    respuesta:
      "At the initial assessment we analyse your case and explain your options. There is no universal treatment. The decision depends on what you want to change, how much change you are willing to make, your budget and the baseline condition of your dentition. Digital smile design lets you see the result of different options before starting.",
  },
  {
    pregunta: "Is there a correct order of treatments?",
    respuesta:
      "Yes. In combined cases, the order matters. For example: orthodontics or aligners come before veneers. Whitening goes before fabricating veneers to adjust the shade. Gum contouring can go before or be integrated into the process. At the initial consultation we plan the correct order for your case.",
  },
  {
    pregunta: "Is there a recommended age range for cosmetic dentistry?",
    respuesta:
      "No. Aesthetic treatments are indicated for adults in general, from 18 years old to any age. The criterion is the condition of the dentition and the patient's goal, not age.",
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

const TREATMENTS = [
  { nombre: "Porcelain Veneers", desc: "Porcelain veneers that change colour, shape and proportion, with a durable, natural result.", href: "/en/porcelain-veneers-buenos-aires" },
  { nombre: "Contact Lenses (Ultra-Thin Veneers)", desc: "The ultra-thin alternative for subtle changes and maximum naturalness.", href: "/en/ultra-thin-veneers-buenos-aires" },
  { nombre: "Digital Smile Design", desc: "Plan and approve the result in 3D before anything begins.", href: "/en/smile-design-buenos-aires" },
  { nombre: "Invisible Aligners", desc: "Orthodontics without brackets. Digital planning and continuous follow-up.", href: "/en/invisible-aligners-buenos-aires" },
  { nombre: "AM Aligners", desc: "Our invisible aligner system, integrated with clinical judgment and smile design.", href: "/en/invisible-aligners-buenos-aires" },
  { nombre: "Dental Implants", desc: "The permanent solution for missing teeth.", href: "/en/dental-implants-buenos-aires" },
  { nombre: "Ambulatory Teeth Whitening", desc: "Custom trays and low-concentration gel, 7 to 10 days, with no white-food diet.", href: "/en/teeth-whitening-buenos-aires" },
];

const GUIDES = [
  { nombre: "Veneers Cost", desc: "What really drives the value of a well-planned aesthetic treatment.", href: "/en/veneers-cost-buenos-aires" },
  { nombre: "Veneers vs Aligners", desc: "To know whether you need to change shape or move teeth first.", href: "/en/veneers-vs-aligners" },
  { nombre: "Porcelain vs Composite", desc: "Compare durability, maintenance and visual result.", href: "/en/porcelain-vs-composite-veneers" },
];

export default function CosmeticDentistryPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      <main className="bg-carbon text-crema font-manrope">

        <section className="relative min-h-[75dvh] flex items-center px-6 md:px-12 pt-32 pb-20">
          <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
          <div className="max-w-4xl mx-auto w-full">
            <span className="text-oro uppercase tracking-[0.4em] text-xs block mb-8">
              AM Estética Dental · Puerto Madero · Buenos Aires
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-crema leading-[1.0] mb-7">
              Cosmetic Dentistry<br />
              <span className="font-cormorant italic text-oro">in Puerto Madero</span>
            </h1>
            <p className="text-crema/68 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-2xl">
              The most recognised cosmetic dentistry clinic in Argentina. Porcelain veneers, digital smile design, invisible aligners and implants. Recognised by Forbes. Dr. Ariel Merino.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-semibold text-sm hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">
                Request an initial assessment →
              </a>
              <Link href="/en" className="inline-flex items-center gap-2 text-crema/55 text-sm hover:text-crema transition-colors pt-3 sm:pt-4">
                ← See the full site
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-6 mt-14 pt-8 border-t border-oro/10">
              {[
                { v: RESENAS.estrellas, l: RESENAS.en },
                { v: "Forbes", l: "Argentina" },
                { v: String(ANIOS_TRAYECTORIA), l: "years in cosmetic dentistry" },
                { v: "Puerto Madero", l: "CABA" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-oro font-manrope font-semibold text-lg">{s.v}</div>
                  <div className="text-crema-muted font-manrope text-xs">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-oro uppercase tracking-[0.4em] text-xs block mb-6">Our speciality</span>
              <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
                Dentistry that{" "}
                <span className="font-cormorant italic text-oro">transforms lives</span>
              </h2>
              <p className="text-crema/70 text-base leading-relaxed mb-5">
                At AM Estética Dental we only do aesthetic treatments. We are not a general dentistry clinic. Every treatment is planned to achieve a precise visual result, in harmony with the face and lasting over time.
              </p>
              <p className="text-crema/70 text-base leading-relaxed">
                We work with prior digital design, top-line materials and strict clinical judgment. The result you see on screen before starting is the same one you will see in the mirror when we finish.
              </p>
            </div>
            <div className="space-y-5">
              {[
                { t: "Exclusive focus on aesthetics", d: "We do not treat emergencies or general dentistry. Every schedule slot is for a planned aesthetic case." },
                { t: "Digital design in every case", d: "Every treatment starts with a digital simulation. You see the result before any procedure begins." },
                { t: "Forbes Argentina recognition", d: "The only dental clinic in the country recognised by the most demanding business media in the world." },
                { t: "Real patients, no filters", d: "All our cases are real patients. No smile editing, no stock images." },
              ].map((item) => (
                <div key={item.t} className="flex gap-4">
                  <span className="text-oro mt-1.5 flex-none">◆</span>
                  <div>
                    <div className="text-crema font-manrope font-medium text-sm mb-1">{item.t}</div>
                    <div className="text-crema-muted font-manrope text-xs leading-relaxed">{item.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Treatments</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
              All cosmetic{" "}
              <span className="font-cormorant italic text-oro">dentistry treatments</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {TREATMENTS.map((t) => (
                <Link key={t.nombre} href={t.href} className="border border-oro/15 rounded-2xl p-6 bg-carbon-soft hover:border-oro/35 transition-colors group">
                  <h3 className="text-crema font-manrope font-medium text-sm mb-2 group-hover:text-oro transition-colors">{t.nombre}</h3>
                  <p className="text-crema/55 font-manrope text-xs leading-relaxed">{t.desc}</p>
                  <span className="text-oro/40 group-hover:text-oro transition-colors text-sm mt-3 block">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
            <div className="md:col-span-2">
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">The specialist</span>
              <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
                Dr. Ariel Merino
              </h2>
              <p className="text-crema/70 font-manrope text-base leading-relaxed mb-5">
                A cosmetic dentist with {ANIOS_TRAYECTORIA} years of practice dedicated almost exclusively to cosmetic dentistry. Featured by Forbes Argentina. Chosen to design the smile of a Miss Universe.
              </p>
              <p className="text-crema/70 font-manrope text-base leading-relaxed">
                Every patient is treated personally by Dr. Merino. We do not delegate cases. There are no residents. Every assessment, every design and every placement passes through his direct judgment.
              </p>
              <Link href="/en/dr-ariel-merino" className="inline-flex items-center gap-2 text-oro font-manrope text-sm mt-6 hover:text-oro-light transition-colors">
                View Dr. Ariel Merino&apos;s full profile →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: "4.9★", l: "Google" },
                { v: "Forbes", l: "Argentina" },
                { v: "Miss Universe", l: "Patient" },
                { v: String(ANIOS_TRAYECTORIA), l: "years in cosmetic dentistry" },
              ].map((s) => (
                <div key={s.l} className="border border-oro/15 rounded-xl px-4 py-5 text-center bg-carbon">
                  <div className="text-oro font-manrope font-semibold text-base">{s.v}</div>
                  <div className="text-crema-muted font-manrope text-xs mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12">
          <div className="max-w-3xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Frequently asked questions</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              Questions about{" "}
              <span className="font-cormorant italic text-oro">cosmetic dentistry</span>
            </h2>
            <SeoFaq items={faqItems} />
          </div>
        </section>

        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8 text-center">Guides to help you decide</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {GUIDES.map((item) => (
                <Link key={item.nombre} href={item.href} className="border border-oro/15 rounded-2xl p-6 bg-carbon hover:border-oro/35 transition-colors group">
                  <h3 className="text-crema font-manrope font-medium text-sm mb-2 group-hover:text-oro transition-colors">{item.nombre}</h3>
                  <p className="text-crema/55 font-manrope text-xs leading-relaxed">{item.desc}</p>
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
              cantidad={6}
              titulo="What we do, on real patients"
              bajada="Every case has its own file with diagnosis, material and follow-up. No stock photography."
            />
          </div>
        </section>

        <section className="py-20 px-6 md:px-12 text-center">
          <div className="max-w-2xl mx-auto">
            <span className="text-oro uppercase tracking-[0.4em] text-xs block mb-6">Get started</span>
            <h2 className="text-4xl md:text-5xl font-light text-crema leading-tight mb-6">
              The initial assessment{" "}
              <span className="font-cormorant italic text-oro">is the first step</span>
            </h2>
            <p className="text-crema/60 text-base mb-10">
              We analyse your case, explain the options and design the result digitally. No commitment.
            </p>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-semibold text-base hover:bg-oro/90 transition-colors">
              Ask on WhatsApp →
            </a>
          </div>
        </section>

        <Contacto lang="en" />
      </main>
    </>
  );
}
