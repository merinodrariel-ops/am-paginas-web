import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import Contacto from "@/components/Contacto";
import CasosBanda from "@/components/CasosBanda";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIO } from "@/lib/anio";

const CANONICAL = "https://www.amesteticadental.com/pt/clareamento-dental-buenos-aires";
const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Olá!%20Quero%20saber%20sobre%20clareamento%20dental.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: `Clareamento dental caseiro em Buenos Aires (${ANIO})`,
  description:
    "Clareamento dental caseiro em Puerto Madero: moldeiras personalizadas e gel de baixa concentração em 7–10 dias. Menor risco de sensibilidade.",
  alternates: { canonical: CANONICAL, languages: hreflangFor("/blanqueamiento-dental-precio-buenos-aires") },
  openGraph: {
    title: "Clareamento dental caseiro em Buenos Aires | AM Estética Dental",
    description: "Moldeiras personalizadas, gel de baixa concentração, 7–10 dias. Puerto Madero, Buenos Aires.",
    url: CANONICAL,
    locale: "pt_BR",
    type: "website",
  },
};

const faqItems = [
  {
    pregunta: "Por que clareamento caseiro e não no consultório?",
    respuesta:
      "Porque é mais seguro e o resultado é igualmente bom. O clareamento em consultório usa gel de alta concentração para obter uma mudança visível em uma única sessão, o que aumenta o risco de sensibilidade, irritação gengival e dano ao esmalte. O clareamento caseiro usa baixa concentração (peróxido de carbamida de 10 a 16%) por 7 a 10 dias: mesmo resultado, com muito menos risco.",
  },
  {
    pregunta: "O clareamento caseiro dói?",
    respuesta:
      "O risco de sensibilidade é muito menor do que no clareamento em consultório, justamente porque a concentração do gel é baixa. Se acontecer, normalmente é leve e temporário. Secar um pouco os dentes antes de colocar a moldeira com o gel ajuda.",
  },
  {
    pregunta: "Preciso seguir uma dieta de alimentos claros?",
    respuesta:
      "Não. Diferente das recomendações antigas, nesse método você continua se alimentando normalmente durante os 7 a 10 dias. Não é preciso eliminar café, vinho ou alimentos específicos.",
  },
  {
    pregunta: "Quantas horas por dia preciso usar a moldeira?",
    respuesta:
      "Duas a três horas, se você usar durante o dia. Na prática, quase todos os pacientes (99,9%) preferem simplesmente dormir com a moldeira, porque é mais simples e não interrompe a rotina.",
  },
  {
    pregunta: "Quanto tempo dura o resultado do clareamento?",
    respuesta:
      "De 1 a 3 anos, dependendo dos hábitos. Café, vinho, chá e tabaco aceleram o escurecimento. Com seringas de manutenção e as mesmas moldeiras, é simples retocar o resultado.",
  },
  {
    pregunta: "É possível clarear lentes de contato dental ou coroas?",
    respuesta:
      "Não. O clareamento só atua no esmalte natural. Cerâmica, resina e coroas não mudam de cor. Se você tem restaurações existentes, avaliamos isso na consulta inicial para alinhar o tratamento corretamente.",
  },
  {
    pregunta: "O clareamento funciona em casos de fluorose ou manchas de tetraciclina?",
    respuesta:
      "Essas manchas respondem pior ao clareamento comum. Nesses casos, as lentes de porcelana ou as lentes de contato costumam ser a melhor opção para alcançar o resultado desejado.",
  },
  {
    pregunta: "Quanto custa o clareamento dental caseiro em Buenos Aires?",
    respuesta:
      "A inversão inclui escaneamento, duas moldeiras personalizadas e um kit de seringas com gel para 7 a 10 dias de tratamento. O valor exato é definido na consulta inicial, a partir do diagnóstico.",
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
    titulo: "Escaneamento e moldeiras personalizadas",
    desc: "Escaneamos sua arcada e fabricamos duas moldeiras, superior e inferior, sob medida, como um traje. Nada de moldes genéricos de farmácia.",
    ideal: "Sempre o primeiro passo. Sem moldeiras bem ajustadas, o clareamento fica irregular.",
  },
  {
    titulo: "Seringas com gel, em casa",
    desc: "Entregamos seringas com gel à base de peróxido de carbamida de 10 a 16%, de baixa concentração. Você aplica o gel nas moldeiras.",
    ideal: "A maioria dos pacientes usa durante a noite; também é possível usar 2 a 3 horas por dia.",
  },
  {
    titulo: "7 a 10 dias de uso",
    desc: "O processo é cumulativo: a cada noite o gel continua agindo. Não há dieta de alimentos claros nem restrições alimentares.",
    ideal: "Pacientes que querem um resultado uniforme e duradouro, com risco mínimo de sensibilidade.",
  },
];

