import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import Contacto from "@/components/Contacto";
import BreadcrumbsSchema from "@/components/seo/BreadcrumbsSchema";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIOS_LABEL_PT } from "@/lib/trayectoria";
import { RESENAS } from "@/lib/reviews";

const CANONICAL = "https://www.amesteticadental.com/pt";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: "Facetas de Porcelana e Design de Sorriso em Buenos Aires",
  description:
    "Facetas de porcelana e design digital do sorriso em Puerto Madero, Buenos Aires. Laboratório próprio: resultados naturais em 10 a 14 dias. Destaque da Forbes.",
  keywords:
    "facetas de porcelana Buenos Aires, design de sorriso Argentina, dentista estético Buenos Aires, turismo odontológico Argentina, Dr. Ariel Merino",
  alternates: {
    canonical: CANONICAL,
    languages: hreflangFor("/"),
  },
  openGraph: {
    title: "Facetas de Porcelana e Design de Sorriso em Buenos Aires | AM",
    description:
      "A clínica de odontologia estética em Puerto Madero destacada pela Forbes. Design natural do sorriso com laboratório próprio, concluído em uma única viagem.",
    url: CANONICAL,
    siteName: "AM Estética Dental",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "https://www.amesteticadental.com/og-image.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Facetas de Porcelana e Design de Sorriso em Buenos Aires | AM",
    description:
      "Design natural do sorriso com laboratório próprio em Puerto Madero, Buenos Aires. Dr. Ariel Merino.",
    images: ["https://www.amesteticadental.com/og-image.jpg"],
  },
};

const faqItems = [
  {
    pregunta: "Quanto custam as facetas de porcelana em Buenos Aires?",
    respuesta:
      "O investimento depende do tipo de material (porcelana ou resina), do número de dentes e da condição inicial da sua dentição. Na AM Estética Dental trabalhamos em USD e oferecemos financiamento próprio. A avaliação inicial define o orçamento exato do seu caso. O que a maioria dos pacientes mais valoriza é a rapidez: nosso laboratório próprio permite entregar o resultado final em dias.",
  },
  {
    pregunta: "As facetas danificam ou desgastam os dentes?",
    respuesta:
      "Trabalhamos com técnicas minimamente invasivas: na maioria dos casos o preparo do esmalte é mínimo, mas é honesto dizer que normalmente é necessário algum preparo, mesmo com lentes ultrafinas. Quanto depende do seu caso, e explicamos com clareza na consulta inicial. Nosso objetivo é sempre remover o mínimo possível da estrutura do dente.",
  },
  {
    pregunta: "Qual a diferença entre facetas de porcelana e de resina?",
    respuesta:
      "As facetas de porcelana duram mais (10 a 20 anos), imitam melhor o esmalte natural e resistem às manchas. As facetas de resina custam menos e são feitas em uma única sessão, mas duram de 5 a 7 anos. A escolha depende do seu caso, do orçamento e do objetivo estético.",
  },
  {
    pregunta: "Quanto tempo leva o processo das facetas?",
    respuesta:
      "O processo completo é concluído em 2 a 3 sessões ao longo de 2 a 4 semanas. Na primeira sessão desenhamos seu sorriso digitalmente e mostramos a prévia. Só depois de você aprovar avançamos para o preparo e a colagem. Para pacientes internacionais, concentramos tudo em uma única viagem de 10 a 14 dias.",
  },
  {
    pregunta: "O que são lentes de contato dental (ultrafinas)?",
    respuesta:
      "As lentes ultrafinas são lâminas de cerâmica muito finas, de cerca de 0,3 mm, coladas ao dente com o mínimo possível de preparo do esmalte. São a opção mais conservadora, indicada quando o dente está saudável e você quer melhorar apenas a cor ou o formato da superfície. Mesmo com essa técnica, normalmente é necessário um preparo mínimo: preferimos dizer isso desde o início a prometer o contrário.",
  },
  {
    pregunta: "Por quanto tempo duram as facetas de porcelana?",
    respuesta:
      "Com cuidados adequados, as facetas de porcelana duram de 10 a 20 anos. É importante evitar morder objetos duros, usar placa miorrelaxante se você range os dentes e manter a higiene dental de rotina.",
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

const dentistSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "AM Estética Dental",
  url: CANONICAL,
  image: "https://www.amesteticadental.com/og-image.jpg",
  description:
    "Clínica de odontologia estética em Puerto Madero, Buenos Aires. Facetas de porcelana, lentes ultrafinas e design digital do sorriso com laboratório dental próprio.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Camila O'Gorman 412, Office 101",
    addressLocality: "Puerto Madero",
    addressRegion: "Buenos Aires",
    postalCode: "C1107DED",
    addressCountry: "AR",
  },
  geo: { "@type": "GeoCoordinates", latitude: -34.620858, longitude: -58.3609047 },
  telephone: "+5491170219298",
  priceRange: "$$$$",
  availableLanguage: ["Portuguese", "Spanish", "English"],
  founder: { "@type": "Person", name: "Dr. Ariel Merino" },
};

