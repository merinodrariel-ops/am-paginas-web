import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import Contacto from "@/components/Contacto";
import { hreflangFor } from "@/lib/i18n-routes";
import ImplantVideoShowcase from "@/components/ImplantVideoShowcase";

const CANONICAL = "https://www.amesteticadental.com/pt/implantes-dentarios-buenos-aires";
const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Oi!%20Quero%20informações%20sobre%20implantes%20dentários.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: "Implantes Dentários em Buenos Aires — Custo e Processo | AM",
  description:
    "Implantes Neodent a partir de USD 1.500 e Straumann a partir de USD 2.000, com cirurgia e enxertos incluídos. Com a coroa, a partir de USD 3.000.",
  alternates: { canonical: CANONICAL, languages: hreflangFor("/implantes-dentales-buenos-aires") },
  keywords: "implantes dentários Buenos Aires, custo de implante dentário Argentina, implantes Puerto Madero, turismo odontológico implantes",
  openGraph: {
    title: "Implantes Dentários em Buenos Aires | AM Estética Dental",
    description:
      "Implantes Neodent a partir de USD 1.500 e Straumann a partir de USD 2.000, com a cirurgia completa incluída. Planejamento digital em Puerto Madero, Buenos Aires.",
    url: CANONICAL,
    locale: "pt_BR",
    type: "website",
  },
};

const faqItems = [
  {
    pregunta: "Quanto tempo leva o processo do implante dentário?",
    respuesta:
      "O implante é colocado em uma cirurgia de 45 a 60 minutos (Fase 1). A osseointegração leva de 2 a 3 meses. Depois de integrado, é colocada a coroa definitiva (Fase 2). O processo total dura de 3 a 4 meses.",
  },
  {
    pregunta: "Colocar um implante dói?",
    respuesta:
      "A cirurgia é feita com anestesia local, então você não sente dor durante o procedimento. Nos primeiros 2 a 3 dias pode haver um desconforto leve, controlado com analgésicos. A maioria dos pacientes retoma as atividades normais no dia seguinte.",
  },
  {
    pregunta: "Por quanto tempo dura um implante dentário?",
    respuesta:
      "Com boa higiene, consultas de rotina e hábitos saudáveis, um implante pode permanecer estável por muitos anos. Seu desempenho a longo prazo depende da saúde geral, do osso, dos tecidos moles e da manutenção. A coroa também pode precisar ser substituída com o tempo.",
  },
  {
    pregunta: "Qualquer pessoa pode colocar implantes?",
    respuesta:
      "É preciso ter volume ósseo suficiente na mandíbula e um perfil de saúde compatível com o tratamento com implantes. A primeira consulta é uma avaliação clínica. Se for necessária uma tomografia cone beam para avaliar o osso, ela é solicitada separadamente em um centro de imagem.",
  },
  {
    pregunta: "Preciso de radiografias ou tomografia cone beam para a primeira consulta?",
    respuesta:
      "Se você já tiver radiografias ou exames de imagem recentes, traga-os, pois podem ser úteis. Não são obrigatórios para comparecer à primeira consulta. Se depois for clinicamente indicada uma tomografia cone beam, ela é solicitada separadamente e não está incluída na consulta.",
  },
  {
    pregunta: "Qual é o investimento para um implante dentário em Buenos Aires?",
    respuesta:
      "Há duas opções e nada além disso: o implante Neodent® a partir de USD 1.500 e o Straumann® a partir de USD 2.000. Esse valor é a cirurgia completa — já cobre a extração, o enxerto ósseo e a membrana que o local possa precisar. A coroa definitiva custa USD 1.500 e é a mesma com qualquer um dos dois sistemas — o que muda é o parafuso, não o que se vê. Ela é colocada de 2 a 3 meses depois, quando o implante já está integrado, de modo que o tratamento concluído fica em USD 3.000 com Neodent® ou USD 3.500 com Straumann®.",
  },
  {
    pregunta: "Os implantes estão incluídos em uma reabilitação oral completa?",
    respuesta:
      "Em reabilitações orais completas com investimento total de USD 24.000 a 30.000, normalmente são incluídos de um a quatro implantes no plano geral, junto com as restaurações cerâmicas. Enxertos ósseos e de tecidos moles também podem ser incluídos quando clinicamente indicados. O número exato e o escopo são confirmados após a avaliação clínica e os exames de imagem indicados.",
  },
  {
    pregunta: "Posso colocar implantes se estiver viajando do exterior?",
    respuesta:
      "Os implantes exigem um período de cicatrização de 2 a 3 meses entre a cirurgia e a coroa final, então normalmente significam duas viagens em vez de uma. Planejamos o cronograma com você com antecedência e coordenamos à distância entre as visitas. Se você tiver apenas uma viagem disponível, diremos com honestidade o que pode e o que não pode ser concluído.",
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

const medicalSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  name: "Implantes dentários em Buenos Aires — AM Estética Dental",
  url: CANONICAL,
  inLanguage: "pt-BR",
  about: { "@type": "MedicalProcedure", name: "Implante dentário", bodyLocation: "Maxila e mandíbula" },
  author: {
    "@type": "Person",
    name: "Dr. Ariel Merino",
    jobTitle: "Especialista em Odontologia Estética e Reabilitação Oral de Alta Complexidade",
    alumniOf: "UCALP",
    award: "Professor convidado da University of Pennsylvania",
  },
  provider: {
    "@type": "Dentist",
    name: "AM Estética Dental",
    url: "https://www.amesteticadental.com",
    telephone: "+54 9 11 7021-9298",
    priceRange: "$$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Camila O'Gorman 412, Office 101",
      addressLocality: "Puerto Madero",
      addressRegion: "Ciudad Autónoma de Buenos Aires",
      addressCountry: "AR",
    },
  },
};

