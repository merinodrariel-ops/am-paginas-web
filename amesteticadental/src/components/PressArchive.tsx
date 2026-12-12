import Link from "next/link";
import { ENTREVISTA_LA_NACION, NOTAS_POR_FECHA, TOTAL_NOTAS } from "@/lib/prensa";
import { HOME_PRESS_TRANSLATIONS } from "@/lib/home-press-translations";

const COPY = {
  es: {
    title: "Archivo de",
    accent: "apariciones",
    description: "publicaciones en medios nacionales, entre columnas firmadas por el Dr. Merino y notas donde fue consultado como fuente especializada. Cada una enlaza a la nota original.",
    guideLead: "A partir de la entrevista en La Nación:",
    guide: "Guía de salud bucal y longevidad",
    locale: "es-AR",
    republished: "Replicada en",
    byline: "Firmada por el Dr.",
    expert: "Experto consultado",
    translation: "",
  },
  en: {
    title: "Press",
    accent: "archive",
    description: "appearances in Argentine media, including articles by Dr. Merino and interviews where he was consulted as a specialist. Links open the original articles in Spanish.",
    guideLead: "Following the interview in La Nación:",
    guide: "Oral health and longevity guide (in Spanish)",
    locale: "en-US",
    republished: "Republished by",
    byline: "By Dr. Merino",
    expert: "Expert source",
    translation: "(translated from Spanish)",
  },
};

const ARCHIVE_COPY_EN: Record<string, { titular: string; extracto: string; cita?: string }> = {
  "lanacion-salud-bucal-longevidad": {
    titular: "Dentist Ariel Merino on how oral health can affect other organs",
    extracto: "Dr. Merino spoke about the links between oral health and general well-being and shared ten tips for prevention.",
    cita: "What happens in the mouth does not stay there",
  },
  "parati-guia-alimentaria": {
    titular: "What we eat and oral health: what the new U.S. dietary guidelines change",
    extracto: "Para Ti asked Dr. Merino about the shift from restorative to preventive dentistry.",
    cita: "For a long time, dentistry addressed the consequences, but not always the cause",
  },
  "ohlala-longevidad": {
    titular: "An expert’s ten tips for taking care of your oral health and living longer",
    extracto: "Somos Ohlalá consulted Dr. Ariel Merino, a dentist specializing in cosmetic dentistry.",
  },
  "parati-longevidad": {
    titular: "Oral health and longevity: why a healthy smile may help you live longer",
    extracto: "Dr. Merino discussed how bacteria from diseased gums can travel through the bloodstream.",
  },
  "lanacion-bruxismo-ejercicios": {
    titular: "Five simple exercises for bruxism, or unconscious teeth grinding",
    extracto: "La Nación consulted Dr. Merino on the clinical approach to bruxism.",
  },
  "infobae-pasta-cabellos": {
    titular: "Scientists develop a toothpaste made from hair that might help repair teeth",
    extracto: "Infobae consulted Dr. Ariel Merino as a specialist.",
  },
  "parati-ayuno": {
    titular: "Intermittent fasting and the appearance of teeth and the mouth",
    extracto: "Dr. Merino explains how longer gaps between meals give saliva time to do its work.",
  },
  "lanacion-regeneracion": {
    titular: "Japanese researchers advance a treatment that might regrow teeth",
    extracto: "La Nación consulted Dr. Merino on an experimental Japanese drug that blocks the USAG-1 gene.",
    cita: "All indications suggest the drug will be similar to a vaccine administered intravenously",
  },
  "odontoespacio-perfil": {
    titular: "Author profile: Dr. Ariel Merino",
    extracto: "A profile on the professional dentistry portal, with links to Dr. Merino’s bylined technical articles.",
  },
};

export default function PressArchive({ lang }: { lang: "es" | "en" }) {
  const t = COPY[lang];
  const notes = NOTAS_POR_FECHA.map((note) => {
    const translated = lang === "en"
      ? ARCHIVE_COPY_EN[note.id] ?? HOME_PRESS_TRANSLATIONS.en[note.id]
      : undefined;
    return {
      ...note,
      ...translated,
      quoteLang: translated?.cita ? "en" : "es",
    };
  });

  return (
        <section className="py-20 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <div className="mb-10">
              <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-3">
                {t.title} <span className="font-cormorant italic text-oro">{t.accent}</span>
              </h2>
              <p className="text-crema/50 text-sm leading-relaxed max-w-2xl">
                {TOTAL_NOTAS} {t.description}
              </p>
              <p className="mt-3 text-sm text-crema/65">
                {t.guideLead}{" "}
                <Link href="/salud-bucal-y-longevidad" hrefLang="es" className="text-oro underline underline-offset-4">
                  {t.guide}
                </Link>.
              </p>
            </div>

            <div className="space-y-3">
              {notes.map((nota) => (
                <a
                  key={nota.id}
                  id={nota.id}
                  href={nota.href}
                  hrefLang="es"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-2 rounded-xl border border-oro/12 bg-carbon p-5 transition-colors hover:border-oro/30 sm:flex-row sm:items-start sm:gap-5"
                >
                  <div className="flex-none sm:w-40">
                    <span className="block font-manrope text-[11px] font-semibold text-oro/70">{nota.medio}</span>
                    <time dateTime={nota.fecha} className="font-manrope text-[10px] text-crema/45">
                      {new Intl.DateTimeFormat(t.locale, {
                        ...(nota.id === ENTREVISTA_LA_NACION.id ? { day: "numeric" } : {}),
                        month: "long",
                        year: "numeric",
                        timeZone: "UTC",
                      }).format(new Date(nota.fecha))}
                    </time>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-manrope text-sm font-medium leading-snug text-crema/85 transition-colors group-hover:text-crema">
                      {nota.titular}
                    </h3>
                    {nota.cita ? (
                      <p className="mt-2 border-l-2 border-oro/25 pl-3 font-cormorant text-base italic leading-snug text-crema/60">
                        <span lang={nota.quoteLang}>&ldquo;{nota.cita}&rdquo;</span>
                        {nota.quoteLang === "en" && <span className="ml-2 text-xs not-italic">{t.translation}</span>}
                      </p>
                    ) : null}
                    {(!nota.cita || nota.id === ENTREVISTA_LA_NACION.id) && (
                      <p className="mt-1 font-manrope text-xs leading-relaxed text-crema/50">{nota.extracto}</p>
                    )}
                    {nota.replicadaEn?.length ? (
                      <p className="mt-2 font-manrope text-[10px] text-crema/25">
                        {t.republished} {nota.replicadaEn.map((r) => r.medio).join(", ")}
                      </p>
                    ) : null}
                  </div>
                  <span className={`flex-none self-start rounded-full px-2 py-0.5 font-manrope text-[9px] uppercase tracking-widest ${
                    nota.rol === "autor"
                      ? "border border-oro/20 bg-oro/12 text-oro/80"
                      : "border border-oro/10 text-crema/30"
                  }`}>
                    {nota.rol === "autor" ? t.byline : t.expert}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
  );
}
