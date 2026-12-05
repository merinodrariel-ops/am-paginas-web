import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIOS_TRAYECTORIA, ANIOS_LABEL_PT } from "@/lib/trayectoria";
import { RESENAS } from "@/lib/reviews";

const CANONICAL = "https://www.amesteticadental.com/pt/turismo-odontologico-buenos-aires";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: "Turismo Odontológico em Buenos Aires",
  description: "Facetas de porcelana e design do sorriso para pacientes internacionais. Laboratório próprio entrega resultados naturais em 10 a 14 dias, em uma só viagem.",
  alternates: {
    canonical: CANONICAL,
    languages: hreflangFor("/turismo-dental"),
  },
  openGraph: {
    title: "Turismo Odontológico em Buenos Aires | Facetas de Porcelana | AM Estética Dental",
    description: "Buenos Aires é um dos grandes destinos de turismo odontológico do mundo. Facetas de porcelana, design do sorriso e tratamentos com o Dr. Ariel Merino em Puerto Madero.",
    url: CANONICAL,
    locale: "pt_BR",
    type: "website",
  },
};

const faqItems = [
  {
    pregunta: "Quanto custam as facetas de porcelana em Buenos Aires?",
    respuesta: "Trabalhamos em USD e oferecemos financiamento próprio. O orçamento exato depende do número de dentes e da complexidade do seu caso, definidos na avaliação inicial. O que a maioria dos pacientes internacionais valoriza não é o preço — é obter um resultado natural em uma única viagem graças ao nosso laboratório próprio.",
  },
  {
    pregunta: "Quanto tempo preciso ficar em Buenos Aires para o tratamento?",
    respuesta: "O processo completo das facetas de porcelana é concluído em 2 a 3 consultas ao longo de 10 a 14 dias. Isso permite planejar uma viagem objetiva: você chega, faz a consulta inicial e o design digital, volta para a colagem e vai embora com o resultado pronto. Também trabalhamos com provisórios de alta qualidade para quem precisa de mais tempo.",
  },
  {
    pregunta: "Como marco minha consulta estando no exterior?",
    respuesta: "Toda a coordenação pode ser feita à distância, por WhatsApp ou e-mail. Recebemos fotos e radiografias com antecedência, fazemos uma avaliação preliminar e definimos a data e o escopo do tratamento antes de você viajar. Quando você chega, começamos imediatamente, sem atrasos.",
  },
  {
    pregunta: "É seguro colocar facetas na Argentina? E se houver algum problema depois?",
    respuesta: "A AM Estética Dental usa os mesmos materiais e protocolos de clínicas premium da Europa e dos Estados Unidos: porcelana IPS e.max e feldspática de laboratórios certificados. Cada caso tem acompanhamento e garantia. Se você for paciente internacional e surgir algum problema depois que voltar para casa, resolvemos de forma coordenada, com documentação clínica completa.",
  },
  {
    pregunta: "Posso fazer minhas facetas e também conhecer Buenos Aires?",
    respuesta: "Essa é justamente a ideia. Os pacientes se hospedam em Puerto Madero — um dos bairros mais modernos de Buenos Aires, a poucos passos de restaurantes, hotéis sofisticados e atrações culturais. O tratamento não exige tempo de recuperação e não limita as atividades normais entre as sessões.",
  },
  {
    pregunta: "Vocês atendem pacientes dos Estados Unidos, Europa, México, Colômbia ou Chile?",
    respuesta: "Sim. Atendemos regularmente pacientes dos Estados Unidos, Espanha, México, Colômbia, Chile e Uruguai. O Dr. Merino atendeu pacientes internacionais que viajaram especificamente pela combinação de qualidade clínica, custo e experiência em Buenos Aires. Há coordenação em inglês disponível.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqItems.map((f) => ({
    "@type": "Question",
    "name": f.pregunta,
    "acceptedAnswer": { "@type": "Answer", "text": f.respuesta },
  })),
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Turismo Odontológico em Buenos Aires — Facetas de Porcelana e Design do Sorriso",
  "serviceType": "Odontologia Estética",
  "description": "Facetas de porcelana, lentes ultrafinas e design digital do sorriso para pacientes internacionais em Puerto Madero, Buenos Aires, Argentina.",
  "provider": {
    "@type": "Dentist",
    "name": "AM Estética Dental",
    "url": "https://www.amesteticadental.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Camila O'Gorman 412, Office 101",
      "addressLocality": "Puerto Madero",
      "addressRegion": "Buenos Aires",
      "addressCountry": "AR",
    },
  },
  "areaServed": [
    { "@type": "Country", "name": "Estados Unidos" },
    { "@type": "Country", "name": "Espanha" },
    { "@type": "Country", "name": "México" },
    { "@type": "Country", "name": "Colômbia" },
    { "@type": "Country", "name": "Chile" },
  ],
  "priceRange": "$$$$",
};