const OPTIONS = [
  { tipo: "Implante Neodent®", precio: "a partir de USD 1.500", nota: "Cirurgia completa: extração + enxerto ósseo + membrana quando necessário" },
  { tipo: "Implante Straumann®", precio: "a partir de USD 2.000", nota: "Cirurgia completa: extração + enxerto ósseo + membrana quando necessário" },
  { tipo: "A coroa definitiva", precio: "USD 1.500", nota: "A mesma com qualquer sistema. É colocada de 2 a 3 meses depois, quando o implante já está integrado" },
  { tipo: "Total, concluído", precio: "a partir de USD 3.000", nota: "USD 3.500 se o implante for Straumann®" },
  { tipo: "Reabilitação completa", precio: "USD 24.000 – 30.000", nota: "Normalmente incluem de um a quatro implantes" },
];

export default function ImplantesDentariosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema) }} />

      <Navbar />

      <main className="bg-carbon text-crema font-manrope">

        {/* HERO */}
        <section className="relative min-h-[75dvh] flex items-center px-6 md:px-12 pt-32 pb-20">
          <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
          <div className="max-w-4xl mx-auto w-full">
            <span className="text-oro uppercase tracking-[0.4em] text-xs block mb-8">Buenos Aires · Puerto Madero</span>
            <h1 className="text-5xl md:text-6xl font-light text-crema leading-[1.02] mb-7">
              Implantes Dentários<br />
              <span className="font-cormorant italic text-oro">em Buenos Aires</span>
            </h1>
            <p className="text-crema/68 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-2xl">
              Uma solução estável e de longo prazo para dentes ausentes. Implantes Straumann e Neodent do grupo suíço Straumann. Planejamento digital guiado por computador. Osseointegração em 2 a 3 meses.
            </p>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-semibold text-base hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]"
            >
              Descubra se você precisa de um implante →
            </a>
          </div>
        </section>

        <section className="py-20 px-6 md:px-12 bg-carbon border-y border-oro/10">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
            <div>
              <span className="text-oro uppercase tracking-[0.4em] text-[10px] block mb-4">Reabilitação oral completa</span>
              <h2 className="text-3xl md:text-4xl font-light text-crema leading-tight mb-5">
                Um a quatro implantes costumam <span className="font-cormorant italic text-oro">estar incluídos no plano.</span>
              </h2>
              <p className="text-crema/60 text-sm md:text-base leading-relaxed">
                Para a reabilitação completa do sorriso, os implantes não são planejados como itens isolados. Em planos completos com investimento total de <strong className="text-crema font-medium">USD 24.000 a 30.000</strong>, normalmente são incluídos de um a quatro implantes junto com as restaurações cerâmicas.
              </p>
            </div>
            <div className="border border-oro/20 rounded-2xl p-6 md:p-8 bg-carbon-soft">
              <p className="text-oro text-xs uppercase tracking-[0.25em] mb-5">Quando clinicamente indicado, o plano pode incluir</p>
              <ul className="space-y-3 text-crema/65 text-sm">
                <li className="flex gap-3"><span className="text-oro">◆</span> Um a quatro implantes Straumann® ou Neodent®</li>
                <li className="flex gap-3"><span className="text-oro">◆</span> Aumento ósseo ou enxerto</li>
                <li className="flex gap-3"><span className="text-oro">◆</span> Enxerto de tecido mole para suporte estético</li>
                <li className="flex gap-3"><span className="text-oro">◆</span> Coroas e restaurações cerâmicas planejadas como um sistema</li>
              </ul>
              <p className="text-crema/35 text-xs leading-relaxed mt-5 pt-5 border-t border-oro/10">O escopo exato depende do diagnóstico, da distribuição dos implantes e da complexidade biológica. Se for clinicamente indicada uma tomografia cone beam, ela é solicitada separadamente.</p>
            </div>
          </div>
        </section>

        <ImplantVideoShowcase lang="pt" />

        {/* INVESTIMENTO */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Valores de referência</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-12">
              Qual é o investimento de um implante{" "}
              <span className="font-cormorant italic text-oro">em Buenos Aires?</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {OPTIONS.map((o) => (
                <div key={o.tipo} className="border border-oro/15 rounded-2xl p-6 bg-carbon">
                  <p className="text-oro text-[9px] uppercase tracking-widest mb-2">{o.tipo}</p>
                  <p className="text-oro font-semibold text-xl mb-1">{o.precio}</p>
                  <p className="text-crema/40 text-xs">{o.nota}</p>
                </div>
              ))}
            </div>
            <p className="text-crema/30 text-xs">
              O investimento é definido após a avaliação clínica e os exames de imagem indicados. Os exames são agendados separadamente.
            </p>
          </div>
        </section>

        {/* PROCESSO */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">O processo</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
              Do diagnóstico{" "}
              <span className="font-cormorant italic text-oro">à coroa definitiva</span>
            </h2>
            <div className="space-y-0">
              {[
                { n: "01", t: "Avaliação clínica", d: "Avaliamos sua saúde bucal e revisamos as radiografias recentes que você já tenha. Esses exames não são obrigatórios para a primeira consulta." },
                { n: "02", t: "Imagem quando indicada", d: "Se for necessária uma tomografia cone beam para medir o volume ósseo, a solicitamos separadamente em um centro de imagem antes do planejamento cirúrgico." },
                { n: "03", t: "Planejamento digital guiado", d: "Desenhamos a colocação no computador para que a cirurgia seja o mais precisa e previsível possível." },
                { n: "04", t: "Cirurgia de colocação", d: "Procedimento de 45 a 60 minutos sob anestesia local. A maioria dos pacientes retoma a atividade normal no dia seguinte." },
                { n: "05", t: "Osseointegração", d: "O implante se integra ao osso em 2 a 3 meses. Durante esse período coordenamos as consultas de controle." },
                { n: "06", t: "Coroa definitiva", d: "Depois da integração, colocamos a coroa final em cerâmica ou zircônia, produzida no nosso laboratório próprio." },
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

        {/* FAQ */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-3xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Perguntas frequentes</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              Tudo sobre{" "}
              <span className="font-cormorant italic text-oro">implantes dentários</span>
            </h2>
            <SeoFaq items={faqItems} />
          </div>
        </section>

        {/* GRUPO STRAUMANN */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="relative aspect-square max-w-sm mx-auto">
              <Image
                src="https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/implantes-dentales-am/implante-dental-neodent-grupo-straumann-despiece-corona-pilar-tornillo-fondo-negro-am-estetica-dental-puerto-madero"
                alt="Implante dentário Neodent do grupo Straumann, vista explodida 3D: coroa, pilar e parafuso de titânio — AM Estética Dental, Puerto Madero, Buenos Aires"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
            <div>
              <span className="text-oro uppercase tracking-[0.4em] text-xs block mb-4">Grupo Straumann · Suíça</span>
              <h2 className="text-2xl font-light text-crema mb-4">Implantes suíços de primeira linha.</h2>
              <p className="text-crema/60 text-sm leading-relaxed mb-4">Trabalhamos exclusivamente com implantes do grupo Straumann: Neodent (alto padrão) e Straumann (topo de linha, líder mundial). Ambos são implantes suíços de titânio respaldados pelas evidências científicas mais sólidas da área.</p>
              <p className="text-crema/60 text-sm leading-relaxed mb-6">Cada coroa é desenhada para imitar a cor e a translucidez dos seus dentes naturais. Nossa abordagem é sempre biomimética: ninguém deve perceber que você tem um implante.</p>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-oro text-sm hover:text-oro/80 transition-colors">Quero saber o investimento do meu caso →</a>
            </div>
          </div>
        </section>

        {/* CASOS REAIS */}
        <section className="py-16 px-6 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10">
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-[10px] block mb-3">Casos reais</span>
              <h2 className="text-2xl font-light text-crema">
                Reabilitações reais <span className="font-cormorant italic text-oro">na AM Estética Dental.</span>
              </h2>
              <p className="text-crema/45 text-sm mt-3 max-w-xl">
                Agenesia dentária: implantes + 24 restaurações cerâmicas. Uma das reabilitações mais complexas concluídas pelo Dr. Ariel Merino.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {[
                { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-rostro-portada-mega-transformacion-rehabilitacion-oral-dr-ariel-merino-am-estetica-dental", alt: "Agenesia dentária antes e depois — reabilitação completa com implantes e cerâmicas — Dr. Ariel Merino AM Estética Dental" },
                { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-intraoral-implantes-dentales-24-ceramicas-rehabilitacion-completa-dr-ariel-merino-am-estetica-dental-buenos-aires", alt: "Antes e depois intraoral — implantes dentários e 24 restaurações cerâmicas — AM Estética Dental Buenos Aires" },
                { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-labios-sonrisa-portada-carillas-ceramicas-alineadores-invisibles-dr-ariel-merino-am-estetica-dental", alt: "Lábios e sorriso antes e depois — agenesia dentária tratada com implantes e facetas cerâmicas — Dr. Ariel Merino AM Estética Dental" },
              ].map((foto) => (
                <div key={foto.src} className="relative aspect-square rounded-2xl overflow-hidden border border-oro/10 group">
                  <Image src={foto.src} alt={foto.alt} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/casos-antes-y-despues" className="inline-flex items-center gap-2 text-oro/70 hover:text-oro font-manrope text-sm transition-colors">
                Ver todos os casos clínicos →
              </Link>
            </div>
          </div>
        </section>

        <Contacto lang="pt" />
      </main>
    </>
  );
}
