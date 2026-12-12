import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import FichaCarillas from "@/components/idiomas-tratamientos/FichaCarillas";
import GuiasCarillas from "@/components/idiomas-tratamientos/GuiasCarillas";
import TarjetasRelacionadas from "@/components/idiomas-tratamientos/TarjetasRelacionadas";
import { RELACIONADOS_CARILLAS } from "@/components/idiomas-tratamientos/relacionados";
import SeoFaq from "@/components/seo/SeoFaq";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIOS_TRAYECTORIA } from "@/lib/trayectoria";
import { RESENAS } from "@/lib/reviews";

const CANONICAL = "https://www.amesteticadental.com/pt/facetas-de-porcelana-buenos-aires";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "Facetas de Porcelana em Buenos Aires (Valores em USD) | AM",
    description: "Facetas de porcelana premium em Puerto Madero, Buenos Aires. Design natural e minimamente invasivo com o Dr. Ariel Merino. Valores em USD e financiamento.",
    alternates: {
        canonical: CANONICAL,
        languages: hreflangFor("/carillas-dentales"),
    },
    openGraph: {
        title: "Facetas de Porcelana em Buenos Aires | AM Estética Dental",
        description: "Facetas de porcelana minimamente invasivas em Puerto Madero. Resultados definitivos em 2 a 3 sessões. Valores transparentes em USD.",
        url: CANONICAL,
        locale: "pt_BR",
        type: "website",
    },
};