const CASOS = [
  { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carilla-unitaria-incisivo-central-oscurecido/carilla-unitaria-incisivo-central-comparativa-labios-sonrisa-resinas-blanqueamiento-am-estetica-dental", alt: "Comparação de lábios e sorriso após clareamento e restaurações em resina — AM Estética Dental, Buenos Aires" },
  { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carilla-unitaria-incisivo-central-oscurecido/carilla-unitaria-incisivo-central-ceramica-resultado-natural-dr-ariel-merino-am-estetica-dental", alt: "Resultado natural após clareamento e uma lente de porcelana unitária — Dr. Ariel Merino, AM Estética Dental" },
  { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/galeria/caso-carillas-ceramicas-antes-despues-01-am-estetica-dental", alt: "Antes e depois — lentes de porcelana e clareamento — AM Estética Dental, Buenos Aires" },
];

export default function PtClareamentoPage() {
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
              Clareamento caseiro<br />
              <span className="font-cormorant italic text-oro">no seu ritmo</span>
            </h1>
            <p className="text-crema/68 text-lg md:text-xl font-light leading-relaxed mb-4 max-w-2xl">
              Sem luzes e sem pressa na cadeira. Moldeiras personalizadas para as arcadas superior e inferior, gel de baixa concentração e 7 a 10 dias em casa, com acompanhamento do Dr. Ariel Merino em Puerto Madero, Buenos Aires.
            </p>
            <div className="flex items-center gap-4 mb-8 p-4 border border-oro/20 rounded-xl">
              <div>
                <p className="text-oro font-semibold text-2xl font-cormorant italic">7–10 dias</p>
                <p className="text-crema/50 text-sm">de uso · resultado progressivo</p>
              </div>
              <div className="w-px h-12 bg-oro/20" />
              <div>
                <p className="text-oro font-semibold text-2xl font-cormorant italic">Sem dieta branca</p>
                <p className="text-crema/50 text-sm">você continua comendo normalmente</p>
              </div>
            </div>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-semibold text-base hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">
              Consultar o valor para o meu caso →
            </a>
            </div>
            <figure className="relative aspect-square overflow-hidden rounded-2xl border border-oro/15 bg-carbon/50">
              <Image
                src={IMG.cubeta}
                alt="Moldeira sob medida para clareamento supervisionado em casa na AM Estética Dental, Puerto Madero"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full border border-oro/30 bg-carbon/80 px-3 py-1.5 text-xs text-oro">
                Moldeira sob medida · AM Estética Dental
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Como funciona</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
              Como funciona o <span className="font-cormorant italic text-oro">clareamento caseiro</span>
            </h2>
            <p className="text-crema/60 text-sm leading-relaxed mb-12 max-w-2xl">
              Não oferecemos nem recomendamos o clareamento em consultório (LED ou laser, em uma única sessão): a alta concentração do gel aumenta o risco de sensibilidade, dano ao esmalte e irritação gengival. Usamos o método caseiro: funciona como uma limpeza feita 24 horas por dia durante 7 a 10 dias, em vez de uma faxina de 20 minutos.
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
            <p className="text-crema/30 text-xs mb-8">Moldeira e seringas com gel à base de peróxido de carbamida de 10 a 16%. Ilustração.</p>
            <h2 className="text-2xl font-light text-crema mb-4">
              Quanto custa o <span className="font-cormorant italic text-oro">clareamento dental caseiro?</span>
            </h2>
            <p className="text-crema/55 text-sm mb-10 max-w-xl">O investimento inclui o escaneamento, as duas moldeiras sob medida (superior e inferior) e as seringas de gel para os 7 a 10 dias de tratamento. O investimento exato é definido na consulta, conforme o diagnóstico.</p>
            <div className="border border-oro/15 rounded-2xl p-8 max-w-md bg-carbon">
              <p className="text-oro text-[9px] uppercase tracking-widest mb-2">Clareamento caseiro</p>
              <p className="text-crema/70 text-sm leading-relaxed mb-4">Escaneamento + moldeiras personalizadas para as arcadas superior e inferior + kit de seringas com gel para 7 a 10 dias · controle incluído.</p>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-oro hover:text-oro-light font-semibold text-sm transition-colors">
                Saiba o valor exato →
              </a>
            </div>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12">
          <div className="max-w-3xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Perguntas frequentes</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              Tudo sobre o{" "}
              <span className="font-cormorant italic text-oro">clareamento dental</span>
            </h2>
            <SeoFaq items={faqItems} />
          </div>
        </section>

        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-t border-oro/10">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10 text-center">
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-[10px] block mb-3">Casos reais</span>
              <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                Resultados reais na <span className="font-cormorant italic text-oro">AM Estética Dental.</span>
              </h2>
              <p className="text-crema/45 text-sm mt-3 max-w-xl mx-auto">Clareamento combinado com procedimentos estéticos. Resultados sem filtros.</p>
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
              <Link href="/casos-antes-y-despues" className="inline-flex items-center gap-2 text-oro/70 hover:text-oro font-manrope text-sm transition-colors">
                Todos os casos clínicos →
              </Link>
            </div>
          </div>
        </section>

        <section className="px-6 py-16 text-center border-t border-oro/10">
          <h2 className="font-light text-3xl text-crema mb-4">Moldeiras sob medida. Você escolhe quando usá-las.</h2>
          <p className="text-crema/50 text-base mb-8 max-w-sm mx-auto">Fale conosco pelo WhatsApp e marcamos o seu horário em Puerto Madero para o escaneamento.</p>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-10 py-5 rounded-full font-semibold text-lg hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">
            Agende o seu clareamento caseiro →
          </a>
          <p className="text-crema/25 text-xs mt-4">Camila O&apos;Gorman 412, Puerto Madero · Buenos Aires</p>
        </section>

        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-t border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8 text-center">Você também pode se interessar</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { nombre: "Facetas de porcelana", desc: "Quando o clareamento sozinho não basta para a mudança que você quer.", href: "/pt/facetas-de-porcelana-buenos-aires" },
                { nombre: "Design do sorriso", desc: "Planejamento do resultado completo antes de começar.", href: "/pt/design-de-sorriso-buenos-aires" },
                { nombre: "Turismo odontológico", desc: "Como concentrar o tratamento em uma só viagem.", href: "/pt/turismo-odontologico-buenos-aires" },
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
              bajada="Manchas internas, dentes escurecidos após tratamento endodôntico, erosão do esmalte: nesses casos, a cor não se corrige só com clareamento."
            />
          </div>
        </section>

        <Contacto lang="pt" />
      </main>
    </>
  );
}
