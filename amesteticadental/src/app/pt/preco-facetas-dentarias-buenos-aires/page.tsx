import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import Contacto from "@/components/Contacto";
import CasosBanda from "@/components/CasosBanda";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIO } from "@/lib/anio";

const CANONICAL = "https://www.amesteticadental.com/pt/preco-facetas-dentarias-buenos-aires";

// Nota de marca: a URL e o <title> usam "preço/custo" porque é como as pessoas buscam.
// No corpo fala-se de INVESTIMENTO, nunca de "preço".
export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: `Custo de Facetas Dentárias em Buenos Aires (USD ${ANIO})`,
  description:
    "Quanto custam as facetas de porcelana em Buenos Aires: valores em USD por unidade, o que altera o investimento e o que está incluído.",
  alternates: {
    canonical: CANONICAL,
    languages: hreflangFor("/precio-carillas-dentales-buenos-aires"),
  },
  openGraph: {
    title: `Custo de Facetas Dentárias em Buenos Aires (USD ${ANIO}) | AM Estética Dental`,
    description:
      "Valores transparentes em USD para facetas de porcelana e de resina em Puerto Madero, com financiamento próprio e laboratório próprio.",
    url: CANONICAL,
    locale: "pt_BR",
    type: "website",
  },
};

const TABLE = [
  { tratamiento: "Facetas de cerâmica (porcelana)", precio: "USD 1.000 – 1.500", duracion: "10 – 20 anos", sesiones: "2 – 3" },
  { tratamiento: "Facetas de resina", precio: "USD 500", duracion: "5 – 7 anos", sesiones: "1 – 2" },
  { tratamiento: "Lentes ultrafinas (de contato)", precio: "USD 1.000 – 1.500", duracion: "10 – 15 anos", sesiones: "2 – 3" },
  { tratamiento: "Design digital completo do sorriso", precio: "Avaliado caso a caso", duracion: "Permanente", sesiones: "3 – 4" },
];

