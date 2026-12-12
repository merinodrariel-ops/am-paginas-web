import Link from "next/link";
import { localizedPath } from "@/lib/i18n-routes";
import type { Lang } from "./tipos";

type Tarjeta = [nombre: string, desc: string, esHref: string];

const TITULO = { en: "You may also be interested in", pt: "Você também pode se interessar", ru: "Вам также может быть интересно" };

export default function TarjetasRelacionadas({ lang, tarjetas, fondo = false }: { lang: Lang; tarjetas: Tarjeta[]; fondo?: boolean }) {
    return (
        <section className={fondo ? "py-16 px-6 md:px-12 bg-carbon-soft border-t border-oro/10" : "py-16 px-6 md:px-12"}>
            <div className="max-w-4xl mx-auto">
                <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8 text-center">{TITULO[lang]}</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {tarjetas.map(([nombre, desc, esHref]) => (
                        <Link
                            key={esHref}
                            href={localizedPath(esHref, lang)}
                            className={`border border-oro/15 rounded-2xl p-6 ${fondo ? "bg-carbon" : "bg-carbon-soft"} hover:border-oro/35 transition-colors group`}
                        >
                            <h3 className="text-crema font-manrope font-medium text-sm mb-2 group-hover:text-oro transition-colors">{nombre}</h3>
                            <p className="text-crema/55 font-manrope text-xs leading-relaxed">{desc}</p>
                            <span className="text-oro/40 group-hover:text-oro transition-colors text-sm mt-3 block">→</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
