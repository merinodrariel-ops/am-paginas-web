import { notasPorTema } from "@/lib/prensa";
import { HOME_PRESS_TRANSLATIONS } from "@/lib/home-press-translations";
import type { SiteLocale } from "@/lib/i18n-routes";

const PRESS_LABELS = {
    es: { locale: "es-AR", eyebrow: "En los medios", heading: "Los medios consultan al Dr. Merino sobre esto", author: "columna firmada por el Dr. Merino", consulted: "Dr. Merino, consultado", read: "leer →", translated: "" },
    en: { locale: "en-US", eyebrow: "In the media", heading: "Dr. Merino in the press", author: "column by Dr. Merino", consulted: "Dr. Merino quoted", read: "read in Spanish →", translated: "Translated from Spanish" },
    pt: { locale: "pt-BR", eyebrow: "Na imprensa", heading: "Dr. Merino na imprensa", author: "coluna do Dr. Merino", consulted: "entrevista com o Dr. Merino", read: "ler em espanhol →", translated: "Traduzido do espanhol" },
    ru: { locale: "ru-RU", eyebrow: "В СМИ", heading: "Доктор Мерино в прессе", author: "колонка доктора Мерино", consulted: "комментарий доктора Мерино", read: "читать на испанском →", translated: "Перевод с испанского" },
};

/**
 * Las notas de prensa de UN tema, para colgar dentro de la página de ese tema.
 *
 * Por qué existe: las 15 apariciones vivían todas juntas en /prensa, que es la
 * página que menos visitas tiene del sitio. Alguien que está leyendo la página
 * de precio de bruxismo y duda si el tratamiento es serio no va a ir a buscar
 * el archivo de prensa: la prueba tiene que estar ahí, en el momento de la
 * duda. Que La Nación e Infobae hayan llamado al Dr. Merino para hablar de
 * bruxismo dice más que cualquier adjetivo que podamos escribir nosotros.
 *
 * Muestra la frase textual cuando existe, y el resumen cuando no. Nunca
 * aproxima una cita.
 */
export default function PrensaTema({
    tema,
    titulo,
    bajada,
    limite = 3,
    lang = "es",
}: {
    tema: string;
    titulo?: string;
    bajada?: string;
    limite?: number;
    lang?: SiteLocale;
}) {
    const copy = PRESS_LABELS[lang];
    const notas = notasPorTema(tema, limite);
    if (notas.length === 0) return null;

    return (
        <section className="rounded-2xl border border-oro/15 bg-carbon-soft p-7 md:p-8">
            <span className="mb-4 block font-manrope text-[10px] uppercase tracking-[0.3em] text-oro/70">
                {copy.eyebrow}
            </span>
            <h2 className="mb-2 font-manrope text-xl font-light leading-snug text-crema md:text-2xl">
                {titulo ?? copy.heading}
            </h2>
            {bajada ? (
                <p className="mb-6 max-w-2xl font-manrope text-sm leading-relaxed text-crema/50">{bajada}</p>
            ) : (
                <div className="mb-6" />
            )}

            <ul className="space-y-4">
                {notas.map((nota) => {
                    const translation = lang === "es" ? undefined : HOME_PRESS_TRANSLATIONS[lang][nota.id];
                    const renderedQuote = translation?.cita ?? nota.cita;
                    return (
                        <li key={nota.id}>
                            <a
                                href={nota.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group block border-l-2 border-oro/25 pl-4 transition-colors hover:border-oro/60"
                            >
                                {renderedQuote ? (
                                    <p className="font-cormorant text-lg italic leading-snug text-crema/85 md:text-xl">
                                        <span lang={translation?.cita ? lang : "es"}>&ldquo;{renderedQuote}&rdquo;</span>
                                        {translation?.cita && <span className="ml-2 text-xs not-italic">{copy.translated}</span>}
                                    </p>
                                ) : (
                                    <p lang={translation ? lang : "es"} className="font-manrope text-sm leading-relaxed text-crema/70">
                                        {translation?.titular ?? nota.titular}
                                    </p>
                                )}
                                <p className="mt-1.5 font-manrope text-[11px] text-crema/40">
                                    <span className="text-oro/70">{nota.medio}</span>
                                    {" · "}
                                    {new Date(nota.fecha + "T12:00:00").toLocaleDateString(copy.locale, {
                                        month: "long",
                                        year: "numeric",
                                    })}
                                    {" · "}
                                    {nota.rol === "autor" ? copy.author : copy.consulted}
                                    <span className="ml-2 text-oro/40 transition-colors group-hover:text-oro">{copy.read}</span>
                                </p>
                            </a>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}