const WA_LINK = "https://api.whatsapp.com/send?phone=5491170219298&text=Oi!%20Tenho%20interesse%20em%20saber%20mais%20sobre%20facetas%20de%20porcelana.";

const SERVICIOS = [
  { nombre: "Facetas de porcelana", desc: "Porcelana, resina e lentes ultrafinas para mudar cor e formato.", href: "/pt/facetas-de-porcelana-buenos-aires" },
  { nombre: "Lentes de contato dental", desc: "A opção mais conservadora, quando o seu caso permite.", href: "/pt/lentes-de-contato-dental-buenos-aires" },
  { nombre: "Design de sorriso", desc: "Planejamento digital do sorriso antes de tocar em qualquer dente.", href: "/pt/design-de-sorriso-buenos-aires" },
  { nombre: "Investimento em facetas", desc: "Valores de referência em USD, com financiamento próprio.", href: "/pt/preco-facetas-dentarias-buenos-aires" },
  { nombre: "Implantes dentários", desc: "Solução estável e de longo prazo para dentes ausentes.", href: "/pt/implantes-dentarios-buenos-aires" },
  { nombre: "Clareamento dental", desc: "Clareamento caseiro com moldeira personalizada e gel de baixa concentração.", href: "/pt/clareamento-dental-buenos-aires" },
  { nombre: "Turismo odontológico", desc: "Como organizar o tratamento em uma única viagem a Buenos Aires.", href: "/pt/turismo-odontologico-buenos-aires" },
];

export default function PtHomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dentistSchema).replace(/</g, "\\u003c") }}
      />
      <BreadcrumbsSchema items={[{ name: "Início", item: "/pt" }]} />
      <Navbar />

      {/* 1. HERO */}
      <section className="relative min-h-[80dvh] flex items-center px-6 md:px-12 pt-32 pb-24 bg-carbon text-crema font-manrope">
        <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
        <div className="max-w-4xl mx-auto w-full">
          <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8">
            AM Estética Dental · Puerto Madero · Buenos Aires
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-light text-crema leading-[1.0] mb-7">
            Facetas de porcelana e design de sorriso{" "}
            <span className="font-cormorant italic text-oro">em Buenos Aires</span>
          </h1>
          <p className="text-crema/68 font-manrope text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
            Antes de tocar em qualquer dente, desenhamos seu sorriso digitalmente e você aprova o resultado. Laboratório próprio, com resultados naturais em 10 a 14 dias.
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
              href="/pt/turismo-odontologico-buenos-aires"
              className="inline-flex items-center gap-2 text-crema/55 font-manrope text-sm hover:text-crema transition-colors pt-3 sm:pt-4"
            >
              Vem de outro país? →
            </Link>
          </div>
        </div>
      </section>

      {/* 2. SERVIÇOS */}
      <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10 text-crema font-manrope">
        <div className="max-w-5xl mx-auto">
          <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Tratamentos</span>
          <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
            Tudo o que resolvemos{" "}
            <span className="font-cormorant italic text-oro">em um só lugar</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICIOS.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="border border-oro/15 rounded-2xl p-6 bg-carbon hover:border-oro/35 transition-colors group"
              >
                <h3 className="text-crema font-manrope font-medium text-sm mb-2 group-hover:text-oro transition-colors">{s.nombre}</h3>
                <p className="text-crema/55 font-manrope text-xs leading-relaxed">{s.desc}</p>
                <span className="text-oro/40 group-hover:text-oro transition-colors text-sm mt-3 block">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CONFIANÇA */}
      <section className="py-24 px-6 md:px-12 text-crema font-manrope">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Por que a AM</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
              Laboratório próprio,{" "}
              <span className="font-cormorant italic text-oro">resultado em dias</span>
            </h2>
            <p className="text-crema/70 font-manrope text-base leading-relaxed mb-6">
              Controlamos cada etapa da fabricação no nosso laboratório. Por isso conseguimos concluir uma transformação completa do sorriso em uma única viagem de 10 a 14 dias, com o Dr. Ariel Merino acompanhando o caso do início ao fim.
            </p>
            <p className="text-crema/70 font-manrope text-base leading-relaxed">
              Trabalhamos com investimento em USD e financiamento próprio. A avaliação inicial define o plano e o valor exato do seu caso.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {[
              { v: RESENAS.estrellas, l: RESENAS.ptLinea },
              { v: "Forbes", l: "Destaque na Argentina" },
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

      {/* 4. FAQ */}
      <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10 text-crema font-manrope">
        <div className="max-w-3xl mx-auto">
          <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Perguntas frequentes</span>
          <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
            Tudo sobre{" "}
            <span className="font-cormorant italic text-oro">odontologia estética em Buenos Aires</span>
          </h2>
          <SeoFaq items={faqItems} />
        </div>
      </section>

      {/* 5. CONTATO */}
      <Contacto lang="pt" />
    </main>
  );
}