const WA_LINK = "https://api.whatsapp.com/send?phone=5491170219298&text=Oi!%20Tenho%20interesse%20em%20viajar%20a%20Buenos%20Aires%20para%20fazer%20minhas%20facetas.%20Poderiam%20me%20enviar%20mais%20informações%3F";

const REASONS = [
  { t: "Nosso laboratório próprio", d: "Controlamos cada etapa da fabricação — sem terceirizar, sem esperar laboratórios externos." },
  { t: "Resultados em 10–14 dias", d: "Uma transformação completa do sorriso concentrada em uma única viagem objetiva." },
  { t: "Direto com o especialista", d: "O Dr. Merino desenha e coloca o seu caso pessoalmente, do início ao fim." },
];

export default function TurismoOdontologicoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <Navbar />

      <main className="bg-carbon text-crema font-manrope">

        {/* ── HERO ── */}
        <section className="relative min-h-[90dvh] flex items-center px-6 md:px-12 pt-32 pb-24">
          <div className="absolute right-[-5%] top-[15%] w-[600px] h-[600px] rounded-full bg-oro/5 blur-[140px] pointer-events-none" />
          <div className="absolute left-[-10%] bottom-[10%] w-[400px] h-[400px] rounded-full bg-oro/4 blur-[120px] pointer-events-none" />
          <div className="max-w-4xl mx-auto w-full">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8">
              Turismo Odontológico · Buenos Aires · Argentina
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-light text-crema leading-[1.0] mb-7">
              Seu novo sorriso em Buenos Aires —{" "}
              <span className="font-cormorant italic text-oro">feito em dias, não em meses</span>
            </h1>
            <p className="text-crema/68 font-manrope text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
              Facetas de porcelana, lentes ultrafinas e design digital do sorriso em Puerto Madero.
              Nosso laboratório próprio nos permite entregar resultados naturais e minimamente invasivos em 10 a 14 dias —
              para quem o tempo vale mais do que a espera.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
              >
                Fale pelo WhatsApp →
              </a>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-crema/55 font-manrope text-sm hover:text-crema transition-colors pt-3 sm:pt-4"
              >
                ← Site principal
              </Link>
            </div>
            {/* Selos de confiança */}
            <div className="flex flex-wrap items-center gap-6 mt-14 pt-8 border-t border-oro/10">
              {[
                { v: RESENAS.estrellas, l: "no Google" },
                { v: "Forbes", l: "Argentina" },
                { v: "10–14 dias", l: "tratamento completo" },
                { v: "Laboratório próprio", l: "na clínica, mais rápido" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-oro font-manrope font-semibold text-lg">{s.v}</div>
                  <div className="text-crema-muted font-manrope text-xs">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── POR QUE BUENOS AIRES ── */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Por que Buenos Aires</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
                  Qualidade de nível mundial,{" "}
                  <span className="font-cormorant italic text-oro">no seu tempo</span>
                </h2>
                <p className="text-crema/70 font-manrope text-base leading-relaxed mb-6">
                  A Argentina tem uma das faculdades de odontologia mais fortes da América Latina. Os materiais que usamos — porcelana IPS e.max, cerâmica feldspática, zircônia — são os mesmos usados em clínicas premium de Madri, Nova York ou São Paulo.
                </p>
                <p className="text-crema/70 font-manrope text-base leading-relaxed">
                  A verdadeira diferença é o nosso laboratório próprio. Controlamos cada etapa da fabricação, por isso concentramos em uma única viagem de 10 a 14 dias o que leva meses em outros lugares — com resultados naturais e minimamente invasivos.
                </p>
              </div>
              <div className="space-y-4">
                {[
                  { n: "01", t: "Nosso laboratório próprio", d: "Controlamos a fabricação do início ao fim — é isso que torna possíveis resultados naturais em dias, não em meses." },
                  { n: "02", t: "Design digital antes de começarmos", d: "Você vê seu novo sorriso na tela antes que um único dente seja tocado." },
                  { n: "03", t: "Coordenação pelo WhatsApp antes da viagem", d: "Avaliação preliminar com base em fotos antes de você viajar. Você chega com o plano já definido." },
                  { n: "04", t: "Tratamento completo em 10 a 14 dias", d: "Pensado para pacientes que viajam do exterior: sem esperas e sem viagens desnecessárias." },
                  { n: "05", t: "Puerto Madero — bairro premium de Buenos Aires", d: "Clínica localizada no bairro mais moderno da cidade, a poucos passos de hotéis cinco estrelas." },
                ].map((item) => (
                  <div key={item.n} className="flex gap-5">
                    <span className="text-oro/40 font-manrope text-xs font-medium tracking-widest pt-0.5 flex-none w-6">{item.n}</span>
                    <div>
                      <div className="text-crema font-manrope font-medium text-sm mb-1">{item.t}</div>
                      <div className="text-crema-muted font-manrope text-xs leading-relaxed">{item.d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── POR QUE PACIENTES VIAJAM ── */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Por que os pacientes viajam</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-4">
              A grande vantagem não é o preço.{" "}
              <span className="font-cormorant italic text-oro">É o tempo.</span>
            </h2>
            <p className="text-crema/60 font-manrope text-base mb-12 max-w-2xl">
              Nossos pacientes não vêm atrás do orçamento mais baixo. Vêm porque o nosso laboratório próprio nos permite fazer em uma viagem o que leva meses em outros lugares — com resultados naturais e minimamente invasivos. Para um profissional com agenda cheia, o tempo é o custo real.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {REASONS.map((r) => (
                <div key={r.t} className="border border-oro/15 rounded-2xl p-6 bg-carbon-soft hover:border-oro/30 transition-colors">
                  <div className="text-crema font-manrope font-medium text-base mb-2">{r.t}</div>
                  <div className="text-crema/55 font-manrope text-sm leading-relaxed">{r.d}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROCESSO PARA PACIENTES INTERNACIONAIS ── */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Como funciona</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
              Do primeiro WhatsApp{" "}
              <span className="font-cormorant italic text-oro">até o sorriso pronto</span>
            </h2>
            <div className="space-y-0">
              {[
                {
                  n: "01",
                  t: "Você envia fotos pelo WhatsApp",
                  d: "Fotos frontal e de perfil do seu sorriso. Fazemos uma avaliação preliminar do caso, dizemos se você é um bom candidato e quantas unidades o seu tratamento exigiria.",
                },
                {
                  n: "02",
                  t: "Definimos datas e escopo",
                  d: "Com a avaliação preliminar combinamos o plano de tratamento, o cronograma e o investimento antes de você comprar a passagem. Sem surpresas na chegada.",
                },
                {
                  n: "03",
                  t: "Primeira sessão: avaliação e design",
                  d: "Ao chegar, fazemos a avaliação clínica completa e o design digital do seu novo sorriso. Você vê o resultado na tela e solicita os ajustes que quiser.",
                },
                {
                  n: "04",
                  t: "Você aprova o design",
                  d: "Só avançamos quando você estiver satisfeito. O design digital é a sua garantia de que o resultado final será exatamente o que combinamos.",
                },
                {
                  n: "05",
                  t: "Colagem final",
                  d: "Na última sessão colamos as facetas definitivas. Ajustamos oclusão, polimento e acabamento até o resultado ficar exato. Você sai com o seu sorriso pronto.",
                },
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

        {/* ── TRATAMENTOS DISPONÍVEIS ── */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Tratamentos disponíveis</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
              Tudo o que você pode resolver{" "}
              <span className="font-cormorant italic text-oro">em uma única viagem</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  nombre: "Facetas de porcelana",
                  desc: "O tratamento mais solicitado por pacientes internacionais. Um resultado definitivo, natural e duradouro (10–20 anos). Concluído em 2 a 3 sessões.",
                  tiempo: "10–14 dias",
                },
                {
                  nombre: "Lentes ultrafinas (de contato)",
                  desc: "Facetas muito finas, com preparo mínimo do esmalte. Para casos em que o dente está saudável e você só quer melhorar a cor ou o formato da superfície.",
                  tiempo: "7–10 dias",
                },
                {
                  nombre: "Design digital do sorriso",
                  desc: "Planejamento digital completo da transformação estética. Incluído em todos os tratamentos: você vê o resultado antes de começarmos.",
                  tiempo: "Incluído",
                },
                {
                  nombre: "Clareamento caseiro",
                  desc: "Moldeiras personalizadas e gel de baixa concentração para usar durante 7 a 10 dias. Você leva o kit e termina em casa, sem dieta de alimentos brancos.",
                  tiempo: "1 visita + 7–10 dias em casa",
                },
              ].map((t) => (
                <div key={t.nombre} className="border border-oro/15 rounded-2xl p-7 bg-carbon-soft hover:border-oro/30 transition-colors">
                  <h3 className="text-crema font-manrope font-medium text-base mb-3">{t.nombre}</h3>
                  <p className="text-crema/65 font-manrope text-sm leading-relaxed mb-5">{t.desc}</p>
                  <div className="border-t border-oro/10 pt-4">
                    <span className="text-oro/70 font-manrope text-xs">Tempo estimado: </span>
                    <span className="text-crema/60 font-manrope text-xs">{t.tiempo}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AUTORIDADE ── */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">O especialista</span>
              <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
                Dr. Ariel Merino —{" "}
                <span className="font-cormorant italic text-oro">Dentista Estético</span>
              </h2>
              <p className="text-crema/70 font-manrope text-base leading-relaxed mb-6">
                {ANIOS_TRAYECTORIA} anos de odontologia, dedicados quase exclusivamente à odontologia estética. A única clínica odontológica da Argentina destacada pela Forbes. Já atendeu pacientes dos Estados Unidos, Espanha, México, Colômbia e Chile.
              </p>
              <p className="text-crema/70 font-manrope text-base leading-relaxed">
                Cada caso é avaliado pessoalmente. O Dr. Merino não delega o design nem a colagem a terceiros — o paciente internacional trabalha diretamente com o especialista do início ao fim.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {[
                { v: RESENAS.estrellas, l: RESENAS.ptLinea },
                { v: "Forbes", l: "Argentina" },
                { v: ANIOS_LABEL_PT, l: "de odontologia estética" },
                { v: "Puerto Madero", l: "Buenos Aires, Argentina" },
              ].map((s) => (
                <div key={s.l} className="border border-oro/15 rounded-xl px-5 py-4 bg-carbon">
                  <div className="text-oro font-manrope font-semibold text-base">{s.v}</div>
                  <div className="text-crema-muted font-manrope text-xs mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-3xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Perguntas frequentes</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              Tudo sobre{" "}
              <span className="font-cormorant italic text-oro">turismo odontológico em Buenos Aires</span>
            </h2>
            <SeoFaq items={faqItems} />
          </div>
        </section>

        {/* ── CASOS REAIS ── */}
        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10">
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-[10px] block mb-3">Casos reais</span>
              <h2 className="text-2xl font-manrope font-light text-crema">
                Resultados que viajam <span className="font-cormorant italic text-oro">de Buenos Aires para o mundo.</span>
              </h2>
              <p className="text-crema/45 font-manrope text-sm mt-3 max-w-xl">Pacientes internacionais que escolheram a AM Estética Dental em Puerto Madero. Transformações reais, sem filtros.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {[
                { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-rostro-fondo-blanco-portada-transformacion-completa-dr-ariel-merino-am-estetica-dental", alt: "Transformação dental completa — retrato antes e depois — Dr. Ariel Merino AM Estética Dental" },
                { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/diseno-sonrisa-plano-quebrado-carillas-ceramicas-paciente-italia-milan/diseno-sonrisa-plano-quebrado-carillas-ceramicas-antes-despues-portada-paciente-italia-milan-dr-ariel-merino-am-estetica-dental", alt: "Design de sorriso com facetas de porcelana — paciente da Itália — Dr. Ariel Merino AM Estética Dental" },
                { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/galeria/caso-extremo-carillas-veneers-03-dr-ariel-merino-am-estetica-dental", alt: "Caso extremo de facetas — Dr. Ariel Merino AM Estética Dental" },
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

        {/* ── CTA FINAL ── */}
        <section className="py-28 px-6 md:px-12 text-center relative overflow-hidden">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-oro/5 blur-[120px] pointer-events-none" />
          <div className="relative max-w-2xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Comece por aqui</span>
            <h2 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
              Envie suas fotos{" "}
              <span className="font-cormorant italic text-oro">e diremos se você é um bom candidato</span>
            </h2>
            <p className="text-crema/60 font-manrope text-base mb-10">
              Avaliação preliminar do caso. Se você for candidato, enviamos o plano e o investimento estimado antes de você comprar a passagem.
            </p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-manrope font-semibold text-base hover:bg-oro-light transition-colors"
            >
              Envie uma mensagem pelo WhatsApp →
            </a>
            <p className="text-crema/30 font-manrope text-xs mt-6">
              Camila O&apos;Gorman 412, Office 101, Puerto Madero, Buenos Aires · Seg–Sex 10:00–18:00
            </p>
          </div>
        </section>

      </main>
    </>
  );
}