const faqItems = [
  {
    pregunta: "Qual é o investimento para facetas em Buenos Aires?",
    respuesta:
      "As facetas de cerâmica ficam na faixa de USD 1.000 a 1.500 por unidade, e as de resina em torno de USD 500 por unidade. O valor final depende do número de unidades, da complexidade do caso e do trabalho laboratorial envolvido. A avaliação inicial o define com exatidão.",
  },
  {
    pregunta: "O que altera mais o investimento: porcelana ou resina?",
    respuesta:
      "O material é o fator individual mais importante. A porcelana exige trabalho laboratorial, materiais de custo mais alto e mais sessões, e dura de 10 a 20 anos. A resina é feita na cadeira em menos sessões e dura de 5 a 7 anos. A escolha certa depende do seu caso, não apenas do valor.",
  },
  {
    pregunta: "Há financiamento disponível?",
    respuesta:
      "Sim. Oferecemos financiamento próprio com taxa anual fixa de 18%, com entrada de 30% a 50% e parcelas em 3, 6 ou 12 meses. Os valores em USD são pagos em pesos à taxa oficial do Banco Nación no dia do pagamento.",
  },
  {
    pregunta: "Por que a AM não é a opção mais barata?",
    respuesta:
      "Porque não competimos por preço. Competimos por resultado e por tempo: laboratório próprio, materiais de alto padrão, planejamento digital e um clínico que assume responsabilidade pessoal por cada caso. Se o orçamento mais baixo é a prioridade, somos honestos ao dizer que não somos a escolha certa.",
  },
  {
    pregunta: "O que o investimento inclui?",
    respuesta:
      "O design digital completo do sorriso, o estudo diagnóstico, o trabalho em cerâmica do nosso laboratório próprio, as sessões de colagem, os ajustes finais e o acompanhamento clínico. Não há extras ocultos cobrados no final.",
  },
  {
    pregunta: "Vale a pena viajar do exterior pelo investimento?",
    respuesta:
      "A maioria dos nossos pacientes internacionais não viaja para economizar dinheiro, e sim para economizar tempo. Nosso laboratório próprio nos permite concluir uma transformação completa do sorriso em uma única viagem de 10 a 14 dias, em vez dos meses que um tratamento comparável costuma levar em outros lugares.",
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

const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Oi!%20Quero%20saber%20o%20investimento%20para%20o%20meu%20caso.";

export default function PrecoFacetasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Navbar />

      <main className="bg-carbon text-crema font-manrope">

        {/* HERO */}
        <section className="relative min-h-[70dvh] flex items-center px-6 md:px-12 pt-32 pb-20">
          <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
          <div className="max-w-4xl mx-auto w-full">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8">
              Valores transparentes · Puerto Madero
            </span>
            <h1 className="text-5xl md:text-6xl font-manrope font-light text-crema leading-[1.02] mb-7">
              Quanto custam as facetas<br />
              <span className="font-cormorant italic text-oro">em Buenos Aires</span>
            </h1>
            <p className="text-crema/68 font-manrope text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
              Valores reais em USD, sem extras ocultos. Abaixo você encontra o que define o investimento de cada caso, o que está incluído e como funciona o financiamento.
            </p>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
            >
              Quero saber o investimento do meu caso →
            </a>
          </div>
        </section>

        {/* TABELA */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Valores de referência</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-12">
              O investimento para{" "}
              <span className="font-cormorant italic text-oro">cada tratamento</span>
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-oro/20">
                    <th className="py-4 pr-4 font-manrope text-[10px] uppercase tracking-[0.28em] text-oro/70 font-medium">Tratamento</th>
                    <th className="py-4 px-4 font-manrope text-[10px] uppercase tracking-[0.28em] text-oro/70 font-medium">Investimento / unidade</th>
                    <th className="py-4 px-4 font-manrope text-[10px] uppercase tracking-[0.28em] text-oro/70 font-medium">Duração estimada</th>
                    <th className="py-4 pl-4 font-manrope text-[10px] uppercase tracking-[0.28em] text-oro/70 font-medium">Sessões</th>
                  </tr>
                </thead>
                <tbody>
                  {TABLE.map((row) => (
                    <tr key={row.tratamiento} className="border-b border-oro/8">
                      <td className="py-5 pr-4 font-manrope text-sm text-crema">{row.tratamiento}</td>
                      <td className="py-5 px-4 font-manrope text-sm text-oro font-medium">{row.precio}</td>
                      <td className="py-5 px-4 font-manrope text-sm text-crema/60">{row.duracion}</td>
                      <td className="py-5 pl-4 font-manrope text-sm text-crema/60">{row.sesiones}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-crema/30 font-manrope text-xs mt-6">
              * Valores de referência em USD, por unidade, atualizados em {ANIO}. O investimento final é definido na avaliação inicial, com base no número de unidades e na complexidade do caso. Os valores em USD são pagos em pesos à taxa oficial do Banco Nación.
            </p>
          </div>
        </section>

        {/* O QUE DEFINE */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">O que define</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
              Quatro fatores mudam{" "}
              <span className="font-cormorant italic text-oro">o investimento</span>
            </h2>
            <div className="space-y-0">
              {[
                { n: "01", t: "O material", d: "A porcelana exige trabalho laboratorial e materiais de custo mais alto, e dura de 10 a 20 anos. A resina é feita na cadeira e dura de 5 a 7." },
                { n: "02", t: "O número de unidades", d: "Uma faceta isolada não é o mesmo que um design completo de sorriso com 8 a 10 unidades. Quanto mais unidades, normalmente melhor fica o valor por unidade." },
                { n: "03", t: "O ponto de partida", d: "Se houver desgaste, restaurações anteriores, tratamento gengival ou problemas de mordida a resolver antes, o plano — e o investimento — muda." },
                { n: "04", t: "A complexidade do design", d: "Um refinamento sutil não é o mesmo que reconstruir proporção, plano incisal e harmonia facial do zero." },
              ].map((step, i, arr) => (
                <div key={step.n} className={`flex gap-8 py-8 ${i < arr.length - 1 ? "border-b border-oro/10" : ""}`}>
                  <span className="text-oro/35 font-manrope font-light text-3xl flex-none w-12 pt-1">{step.n}</span>
                  <div>
                    <div className="text-crema font-manrope font-medium text-base mb-2">{step.t}</div>
                    <div className="text-crema-muted font-manrope text-sm leading-relaxed">{step.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NÃO É O MAIS BARATO */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Sendo honestos</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
              A AM não é{" "}
              <span className="font-cormorant italic text-oro">a opção mais barata</span>
            </h2>
            <p className="text-crema/65 font-manrope text-base leading-relaxed">
              E não tenta ser. Não competimos por preço: competimos por resultado e por tempo. Laboratório próprio, materiais de alto padrão, planejamento digital completo e um clínico que assume pessoalmente a responsabilidade por cada caso. Se o orçamento mais baixo é a sua prioridade, preferimos dizer desde já que não somos a escolha certa.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-3xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Perguntas frequentes</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              Tudo sobre{" "}
              <span className="font-cormorant italic text-oro">o investimento</span>
            </h2>
            <SeoFaq items={faqItems} />
          </div>
        </section>

        {/* RELACIONADOS */}
        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-t border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8 text-center">Você também pode se interessar</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { nombre: "Facetas de porcelana", desc: "Tipos, processo e o que esperar do tratamento.", href: "/pt/facetas-de-porcelana-buenos-aires" },
                { nombre: "Turismo odontológico", desc: "Como pacientes internacionais fazem em uma única viagem.", href: "/pt/turismo-odontologico-buenos-aires" },
                { nombre: "Antes e depois", desc: "Casos reais documentados com seus prazos.", href: "/casos-antes-y-despues" },
              ].map((t) => (
                <Link
                  key={t.nombre}
                  href={t.href}
                  className="border border-oro/15 rounded-2xl p-6 bg-carbon hover:border-oro/35 transition-colors group"
                >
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
              tratamientos={["Veneers"]}
              cantidad={6}
              titulo="O que esse valor realmente entrega"
              bajada="Casos reais da clínica. Cada um indica a cerâmica usada e a técnica — que é onde está a diferença de preço."
            />
          </div>
        </section>

        <Contacto lang="pt" />
      </main>
    </>
  );
}
