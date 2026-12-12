import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { DatosLentes, PuntosLentes } from "@/components/idiomas-tratamientos/DetallesLentes";
import SeoFaq from "@/components/seo/SeoFaq";
import Contacto from "@/components/Contacto";
import CasosBanda from "@/components/CasosBanda";
import { hreflangFor } from "@/lib/i18n-routes";

const CANONICAL = "https://www.amesteticadental.com/pt/lentes-de-contato-dental-buenos-aires";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: "Lentes de Contato Dental em Buenos Aires | AM",
  description:
    "Lentes de contato dental de cerca de 0,3 mm, com preparo mínimo do esmalte, para refinar cor e formato. Avaliadas caso a caso.",
  alternates: {
    canonical: CANONICAL,
    languages: hreflangFor("/lentes-de-contacto-dental"),
  },
  openGraph: {
    title: "Lentes de Contato Dental em Buenos Aires | AM",
    description:
      "A opção mais conservadora entre as facetas estéticas: cerâmica ultrafina com preparo mínimo, quando o seu caso permite. Puerto Madero, Buenos Aires.",
    url: CANONICAL,
    locale: "pt_BR",
    type: "website",
  },
};

const faqItems = [
  {
    pregunta: "O que são lentes de contato dental (ultrafinas)?",
    respuesta:
      "São lâminas de cerâmica ultrafinas, de cerca de 0,3 mm, projetadas para aderir à superfície do dente com a menor intervenção possível. São indicadas quando o dente está saudável e o objetivo é melhorar formato, cor ou pequenos detalhes sem o preparo convencional.",
  },
  {
    pregunta: "Elas são sempre colocadas sem remover esmalte?",
    respuesta:
      "Não. Em muitos casos o preparo é tão mínimo que quase não se percebe, mas, com honestidade: normalmente é necessário algum preparo. Depende da posição do dente, da espessura do esmalte, da sua mordida e do objetivo estético. Na AM Estética Dental avaliamos cada caso e dizemos com franqueza se você realmente se qualifica para a opção mais conservadora ou se outra solução dará um resultado melhor.",
  },
  {
    pregunta: "Qual a diferença entre lentes ultrafinas e facetas de porcelana?",
    respuesta:
      "As lentes ultrafinas são uma variante extrafina dentro das facetas de cerâmica, usada em casos mais conservadores. As facetas de porcelana convencionais permitem mudanças maiores de posição, forma e volume quando o caso exige mais correção.",
  },
  {
    pregunta: "O resultado parece natural?",
    respuesta:
      "Sim, quando bem indicadas. A maior vantagem é justamente respeitar a estrutura original do dente e permitir um resultado muito sutil e translúcido, que harmoniza com o rosto. O essencial não é só o material, mas o critério com que são desenhadas e colocadas.",
  },
  {
    pregunta: "Por quanto tempo duram as lentes ultrafinas?",
    respuesta:
      "Com um bom diagnóstico, materiais de alta qualidade e cuidados adequados, podem durar entre 10 e 20 anos. A durabilidade também depende de hábitos como ranger os dentes, morder objetos duros e da manutenção geral da saúde bucal.",
  },
  {
    pregunta: "Qual é o investimento para lentes ultrafinas em Buenos Aires?",
    respuesta:
      "Depende do número de unidades, do desenho do caso e do trabalho laboratorial envolvido. Na avaliação inicial analisamos se elas realmente são a melhor opção para você e informamos um valor exato. Trabalhamos em USD com financiamento próprio. Para pacientes internacionais, nosso laboratório próprio permite que todo o tratamento caiba em uma única viagem.",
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

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Lentes de Contato Dental (Ultrafinas)",
  serviceType: "Odontologia Estética",
  description:
    "Lentes de cerâmica ultrafinas para melhorar cor, formato e pequenos detalhes com preparo mínimo do esmalte, quando o caso permite.",
  provider: {
    "@type": "Dentist",
    name: "AM Estética Dental",
    url: "https://www.amesteticadental.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Camila O'Gorman 412, Office 101",
      addressLocality: "Puerto Madero",
      addressRegion: "Buenos Aires",
      addressCountry: "AR",
    },
  },
  areaServed: { "@type": "City", name: "Buenos Aires", addressCountry: "AR" },
  priceRange: "$$$$",
};

const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Oi!%20Quero%20saber%20mais%20sobre%20lentes%20ultrafinas.";

