import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import Contacto from "@/components/Contacto";
import CasosBanda from "@/components/CasosBanda";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIO } from "@/lib/anio";

const CANONICAL = "https://www.amesteticadental.com/pt/clareamento-dental-buenos-aires";
const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Oi!%20Quero%20informações%20sobre%20clareamento%20dental.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: `Clareamento Dental Caseiro em Buenos Aires — Custo ${ANIO} | AM`,
  description:
    "Clareamento dental caseiro em Puerto Madero: moldeiras personalizadas e gel de baixa concentração em 7 a 10 dias. Menos risco de sensibilidade.",
  alternates: { canonical: CANONICAL, languages: hreflangFor("/blanqueamiento-dental-precio-buenos-aires") },
  openGraph: {
    title: "Clareamento Dental Caseiro em Buenos Aires | AM Estética Dental",
    description: "Moldeiras personalizadas, gel de baixa concentração, 7 a 10 dias. Puerto Madero, Buenos Aires.",
    url: CANONICAL,
    locale: "pt_BR",
    type: "website",
  },
};

const faqItems = [
  {
    pregunta: "Por que clareamento caseiro e não em consultório?",
    respuesta:
      "Porque é mais seguro e o resultado é igualmente bom. O clareamento em consultório usa gel de alta concentração para obter uma mudança visível em uma sessão, o que aumenta o risco de sensibilidade, irritação gengival e dano ao esmalte. O clareamento caseiro usa uma concentração baixa (peróxido de carbamida de 10–16%) mantida por 7 a 10 dias: o mesmo resultado, com muito menos risco.",
  },
  {
    pregunta: "O clareamento caseiro dói?",
    respuesta:
      "O risco de sensibilidade é muito menor do que no clareamento em consultório, justamente porque a concentração do gel é baixa. Se acontecer, normalmente é leve e temporário. Secar um pouco os dentes antes de colocar a moldeira com o gel ajuda.",
  },
  {
    pregunta: "Preciso seguir uma dieta sem alimentos escuros?",
    respuesta:
      "Não. Diferentemente de orientações antigas, com este método você continua se alimentando normalmente durante os 7 a 10 dias. Não é preciso cortar café, vinho ou qualquer alimento específico.",
  },
  {
    pregunta: "Quantas horas por dia devo usar a moldeira?",
    respuesta:
      "Duas a três horas, se você usar durante o dia. Na prática, quase todos os pacientes simplesmente dormem com a moldeira, pois é mais simples e não interrompe o dia.",
  },
  {
    pregunta: "É possível clarear facetas ou coroas?",
    respuesta:
      "Não. O clareamento só funciona no esmalte natural. Cerâmicas, resinas e coroas não mudam de cor. Se você tiver restaurações existentes, avaliamos isso na consulta inicial para coordenar o tratamento corretamente.",
  },
  {
    pregunta: "Posso fazer isso durante uma viagem curta a Buenos Aires?",
    respuesta:
      "Sim. A leitura digital e a adaptação das moldeiras são feitas em uma única visita; depois você leva as moldeiras e o kit de gel e termina os 7 a 10 dias onde estiver. Se você também planeja facetas, normalmente o clareamento é feito primeiro, para que a cor final possa ser combinada com ele.",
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

export default function ClareamentoDentalPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      <main className="bg-carbon text-crema font-manrope">

        <section className="relative min-h-[70dvh] flex items-center px-6 md:px-12 pt-32 pb-20">
          <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
          <div className="max-w-4xl mx-auto w-full">
            <span className="text-oro uppercase tracking-[0.4em] text-xs block mb-8">Buenos Aires · Puerto Madero</span>
            <h1 className="text-5xl md:text-6xl font-light text-crema leading-[1.02] mb-7">
              Clareamento caseiro<br />
              <span className="font-cormorant italic text-oro">no seu ritmo</span>
            </h1>
            <p className="text-crema/68 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-2xl">
              Sem luzes, sem sessão corrida no consultório. Moldeiras personalizadas para as arcadas superior e inferior, gel de baixa concentração, 7 a 10 dias em casa — com supervisão do Dr. Ariel Merino em Puerto Madero.
            </p>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-semibold text-base hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">
              Fale sobre o clareamento →
            </a>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Como funciona</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
              Por que caseiro, não em consultório
            </h2>
            <p className="text-crema/60 text-sm leading-relaxed mb-12 max-w-2xl">
              Não oferecemos clareamento em consultório (LED ou laser, feito em uma sessão) — e não o recomendamos: a alta concentração do gel aumenta o risco de sensibilidade, dano ao esmalte e irritação gengival. Nosso método é como ter alguém limpando sua casa 24 horas por dia durante 7 a 10 dias, em vez de uma limpeza de 20 minutos.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-oro/15 bg-carbon-soft">
                <video
                  src={VIDEO_CUBETA.mp4}
                  poster={VIDEO_CUBETA.poster}
                  autoPlay muted loop playsInline preload="metadata"
                  aria-label="Moldeira de clareamento caseiro personalizada, girando"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-oro/15 bg-carbon-soft">
                <video
                  src={VIDEO_JERINGAS.mp4}
                  poster={VIDEO_JERINGAS.poster}
                  autoPlay muted loop playsInline preload="metadata"
                  aria-label="Seringas de gel para clareamento caseiro, girando"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="border border-oro/15 rounded-2xl p-8 max-w-md bg-carbon">
              <p className="text-oro text-[9px] uppercase tracking-widest mb-2">Clareamento caseiro</p>
              <p className="text-crema/70 text-sm leading-relaxed mb-4">Escaneamento + moldeiras superior e inferior personalizadas + kit de seringas de gel para 7 a 10 dias · consulta de controle incluída.</p>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-oro hover:text-oro-light font-semibold text-sm transition-colors">
                Peça o valor exato →
              </a>
            </div>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12">
          <div className="max-w-3xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Perguntas frequentes</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              Tudo sobre{" "}
              <span className="font-cormorant italic text-oro">clareamento dental</span>
            </h2>
            <SeoFaq items={faqItems} />
          </div>
        </section>

        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-t border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8 text-center">Você também pode se interessar</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { nombre: "Facetas de porcelana", desc: "Quando clarear sozinho não alcança a mudança que você quer.", href: "/pt/facetas-de-porcelana-buenos-aires" },
                { nombre: "Design do sorriso", desc: "Planejamento do resultado completo antes de começar.", href: "/pt/design-de-sorriso-buenos-aires" },
                { nombre: "Turismo odontológico", desc: "Como encaixar o tratamento em uma única viagem.", href: "/pt/turismo-odontologico-buenos-aires" },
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
              lang="pt"
              tratamientos={["Single Veneer", "Ceramic Veneers"]}
              cantidad={3}
              eyebrow="Quando o clareamento não basta"
              titulo="Casos que o clareamento não resolve"
              bajada="Manchas internas, dentes escurecidos por tratamento de canal, erosão do esmalte: nesses casos a cor não se corrige só com clareamento."
            />
          </div>
        </section>

        <Contacto lang="pt" />
      </main>
    </>
  );
}