const faqItems = [
    {
        pregunta: "Qual é o investimento em facetas de porcelana em Buenos Aires?",
        respuesta: "O investimento depende do material (porcelana ou resina), do número de dentes e da condição inicial da sua dentição. Na AM Estética Dental trabalhamos em USD e oferecemos financiamento próprio a 18% ao ano. A avaliação inicial define o orçamento exato do seu caso. O que a maioria dos pacientes valoriza é a rapidez: nosso laboratório próprio permite concluir o caso em um prazo estimado de 2 a 3 sessões.",
    },
    {
        pregunta: "As facetas desgastam ou danificam os dentes?",
        respuesta: "Trabalhamos com técnicas minimamente invasivas: na maioria dos casos o preparo do esmalte é mínimo — mas é honesto dizer que normalmente é necessário algum preparo, mesmo com lentes ultrafinas. A quantidade depende do seu caso, e explicamos com clareza na consulta inicial. Nosso objetivo é sempre remover o mínimo possível da estrutura do dente.",
    },
    {
        pregunta: "Qual a diferença entre facetas de porcelana e de resina?",
        respuesta: "As facetas de porcelana duram mais (10 a 20 anos), imitam melhor o esmalte natural e resistem às manchas. As facetas de resina exigem um investimento menor e são feitas em uma única sessão, mas duram de 5 a 7 anos. A escolha depende do seu caso, do orçamento e do objetivo estético.",
    },
    {
        pregunta: "Quanto tempo leva o processo das facetas?",
        respuesta: "O processo completo é concluído em 2 a 3 sessões ao longo de 2 a 4 semanas. Na primeira sessão desenhamos seu sorriso digitalmente e mostramos a prévia. Só depois que você aprova avançamos para o preparo e a colagem. Para pacientes internacionais, concentramos tudo em uma única viagem de 10 a 14 dias.",
    },
    {
        pregunta: "O que são lentes de contato dental (ultrafinas)?",
        respuesta: "As lentes ultrafinas são lâminas de cerâmica muito finas (cerca de 0,3 mm) coladas ao dente com o mínimo possível de preparo do esmalte. São a opção mais conservadora, indicada quando o dente está saudável e você quer melhorar apenas a cor ou o formato da superfície. Mesmo com essa técnica normalmente é necessário um preparo mínimo — preferimos dizer isso desde o início a prometer o contrário.",
    },
    {
        pregunta: "Por quanto tempo duram as facetas de porcelana?",
        respuesta: "Com cuidados adequados, as facetas de porcelana duram de 10 a 20 anos. É importante evitar morder objetos duros, usar placa miorrelaxante se você range os dentes e manter a higiene bucal de rotina.",
    },
    {
        pregunta: "Onde posso fazer facetas dentárias em Buenos Aires?",
        respuesta: "A AM Estética Dental atende em Camila O'Gorman 412, Sala 101, Puerto Madero, Buenos Aires. Antes de escolher uma clínica, vale verificar três coisas: com que material trabalham, se o laboratório é próprio ou terceirizado e se deixam você provar o design na boca antes da cimentação definitiva. Trabalhamos com laboratório próprio dentro da clínica e fazemos prova na boca em todos os casos de porcelana.",
    },
    {
        pregunta: "Vocês trabalham com laboratório próprio ou terceirizado?",
        respuesta: "Nosso laboratório é próprio e funciona dentro da clínica: o ceramista está no mesmo lugar onde você é atendido. Isso tem duas consequências concretas. Primeiro, os prazos: um design de sorriso é concluído em um prazo estimado de 2 a 3 sessões, em vez dos meses que costuma levar coordenar com um laboratório externo. Segundo, o controle do detalhe: se na prova for preciso corrigir um tom de cor ou uma borda, a correção é feita no mesmo dia e não na próxima remessa.",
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
    "name": "Facetas de Porcelana",
    "serviceType": "Odontologia Estética",
    "description": "Facetas de porcelana e lentes de contato ultrafinas para melhorar a cor, o formato e a simetria do sorriso.",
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

const WA_LINK = "https://api.whatsapp.com/send?phone=5491170219298&text=Oi!%20Quero%20saber%20mais%20sobre%20facetas%20de%20porcelana.";

export default function FacetasDePorcelanaPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

            <Navbar />

            <main className="bg-carbon text-crema font-manrope">

                {/* ── HERO ── */}
                <section className="relative min-h-[90dvh] flex items-center px-6 md:px-12 pt-32 pb-24">
                    <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
                    <div className="max-w-4xl mx-auto w-full">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8">
                            AM Estética Dental · Puerto Madero
                        </span>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-light text-crema leading-[1.0] mb-7">
                            Facetas de Porcelana<br />
                            <span className="font-cormorant italic text-oro">em Buenos Aires</span>
                        </h1>
                        <p className="text-crema/68 font-manrope text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
                            Uma faceta dental é uma lâmina fina de porcelana ou resina colada na face visível do dente para corrigir sua cor, forma ou tamanho. As de porcelana duram de 10 a 20 anos; as de resina, de 5 a 7. Na AM Estética Dental nós as fabricamos em nosso laboratório próprio, dentro da clínica de Puerto Madero: por isso um caso é concluído em 2 a 3 sessões e não em meses.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 items-start">
                            <a
                                href={WA_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
                            >
                                Fale sobre facetas →
                            </a>
                            <Link
                                href="/pt/turismo-odontologico-buenos-aires"
                                className="inline-flex items-center gap-2 text-crema/55 font-manrope text-sm hover:text-crema transition-colors pt-3 sm:pt-4"
                            >
                                Vem de outro país? →
                            </Link>
                        </div>
                        {/* Selos de confiança */}
                        <div className="flex flex-wrap items-center gap-6 mt-14 pt-8 border-t border-oro/10">
                            {[
                                { v: RESENAS.estrellas, l: "no Google" },
                                { v: "Forbes", l: "Argentina" },
                                { v: String(ANIOS_TRAYECTORIA), l: "anos em odontologia estética" },
                            ].map((s) => (
                                <div key={s.l}>
                                    <div className="text-oro font-manrope font-semibold text-lg">{s.v}</div>
                                    <div className="text-crema-muted font-manrope text-xs">{s.l}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <FichaCarillas lang="pt" />

                {/* ── PARA QUEM É ── */}
                <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
                    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Para quem são</span>
                            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
                                Facetas para quem quer{" "}
                                <span className="font-cormorant italic text-oro">uma mudança definitiva</span>
                            </h2>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                As facetas são a solução mais eficaz para dentes com manchas permanentes, formato irregular, tamanho assimétrico ou fraturas na superfície. Em uma ou duas semanas, o resultado é definitivo e natural.
                            </p>
                        </div>
                        <div className="space-y-5">
                            {[
                                { n: "01", t: "Manchas que não respondem ao clareamento", d: "Manchas intrínsecas por tetraciclina, fluorose ou dentes não vitais." },
                                { n: "02", t: "Dentes com formato, tamanho ou simetria inadequados", d: "Dentes fraturados, pequenos ou com espaços." },
                                { n: "03", t: "Um sorriso que perdeu brilho ou naturalidade com o tempo", d: "Desgaste do esmalte ou envelhecimento sem doença ativa." },
                                { n: "04", t: "Resultado imediato sem ortodontia", d: "Quando corrigir a posição levaria anos, mas o formato pode ser melhorado em semanas." },
                            ].map((item) => (
                                <div key={item.n} className="flex gap-5">
                                    <span className="text-oro/40 font-manrope text-xs font-medium tracking-widest pt-0.5 flex-none">{item.n}</span>
                                    <div>
                                        <div className="text-crema font-manrope font-medium text-sm mb-1">{item.t}</div>
                                        <div className="text-crema-muted font-manrope text-xs leading-relaxed">{item.d}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── TIPOS DE FACETAS ── */}
                <section className="py-24 px-6 md:px-12">
                    <div className="max-w-4xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Tipos de facetas</span>
                        <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
                            Porcelana, resina{" "}
                            <span className="font-cormorant italic text-oro">e lentes ultrafinas</span>
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                {
                                    tipo: "Facetas de Porcelana",
                                    descripcion: "O padrão-ouro. Duram de 10 a 20 anos, imitam perfeitamente o esmalte natural e não mancham. Exigem preparo mínimo do dente.",
                                    ideal: "Casos com mudança significativa de cor, formato ou tamanho.",
                                    duracion: "10–20 anos",
                                },
                                {
                                    tipo: "Lentes Ultrafinas (de Contato)",
                                    descripcion: "Lâminas de cerâmica muito finas (cerca de 0,3 mm) coladas com preparo mínimo do esmalte. A opção mais conservadora quando o dente está saudável e precisa apenas de melhora na superfície.",
                                    ideal: "Correções de cor ou formato com a menor redução possível do dente.",
                                    duracion: "8–15 anos",
                                },
                                {
                                    tipo: "Facetas de Resina",
                                    descripcion: "Feitas em uma única sessão com resina composta de alta qualidade. Investimento menor, resultado imediato. Exigem manutenção periódica.",
                                    ideal: "Correções pontuais com um investimento menor.",
                                    duracion: "5–7 anos",
                                },
                            ].map((c) => (
                                <div key={c.tipo} className="border border-oro/15 rounded-2xl p-7 bg-carbon-soft hover:border-oro/30 transition-colors">
                                    <h3 className="text-crema font-manrope font-medium text-base mb-3">{c.tipo}</h3>
                                    <p className="text-crema/65 font-manrope text-sm leading-relaxed mb-5">{c.descripcion}</p>
                                    <div className="border-t border-oro/10 pt-4 space-y-2">
                                        <div className="text-xs font-manrope text-crema/50">
                                            <span className="text-oro/70">Indicado para:</span> {c.ideal}
                                        </div>
                                        <div className="text-xs font-manrope text-crema/50">
                                            <span className="text-oro/70">Duração:</span> {c.duracion}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── PROCESSO ── */}
                <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
                    <div className="max-w-4xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Processo</span>
                        <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
                            Você vê o resultado{" "}
                            <span className="font-cormorant italic text-oro">antes de começarmos</span>
                        </h2>
                        <div className="space-y-0">
                            {[
                                { n: "01", t: "Avaliação inicial", d: "Analisamos sua dentição, ouvimos seu objetivo e explicamos suas opções. Sem compromisso." },
                                { n: "02", t: "Design digital do sorriso", d: "Desenhamos seu novo sorriso em 3D. Você vê o resultado na tela e solicita os ajustes que quiser." },
                                { n: "03", t: "Você aprova o resultado", d: "Só avançamos quando você estiver satisfeito com o desenho. Sem surpresas e sem confiança cega." },
                                { n: "04", t: "Preparo mínimo do dente", d: "Quando aplicável, preparamos o dente com a menor redução necessária para o material escolhido." },
                                { n: "05", t: "Colagem e ajuste final", d: "Colamos as facetas e ajustamos oclusão, polimento e acabamento até o resultado ficar exato." },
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

                {/* ── AUTORIDADE ── */}
                <section className="py-24 px-6 md:px-12">
                    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-2">
                            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">O especialista</span>
                            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
                                Dr. Ariel Merino —{" "}
                                <span className="font-cormorant italic text-oro">Dentista Estético</span>
                            </h2>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed mb-6">
                                {ANIOS_TRAYECTORIA} anos de odontologia, dedicados quase exclusivamente à odontologia estética. A única clínica odontológica da Argentina destacada pela Forbes. O Dr. Merino foi escolhido para desenhar o sorriso de uma Miss Universo.
                            </p>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                Cada caso de faceta é avaliado pessoalmente, com critério clínico e estético, para alcançar um resultado natural que dure décadas.
                            </p>
                        </div>
                        <div className="flex flex-col gap-5">
                            {[
                                { v: RESENAS.estrellas, l: RESENAS.ptLinea },
                                { v: "Forbes", l: "Destaque na Argentina" },
                                { v: "Miss Universo", l: "Paciente de destaque" },
                                { v: "Puerto Madero", l: "Buenos Aires, Argentina" },
                            ].map((s) => (
                                <div key={s.l} className="border border-oro/15 rounded-xl px-5 py-4 bg-carbon-soft">
                                    <div className="text-oro font-manrope font-semibold text-base">{s.v}</div>
                                    <div className="text-crema-muted font-manrope text-xs mt-0.5">{s.l}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── FAQ ── */}
                <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
                    <div className="max-w-3xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Perguntas frequentes</span>
                        <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
                            Tudo sobre{" "}
                            <span className="font-cormorant italic text-oro">facetas de porcelana</span>
                        </h2>
                        <SeoFaq items={faqItems} />
                    </div>
                </section>

                <TarjetasRelacionadas lang="pt" tarjetas={RELACIONADOS_CARILLAS.pt} />

                <GuiasCarillas lang="pt" />

                {/* Galeria — casos reais */}
                <section className="py-16 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
                    <div className="max-w-6xl mx-auto">
                        <div className="mb-10">
                            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-[10px] block mb-3">Casos reais</span>
                            <h2 className="text-2xl font-manrope font-light text-crema">
                                Casos reais de facetas <span className="font-cormorant italic text-oro">na AM.</span>
                            </h2>
                            <p className="text-crema/45 font-manrope text-sm mt-3 max-w-xl">Designs de sorriso com facetas de porcelana. Resultados definitivos e naturais. Dr. Ariel Merino, Puerto Madero.</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                            {[
                                { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carillas-sin-ortodoncia/diseno-sonrisa-carillas-labios-frontal-antes-despues-am-estetica-dental", alt: "Design de sorriso com facetas — antes e depois — AM Estética Dental" },
                                { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/galeria/caso-extremo-carillas-veneers-04-dr-ariel-merino-am-estetica-dental", alt: "Caso extremo de facetas — Dr. Ariel Merino AM Estética Dental" },
                                { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/galeria/caso-diseno-sonrisa-carillas-ceramicas-antes-despues-am-estetica-dental", alt: "Antes e depois de design de sorriso com facetas de porcelana — AM Estética Dental Buenos Aires" },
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
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Primeiro passo</span>
                        <h2 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
                            A avaliação inicial{" "}
                            <span className="font-cormorant italic text-oro">define o plano certo</span>
                        </h2>
                        <p className="text-crema/60 font-manrope text-base mb-10">
                            Na primeira consulta avaliamos seu caso, mostramos as opções e explicamos todo o processo para que você decida com informação.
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