export default function LentesDeContatoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <Navbar />

      <main className="bg-carbon text-crema font-manrope">

        {/* HERO */}
        <section className="relative min-h-[80dvh] flex items-center px-6 md:px-12 pt-32 pb-24">
          <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
          <div className="max-w-4xl mx-auto w-full">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8">
              AM Estética Dental · Puerto Madero · Buenos Aires
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-light text-crema leading-[1.0] mb-7">
              Lentes de Contato Dental<br />
              <span className="font-cormorant italic text-oro">em Buenos Aires</span>
            </h1>
            <p className="text-crema/68 font-manrope text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
              A opção mais conservadora dentro das facetas estéticas. Ultrafinas, naturais e pensadas para casos em que o sorriso pode ser melhorado com a menor intervenção possível.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
              >
                Fale sobre lentes ultrafinas →
              </a>
              <Link
                href="/pt/turismo-odontologico-buenos-aires"
                className="inline-flex items-center gap-2 text-crema/55 font-manrope text-sm hover:text-crema transition-colors pt-3 sm:pt-4"
              >
                Vem de outro país? →
              </Link>
              <Link
                href="/pt/facetas-de-porcelana-buenos-aires"
                className="inline-flex items-center gap-2 text-crema/55 font-manrope text-sm hover:text-crema transition-colors pt-3 sm:pt-4"
              >
                ← Ver facetas de porcelana
              </Link>
            </div>
            <DatosLentes lang="pt" />
          </div>
        </section>

        {/* QUANDO FAZEM SENTIDO */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Quando fazem sentido</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-8">
              Quando você quer melhorar sem{" "}
              <span className="font-cormorant italic text-oro">exagerar</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <p className="text-crema/70 font-manrope text-base leading-relaxed">
                Essa opção funciona melhor quando os dentes estão bem posicionados, a estrutura é saudável e o objetivo é refinar: cor, bordas, formato ou pequenos espaços. Não serve para todos os casos, e essa distinção é exatamente a diferença entre vender e diagnosticar com responsabilidade.
              </p>
              <p className="text-crema/70 font-manrope text-base leading-relaxed">
                Se você precisa de mudanças grandes de volume, correção de mordida ou reposicionamento significativo, uma faceta convencional — ou até um tratamento prévio com alinhadores — provavelmente servirá melhor. Diremos qual se aplica a você.
              </p>
            </div>
            <PuntosLentes lang="pt" />
          </div>
        </section>

        {/* COMPARAÇÃO */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Diferenças principais</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
              Lentes ultrafinas versus{" "}
              <span className="font-cormorant italic text-oro">facetas convencionais</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-oro/25 rounded-2xl p-7 bg-carbon-soft">
                <h3 className="text-crema font-manrope font-medium text-base mb-3">Lentes ultrafinas</h3>
                <p className="text-crema/65 font-manrope text-sm leading-relaxed">
                  Pensadas para casos conservadores. Menor espessura, intervenção mínima e máxima discrição visual quando o dente subjacente permite.
                </p>
              </div>
              <div className="border border-oro/15 rounded-2xl p-7 bg-carbon-soft">
                <h3 className="text-crema font-manrope font-medium text-base mb-3">Facetas de porcelana</h3>
                <p className="text-crema/65 font-manrope text-sm leading-relaxed">
                  Transformam mais: volume, proporção, fechamento de espaços e correções de sorriso em que uma opção ultrafina não seria suficiente.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA HONESTO */}
        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-crema font-manrope font-medium text-lg mb-1">Quer saber se você se qualifica para a opção mais conservadora?</p>
              <p className="text-crema/55 font-manrope text-sm">Na avaliação inicial dizemos isso com critério clínico, não com promessas vazias.</p>
            </div>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-none inline-flex items-center gap-3 bg-oro text-carbon px-7 py-3.5 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
            >
              Fale agora →
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-3xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Perguntas frequentes</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              Tudo sobre{" "}
              <span className="font-cormorant italic text-oro">lentes ultrafinas</span>
            </h2>
            <SeoFaq items={faqItems} />
          </div>
        </section>

        {/* RELACIONADOS */}
        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-t border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8 text-center">Você também pode se interessar</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { nombre: "Facetas de porcelana", desc: "Quando o caso precisa de uma mudança maior de formato, volume ou posição.", href: "/pt/facetas-de-porcelana-buenos-aires" },
                { nombre: "Facetas com preparo mínimo", desc: "Quão pequeno o preparo do dente pode ser em cada caso.", href: "/carillas-sin-desgaste" },
                { nombre: "Design de sorriso", desc: "Como planejamos o resultado completo antes de tocar em um dente.", href: "/pt/design-de-sorriso-buenos-aires" },
                { nombre: "Antes e depois", desc: "Casos reais documentados pelo Dr. Ariel Merino.", href: "/casos-antes-y-despues" },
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
              tratamientos={["Single Veneer", "Ceramic Veneers"]}
              traducciones={{
                "caso-04": { descripcion: "Caso Eli: antes e depois", alt: "Caso Eli: transformação com facetas de cerâmica, antes e depois, AM Estética Dental" },
                "caso-08": { descripcion: "Caso avançado", alt: "Caso avançado com facetas de cerâmica, antes e depois, AM Estética Dental" },
                "caso-09": { descripcion: "Pós-endodontia", alt: "Faceta em dente escurecido após tratamento de canal, AM Estética Dental" },
              }}
              cantidad={3}
              titulo="Cerâmica fina em casos reais"
              bajada="Cada ficha de caso indica a espessura e a técnica: é isso que diferencia uma lente ultrafina de uma faceta convencional."
            />
          </div>
        </section>

        <Contacto lang="pt" />
      </main>
    </>
  );
}
