import Link from "next/link";
import Hero from "./Hero";
import Casos from "./Casos";
import DrMerino from "./DrMerino";
import Testimonios from "./Testimonios";
import Clinica from "./Clinica";
import Features from "./Features";
import Tratamientos from "./Tratamientos";
import Autoridad from "./Autoridad";
import PorQueAM from "./PorQueAM";
import Internacional from "./Internacional";
import Prensa from "./Prensa";
import ClientesVIP from "./ClientesVIP";
import FinanciacionTeaser from "./FinanciacionTeaser";
import FAQ from "./FAQ";
import Contacto from "./Contacto";
import Navbar from "./Navbar";
import BreadcrumbsSchema from "./seo/BreadcrumbsSchema";
import { generateFaqSchema } from "@/data/faq";
import { localizedPath, type SiteLocale } from "@/lib/i18n-routes";

const PRESS_LABEL = {
  es: "Visto en La Nación, Forbes Argentina, Ámbito e Infobae",
  en: "Featured in La Nación, Forbes Argentina, Ámbito and Infobae",
  pt: "Na imprensa: La Nación, Forbes Argentina, Ámbito e Infobae",
  ru: "Публикации в La Nación, Forbes Argentina, Ámbito и Infobae",
};
const HOME_LABEL = { es: "Inicio", en: "Home", pt: "Início", ru: "Главная" };
const CONTENT_LANG = { es: "es-AR", en: "en", pt: "pt-BR", ru: "ru" };

export default function HomePage({
  lang,
  dentistSchema,
}: {
  lang: SiteLocale;
  dentistSchema?: object;
}) {
  const schemas = [generateFaqSchema(lang), dentistSchema].filter(Boolean);

  return (
    <main className="flex min-h-screen flex-col" lang={CONTENT_LANG[lang]}>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}
      <BreadcrumbsSchema items={[{ name: HOME_LABEL[lang], item: localizedPath("/", lang) }]} />
      <Navbar />
      <Hero lang={lang} />
      <div className="border-y border-oro/15 bg-carbon-soft px-6 py-4 text-center font-manrope text-sm text-crema/80">
        <Link href={localizedPath("/prensa", lang)} className="underline decoration-oro/50 underline-offset-4 hover:text-crema">
          {PRESS_LABEL[lang]}
        </Link>
      </div>
      <Casos lang={lang} />
      <DrMerino lang={lang} />
      <Testimonios lang={lang} />
      <Clinica lang={lang} />
      <Features lang={lang} />
      <Tratamientos lang={lang} />
      <Autoridad lang={lang} />
      <PorQueAM lang={lang} />
      <Internacional lang={lang} />
      <Prensa lang={lang} />
      <ClientesVIP lang={lang} />
      <FinanciacionTeaser lang={lang} />
      <FAQ lang={lang} />
      <Contacto lang={lang} />
    </main>
  );
}
