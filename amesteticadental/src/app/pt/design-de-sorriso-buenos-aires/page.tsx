import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import PrensaTema from "@/components/PrensaTema";
import { hreflangFor } from "@/lib/i18n-routes";

const CDN = "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/portafolio/diseno-de-sonrisa";
const CANONICAL = "https://www.amesteticadental.com/pt/design-de-sorriso-buenos-aires";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "Design Digital do Sorriso em Buenos Aires",
    description: "Design digital do sorriso em Puerto Madero. Veja o resultado antes de começarmos. Simulação 3D, facetas e implantes com o Dr. Ariel Merino.",
    alternates: {
        canonical: CANONICAL,
        languages: hreflangFor("/diseno-de-sonrisa"),
    },
    openGraph: {
        title: "Design Digital do Sorriso em Buenos Aires | AM Estética Dental",
        description: "Design digital do sorriso: você vê o resultado antes de começarmos. Personalização total, critério estético e precisão clínica em Puerto Madero.",
        url: CANONICAL,
        locale: "pt_BR",
        type: "website",
    },
};

const faqItems = [
    {
        pregunta: "O que é o design digital do sorriso?",
        respuesta: "O Design Digital do Sorriso (DSD) é um processo de planejamento estético em que o seu novo sorriso é desenhado digitalmente antes de qualquer procedimento. A partir de fotos e análise facial, propomos formatos, tamanhos e cores adequados ao seu rosto. O resultado é mostrado na tela e ajustado até você ficar satisfeito.",
    },
    {
        pregunta: "Quando vale a pena fazer o design do sorriso?",
        respuesta: "O design do sorriso é o ponto de partida de qualquer transformação estética que envolva vários dentes. É especialmente útil quando combinamos facetas com clareamento, implantes ou correções gengivais, porque permite coordenar cada tratamento em direção a um resultado harmonioso e planejado.",
    },
    {
        pregunta: "Posso ver como vai ficar antes de começarmos?",
        respuesta: "Sim, sempre. Na AM Estética Dental o design digital faz parte do processo padrão. Desenhamos seu sorriso na tela, fazemos todos os ajustes que você precisar e só avançamos depois que você aprovar o resultado. Não iniciamos nenhum procedimento até que você esteja convencido.",
    },
    {
        pregunta: "O design do sorriso significa necessariamente facetas?",
        respuesta: "Não. O design define o objetivo estético; os tratamentos para alcançá-lo dependem do caso. Em alguns casos o resultado é atingido só com clareamento. Em outros, combinamos facetas, contorno gengival e ortodontia. A simulação digital ajuda a planejar a solução mais eficiente para cada situação.",
    },
    {
        pregunta: "Quanto tempo leva o processo?",
        respuesta: "O processo completo de design e execução leva de 2 a 4 semanas, dependendo do plano de tratamento. A primeira sessão é de análise e design. As seguintes são de execução técnica. O tempo total varia conforme os tratamentos envolvidos.",
    },
    {
        pregunta: "Para quem é indicado?",
        respuesta: "O design do sorriso é indicado para quem deseja uma transformação planejada e coordenada — de pequenas mudanças de formato ou cor a reabilitações completas. Não há restrição de idade.",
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
    "name": "Design Digital do Sorriso",
    "serviceType": "Odontologia Estética",
    "description": "Planejamento e simulação digital do sorriso antes de iniciar qualquer tratamento estético. Personalização total com critério clínico e estético.",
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
    "areaServed": { "@type": "City", "name": "Buenos Aires", "addressCountry": "AR" },
    "priceRange": "$$$$",
};

const WA_LINK = "https://api.whatsapp.com/send?phone=5491170219298&text=Oi!%20Tenho%20interesse%20em%20design%20digital%20do%20sorriso.";

export default function DesignDeSorrisoPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

            <Navbar />

            <main className="bg-carbon text-crema font-manrope">

                {/* ── HERO ── */}
                <section className="relative min-h-[90dvh] flex items-center px-6 md:px-12 pt-32 pb-24">
                    <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
                    <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8">
                                AM Estética Dental · Puerto Madero
                            </span>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-light text-crema leading-[1.0] mb-7">
                                Design do Sorriso<br />
                                <span className="font-cormorant italic text-oro">em Buenos Aires</span>
                            </h1>
                            <p className="text-crema/68 font-manrope text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
                                Antes de tocar em qualquer dente, desenhamos seu sorriso em 3D e mostramos na tela. Você ajusta o que quiser, aprova o resultado e só então começamos. Sem surpresas.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 items-start">
                                <a
                                    href={WA_LINK}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
                                >
                                    Fale sobre o design do sorriso →
                                </a>
                                <Link
                                    href="/pt/turismo-odontologico-buenos-aires"
                                    className="inline-flex items-center gap-2 text-crema/55 font-manrope text-sm hover:text-crema transition-colors pt-3 sm:pt-4"
                                >
                                    Vem de outro país? →
                                </Link>
                            </div>
                            <div className="flex flex-wrap items-center gap-6 mt-14 pt-8 border-t border-oro/10">
                                {[
                                    { v: "4.9★", l: "no Google" },
                                    { v: "Forbes", l: "Argentina" },
                                    { v: "3D Digital", l: "antes de começarmos" },
                                ].map((s) => (
                                    <div key={s.l}>
                                        <div className="text-oro font-manrope font-semibold text-lg">{s.v}</div>
                                        <div className="text-crema-muted font-manrope text-xs">{s.l}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-oro/15">
                            <Image
                                src={`${CDN}/diseno-de-sonrisa-analisis-facial-estetica-dental-am`}
                                alt="Análise facial para o design digital do sorriso — AM Estética Dental Puerto Madero Buenos Aires"
                                fill priority sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                            />
                            <div className="absolute bottom-4 left-4">
                                <span className="inline-flex items-center gap-1.5 border border-oro/30 bg-carbon/80 backdrop-blur-sm rounded-full px-3 py-1.5 text-[9px] uppercase tracking-[0.3em] text-oro">
                                    Análise facial · Design digital
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── O QUE ESTÁ INCLUÍDO ── */}
                <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
                    <div className="max-w-4xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">O que está incluído</span>
                        <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
                            Não é só estética.{" "}
                            <span className="font-cormorant italic text-oro">É planejamento total.</span>
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                { t: "Análise facial e dentária", d: "Avaliamos as proporções do rosto, a linha do sorriso, a cor do esmalte e o estado dos tecidos para definir a estrutura do design." },
                                { t: "Simulação 3D prévia", d: "Desenhamos o resultado esperado digitalmente. Você vê na tela, pede mudanças e aprova antes de qualquer procedimento." },
                                { t: "Coordenação dos tratamentos", d: "O design integra todos os tratamentos necessários: facetas, clareamento, contorno gengival, alinhadores. Tudo planejado para um resultado unificado." },
                                { t: "Mock-up físico quando aplicável", d: "Em muitos casos podemos mostrar uma prova física provisória antes das unidades definitivas, para confirmar o resultado na sua própria boca." },
                            ].map((item) => (
                                <div key={item.t} className="border border-oro/15 rounded-2xl p-7 bg-carbon hover:border-oro/30 transition-colors">
                                    <h3 className="text-crema font-manrope font-medium text-base mb-3">{item.t}</h3>
                                    <p className="text-crema/65 font-manrope text-sm leading-relaxed">{item.d}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── PROCESSO ── */}
                <section className="py-24 px-6 md:px-12">
                    <div className="max-w-4xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Como funciona</span>
                        <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
                            Da consulta{" "}
                            <span className="font-cormorant italic text-oro">ao resultado final</span>
                        </h2>
                        <div className="space-y-0">
                            {[
                                { n: "01", t: "Consulta e análise", d: "Ouvimos você, analisamos seu caso e apresentamos as opções. Sem compromisso." },
                                { n: "02", t: "Fotografia e mapeamento facial", d: "Tiramos fotos de referência para trabalhar sobre as proporções reais do seu rosto." },
                                { n: "03", t: "Design digital do seu sorriso", d: "Criamos o design em software especializado e mostramos na tela. Ajustamos até você ficar satisfeito." },
                                { n: "04", t: "Aprovação e plano de tratamento", d: "Você aprova o design e juntos definimos o plano: quais tratamentos, em que ordem e em qual prazo." },
                                { n: "05", t: "Execução clínica", d: "Executamos o plano com atenção aos detalhes. Facetas, clareamento, contorno gengival ou outros tratamentos conforme o planejado." },
                                { n: "06", t: "Resultado verificado", d: "Comparamos o resultado com o design digital original. Cada ajuste final é feito na mesma sessão." },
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

                {/* ── GALERIA DE ANÁLISE CLÍNICA ── */}
                <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
                    <div className="max-w-4xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Análise clínica</span>
                        <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
                            Assim é o processo{" "}
                            <span className="font-cormorant italic text-oro">por dentro</span>
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {[
                                { src: "diseno-de-sonrisa-proporcion-aurea-dientes-frontales-am", alt: "Proporção áurea aplicada aos dentes frontais — design digital do sorriso AM Estética Dental" },
                                { src: "diseno-de-sonrisa-sonrisa-natural-analisis-dental-am", alt: "Análise de sorriso natural com grade dental — AM Estética Dental Buenos Aires" },
                                { src: "diseno-de-sonrisa-fibonacci-close-up-incisivos-am-estetica", alt: "Espiral de Fibonacci na análise dos incisivos — design digital do sorriso" },
                                { src: "diseno-de-sonrisa-vista-frontal-incisivos-estetica-dental-am", alt: "Vista frontal dos incisivos com análise digital — AM Estética Dental Puerto Madero" },
                                { src: "diseno-de-sonrisa-curva-incisal-analisis-dental-am", alt: "Análise da curva incisal e proporção dental — AM Estética Dental" },
                                { src: "diseno-de-sonrisa-carillas-ceramica-render-3d-am-estetica", alt: "Render 3D de facetas de cerâmica com análise gengival — AM Estética Dental" },
                            ].map((img, i) => (
                                <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-oro/10 group">
                                    <Image
                                        src={`${CDN}/${img.src}`}
                                        alt={img.alt}
                                        fill
                                        sizes="(max-width: 640px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                                    />
                                </div>
                            ))}
                        </div>
                        <p className="text-crema/25 font-manrope text-xs text-center mt-4">
                            Análise digital de proporções dentárias · AM Estética Dental · Puerto Madero, Buenos Aires
                        </p>
                    </div>
                </section>

                {/* ── CTA INTERMEDIÁRIO ── */}
                <section className="py-16 px-6 md:px-12 bg-carbon text-crema border-y border-oro/10">
                    <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                        <div>
                            <p className="text-crema font-manrope font-medium text-lg">Quer ver como poderia ficar o seu sorriso?</p>
                        </div>
                        <a
                            href={WA_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-none inline-flex items-center gap-3 bg-oro text-carbon px-7 py-3.5 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
                        >
                            Agende uma consulta →
                        </a>
                    </div>
                </section>

                {/* ── IMPRENSA ── */}
                <section className="px-6 md:px-12 pb-16">
                    <div className="mx-auto max-w-4xl">
                        <PrensaTema
                            tema="diseno-de-sonrisa"
                            lang="pt"
                            titulo="O que a imprensa disse sobre este trabalho"
                            bajada="A Forbes Argentina cobriu a incorporação de inteligência artificial no design do sorriso; o Ámbito publicou a coluna do Dr. Merino sobre por que o país se tornou um destino."
                            limite={2}
                        />
                    </div>
                </section>

                {/* ── FAQ ── */}
                <section className="py-24 px-6 md:px-12">
                    <div className="max-w-3xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Perguntas frequentes</span>
                        <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
                            Tudo sobre{" "}
                            <span className="font-cormorant italic text-oro">design digital do sorriso</span>
                        </h2>
                        <SeoFaq items={faqItems} />
                    </div>
                </section>

                {/* ── TRATAMENTOS RELACIONADOS ── */}
                <section className="py-16 px-6 md:px-12 bg-carbon-soft border-t border-oro/10">
                    <div className="max-w-4xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8">Tratamentos relacionados</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { label: "Facetas de porcelana", href: "/pt/facetas-de-porcelana-buenos-aires", desc: "Porcelana, resina e lentes ultrafinas." },
                                { label: "Turismo odontológico na Argentina", href: "/pt/turismo-odontologico-buenos-aires", desc: "Faça o tratamento em uma única viagem a Buenos Aires." },
                                { label: "Alinhadores invisíveis", href: "/alineadores-invisibles", desc: "Ortodontia sem braquetes visíveis (em espanhol)." },
                                { label: "Mock-up dental na boca", href: "/blog/mock-up-dental-prueba-sonrisa-antes-de-carillas", desc: "Como testar seu design antes de tocar em um dente." },
                                { label: "Gengivectomia estética", href: "/blog/gingivectomia-estetica-sonrisa-gingival-carillas", desc: "Nivelamento da gengiva e tempos reais de cicatrização." },
                                { label: "Por que o sorriso perfeito é um erro", href: "/blog/la-sonrisa-perfecta-es-un-error", desc: "Critério clínico sobre naturalidade e assimetria controlada." },
                            ].map((t) => (
                                <a
                                    key={t.href}
                                    href={t.href}
                                    className="border border-oro/15 rounded-xl px-6 py-5 bg-carbon hover:border-oro/35 transition-colors flex items-center justify-between"
                                >
                                    <div>
                                        <div className="text-crema font-manrope font-medium text-sm">{t.label}</div>
                                        <div className="text-crema/50 font-manrope text-xs mt-0.5">{t.desc}</div>
                                    </div>
                                    <span className="text-oro/50">→</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── CTA FINAL ── */}
                <section className="py-28 px-6 md:px-12 text-center relative overflow-hidden">
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-oro/5 blur-[120px] pointer-events-none" />
                    <div className="relative max-w-2xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">O primeiro passo</span>
                        <h2 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
                            Comece vendo{" "}
                            <span className="font-cormorant italic text-oro">seu novo sorriso</span>
                        </h2>
                        <p className="text-crema/60 font-manrope text-base mb-10">
                            Na primeira consulta desenhamos o resultado digital. Mostramos, ajustamos e definimos com clareza se o tratamento é adequado para o seu caso.
                        </p>
                        <a
                            href={WA_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-manrope font-semibold text-base hover:bg-oro-light transition-colors"
                        >
                            Fale pelo WhatsApp →
                        </a>
                        <p className="text-crema/30 font-manrope text-xs mt-6">
                            Camila O&apos;Gorman 412, Office 101, Puerto Madero · Seg–Sex 10:00–18:00
                        </p>
                    </div>
                </section>

            </main>
        </>
    );
}
