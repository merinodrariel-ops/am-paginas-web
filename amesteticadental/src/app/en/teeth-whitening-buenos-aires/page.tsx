import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import Contacto from "@/components/Contacto";
import CasosBanda from "@/components/CasosBanda";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIO } from "@/lib/anio";

const CANONICAL = "https://www.amesteticadental.com/en/teeth-whitening-buenos-aires";
const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Hi!%20I'd%20like%20information%20about%20teeth%20whitening.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: `At-Home Teeth Whitening in Buenos Aires — Cost ${ANIO} | AM`,
  description:
    "At-home teeth whitening in Puerto Madero: custom trays and low-concentration gel over 7 to 10 days. No white-food diet, far less sensitivity risk.",
  alternates: { canonical: CANONICAL, languages: hreflangFor("/blanqueamiento-dental-precio-buenos-aires") },
  openGraph: {
    title: "At-Home Teeth Whitening in Buenos Aires | AM Estética Dental",
    description: "Custom trays, low-concentration gel, 7 to 10 days. Puerto Madero, Buenos Aires.",
    url: CANONICAL,
    locale: "en_US",
    type: "website",
  },
};

const faqItems = [
  {
    pregunta: "Why at-home whitening instead of an in-office session?",
    respuesta:
      "Because it is safer and the result is just as good. In-office whitening uses high-concentration gel to get a visible change in one session, which raises the risk of sensitivity, gum irritation and enamel damage. At-home whitening uses a low concentration (10–16% carbamide peroxide) sustained over 7 to 10 days: the same result, with much less risk.",
  },
  {
    pregunta: "Does at-home whitening hurt?",
    respuesta:
      "The sensitivity risk is much lower than with in-office whitening, precisely because the gel concentration is low. If it happens, it is usually mild and temporary. Drying your teeth a little before placing the tray with the gel helps.",
  },
  {
    pregunta: "Do I need to follow a white-food diet?",
    respuesta:
      "No. Unlike older advice, with this method you keep eating normally during the 7 to 10 days. There is no need to cut out coffee, wine or any particular food.",
  },
  {
    pregunta: "How many hours a day do I wear the tray?",
    respuesta:
      "Two to three hours if you use it during the day. In practice, almost all patients (99.9%) simply prefer to sleep with the tray in, because it is easier and does not interrupt their routine.",
  },
  {
    pregunta: "How long does the result last?",
    respuesta:
      "Between 1 and 3 years depending on habits. Coffee, wine, tea and tobacco speed up re-darkening. With maintenance syringes and the same trays, a touch-up is simple.",
  },
  {
    pregunta: "Can whitening be done on veneers or crowns?",
    respuesta:
      "No. Whitening only works on natural enamel. Ceramics, composites and crowns do not change colour. If you have existing restorations, we assess this at the initial consultation to coordinate the treatment properly.",
  },
  {
    pregunta: "Does whitening work on fluorosis or tetracycline stains?",
    respuesta:
      "These stains respond less well to conventional whitening. In those cases, ceramic veneers or dental contact lenses are usually a better option for achieving the result you want.",
  },
  {
    pregunta: "How much does at-home teeth whitening cost in Buenos Aires?",
    respuesta:
      "The investment includes the scan, the two custom trays and the gel syringe kit for the 7 to 10 days of treatment. The exact investment is defined at the initial consultation, based on the diagnosis.",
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

const BLANQ_CDN = "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/blanqueamiento-ambulatorio";
const IMG = {
  cubeta: `${BLANQ_CDN}/cubeta-blanqueamiento-dental-ambulatoria-a-medida-editorial-dr-ariel-merino-am-estetica-dental-buenos-aires`,
  jeringas: `${BLANQ_CDN}/jeringas-gel-blanqueamiento-dental-ambulatorio-editorial-dr-ariel-merino-am-estetica-dental-buenos-aires`,
};
const VIDEO_CUBETA = {
  mp4: "https://res.cloudinary.com/drctvgyqd/video/upload/q_auto/blanqueamiento-ambulatorio/cubeta-blanqueamiento-giro-360-dr-ariel-merino-am-estetica-dental-buenos-aires.mp4",
  poster: IMG.cubeta,
};
const VIDEO_JERINGAS = {
  mp4: "https://res.cloudinary.com/drctvgyqd/video/upload/q_auto/blanqueamiento-ambulatorio/jeringas-blanqueamiento-giro-360-dr-ariel-merino-am-estetica-dental-buenos-aires.mp4",
  poster: IMG.jeringas,
};

const TIPOS = [
  {
    titulo: "Scan and custom trays",
    desc: "We scan your mouth and make two trays — upper and lower — tailored to you, like a suit. No generic pharmacy moulds.",
    ideal: "The first step, always. Without well-fitted trays there is no even whitening.",
  },
  {
    titulo: "Gel syringes, at home",
    desc: "We give you syringes with carbamide peroxide gel at 10–16%, a low concentration. You apply it yourself in the trays.",
    ideal: "Most patients use it while sleeping; it can also be used 2 to 3 hours during the day.",
  },
  {
    titulo: "7 to 10 days of use",
    desc: "The process is cumulative: each night the gel keeps working. No white-food diet and no restricted meals are needed.",
    ideal: "Patients who want an even, lasting result with the lowest risk of sensitivity.",
  },
];

const CASOS = [
  { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carilla-unitaria-incisivo-central-oscurecido/carilla-unitaria-incisivo-central-comparativa-labios-sonrisa-resinas-blanqueamiento-am-estetica-dental", alt: "Lips and smile comparison after whitening and composite resins — AM Estética Dental Buenos Aires" },
  { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carilla-unitaria-incisivo-central-oscurecido/carilla-unitaria-incisivo-central-ceramica-resultado-natural-dr-ariel-merino-am-estetica-dental", alt: "Natural result after whitening and a single ceramic veneer — Dr. Ariel Merino, AM Estética Dental" },
  { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/galeria/caso-carillas-ceramicas-antes-despues-01-am-estetica-dental", alt: "Before and after — ceramic veneers and whitening — AM Estética Dental Buenos Aires" },
];

export default function TeethWhiteningPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      <main className="bg-carbon text-crema font-manrope">

        <section className="relative min-h-[70dvh] flex items-center px-6 md:px-12 pt-36 pb-20 overflow-hidden">
          <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
          <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
            <div>
            <span className="text-oro uppercase tracking-[0.4em] text-xs block mb-8">Buenos Aires · Puerto Madero</span>
            <h1 className="text-5xl md:text-6xl font-light text-crema leading-[1.02] mb-7">
              At-Home Whitening<br />
              <span className="font-cormorant italic text-oro">at your own pace</span>
            </h1>
            <p className="text-crema/68 text-lg md:text-xl font-light leading-relaxed mb-4 max-w-2xl">
              No lights, no rushed chairside session. Custom trays for your upper and lower arch, low-concentration gel, 7 to 10 days at home — supervised by Dr. Ariel Merino in Puerto Madero, Buenos Aires.
            </p>
            <div className="flex items-center gap-4 mb-8 p-4 border border-oro/20 rounded-xl">
              <div>
                <p className="text-oro font-semibold text-2xl font-cormorant italic">7–10 days</p>
                <p className="text-crema/50 text-sm">of use · gradual result</p>
              </div>
              <div className="w-px h-12 bg-oro/20" />
              <div>
                <p className="text-oro font-semibold text-2xl font-cormorant italic">No white-food diet</p>
                <p className="text-crema/50 text-sm">you keep eating normally</p>
              </div>
            </div>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-semibold text-base hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">
              Ask about the investment for my case →
            </a>
            </div>
            <figure className="relative aspect-square overflow-hidden rounded-2xl border border-oro/15 bg-carbon/50">
              <Image
                src={IMG.cubeta}
                alt="Custom tray for supervised at-home whitening at AM Estética Dental in Puerto Madero"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full border border-oro/30 bg-carbon/80 px-3 py-1.5 text-xs text-oro">
                Custom whitening tray · AM Estética Dental
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">How it works</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
              How <span className="font-cormorant italic text-oro">at-home whitening</span> works
            </h2>
            <p className="text-crema/60 text-sm leading-relaxed mb-12 max-w-2xl">
              We do not offer in-office whitening (LED or laser, done in one session) — we do not recommend it: the high gel concentration raises the risk of sensitivity, enamel damage and gum irritation. We use the at-home method: it is like having someone clean your house 24/7 for 7 to 10 days, instead of a 20-minute clean.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {TIPOS.map((t) => (
                <div key={t.titulo} className="border border-oro/15 rounded-2xl p-6 bg-carbon">
                  <h3 className="font-semibold text-crema text-sm mb-3">{t.titulo}</h3>
                  <p className="text-crema/60 text-xs leading-relaxed mb-4">{t.desc}</p>
                  <p className="text-oro/60 text-[10px] uppercase tracking-widest">{t.ideal}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-oro/15 bg-carbon-soft">
                <video
                  src={VIDEO_CUBETA.mp4}
                  poster={VIDEO_CUBETA.poster}
                  autoPlay muted loop playsInline preload="metadata"
                  aria-label="Custom at-home whitening tray, rotating"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-oro/15 bg-carbon-soft">
                <video
                  src={VIDEO_JERINGAS.mp4}
                  poster={VIDEO_JERINGAS.poster}
                  autoPlay muted loop playsInline preload="metadata"
                  aria-label="At-home whitening gel syringes, rotating"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
            <p className="text-crema/30 text-xs mb-8">Tray and gel syringes of 10–16% carbamide peroxide. Reference illustration.</p>
            <h2 className="text-2xl font-light text-crema mb-4">
              How much does <span className="font-cormorant italic text-oro">at-home teeth whitening cost?</span>
            </h2>
            <p className="text-crema/55 text-sm mb-10 max-w-xl">The investment includes the scan, the two custom trays (upper and lower) and the gel syringes for the 7 to 10 days of treatment. The exact investment is defined at the consultation, based on the diagnosis.</p>
            <div className="border border-oro/15 rounded-2xl p-8 max-w-md bg-carbon">
              <p className="text-oro text-[9px] uppercase tracking-widest mb-2">At-home whitening</p>
              <p className="text-crema/70 text-sm leading-relaxed mb-4">Scan + custom upper and lower trays + gel syringe kit for 7 to 10 days · follow-up check included.</p>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-oro hover:text-oro-light font-semibold text-sm transition-colors">
                Ask for the exact investment →
              </a>
            </div>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12">
          <div className="max-w-3xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Frequently asked questions</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              Everything about{" "}
              <span className="font-cormorant italic text-oro">teeth whitening</span>
            </h2>
            <SeoFaq items={faqItems} />
          </div>
        </section>

        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-t border-oro/10">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10 text-center">
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-[10px] block mb-3">Real cases</span>
              <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                Real transformations <span className="font-cormorant italic text-oro">at AM Estética Dental.</span>
              </h2>
              <p className="text-crema/45 text-sm mt-3 max-w-xl mx-auto">Teeth whitening combined with aesthetic enhancement treatments. Results without filters.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {CASOS.map((foto) => (
                <div key={foto.src} className="relative aspect-square rounded-2xl overflow-hidden border border-oro/10 group">
                  <Image src={foto.src} alt={foto.alt} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/en/before-after" className="inline-flex items-center gap-2 text-oro/70 hover:text-oro font-manrope text-sm transition-colors">
                View all clinical cases →
              </Link>
            </div>
          </div>
        </section>

        <section className="px-6 py-16 text-center border-t border-oro/10">
          <h2 className="font-light text-3xl text-crema mb-4">Custom trays. You choose when to use them.</h2>
          <p className="text-crema/50 text-base mb-8 max-w-sm mx-auto">Message us on WhatsApp and we will arrange your appointment in Puerto Madero for the scan.</p>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-10 py-5 rounded-full font-semibold text-lg hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">
            Book your at-home whitening →
          </a>
          <p className="text-crema/25 text-xs mt-4">Camila O&apos;Gorman 412, Puerto Madero · Buenos Aires</p>
        </section>

        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-t border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8 text-center">You may also be interested in</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { nombre: "Porcelain Veneers", desc: "When whitening alone will not achieve the change you want.", href: "/en/porcelain-veneers-buenos-aires" },
                { nombre: "Smile Design", desc: "Planning the complete result before starting.", href: "/en/smile-design-buenos-aires" },
                { nombre: "Dental Tourism", desc: "How to fit treatment into a single trip.", href: "/en/dental-tourism-argentina" },
              ].map((t) => (
                <Link key={t.nombre} href={t.href} className="border border-oro/15 rounded-2xl p-6 bg-carbon hover:border-oro/35 transition-colors group">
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
              tratamientos={["Single Veneer", "Ceramic Veneers"]}
              cantidad={3}
              eyebrow="When whitening is not enough"
              titulo="Cases whitening cannot solve"
              bajada="Internal staining, teeth darkened by a root canal, enamel erosion: here colour is not corrected by bleaching."
            />
          </div>
        </section>

        <Contacto lang="en" />
      </main>
    </>
  );
}
