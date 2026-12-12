import Image from "next/image";
import Link from "next/link";
import { localizedPath } from "@/lib/i18n-routes";
import type { Lang } from "./tipos";

/** Las 4 fotos exactas de /turismo-dental, con sus enlaces al caso. */
const C = "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/";
const FOTOS = [
    { src: "/images/casos/mendoza/caso-mendoza-antes-despues-carillas-porcelana-rostro-labios-dr-ariel-merino.webp", href: "/casos/20-carillas-ceramicas-tiempo-record-paciente-mendoza" },
    { src: `${C}diseno-sonrisa-plano-quebrado-carillas-ceramicas-paciente-italia-milan/diseno-sonrisa-plano-quebrado-carillas-ceramicas-antes-despues-portada-paciente-italia-milan-dr-ariel-merino-am-estetica-dental`, href: "/casos/diseno-sonrisa-plano-quebrado-carillas-ceramicas-paciente-italia-milan" },
    { src: `${C}agenesia-dental/caso-agenesia-dental-antes-despues-rostro-fondo-blanco-portada-transformacion-completa-dr-ariel-merino-am-estetica-dental`, href: "/casos/agenesia-dental-rehabilitacion-completa-implantes-24-ceramicas" },
    { src: `${C}galeria/caso-extremo-carillas-veneers-03-dr-ariel-merino-am-estetica-dental`, href: "/casos-antes-y-despues" },
];

const T = {
    en: {
        eyebrow: "Real cases",
        h2: "Results that travel ",
        acento: "from Buenos Aires to the world.",
        bajada: "International patients and patients from across Argentina who chose AM Estética Dental in Puerto Madero. Real transformations, short timelines, no filters.",
        ver: "See all clinical cases →",
        tags: ["Mendoza · 5 days", "Milan · 1 week", "Dental agenesis", "Rehabilitation"],
        alts: [
            "Patient from Mendoza: 20 ceramic veneers in 5 days, Dr. Ariel Merino, AM Estética Dental",
            "Smile design with ceramic veneers, patient from Italy, Dr. Ariel Merino, AM Estética Dental",
            "Full transformation for dental agenesis, before and after portrait on white, Dr. Ariel Merino, AM Estética Dental",
            "Extreme veneers case, Dr. Ariel Merino, AM Estética Dental",
        ],
    },
    pt: {
        eyebrow: "Casos reais",
        h2: "Resultados que viajam ",
        acento: "de Buenos Aires para o mundo.",
        bajada: "Pacientes internacionais e de outras cidades da Argentina que escolheram a AM Estética Dental em Puerto Madero. Transformações reais, em pouco tempo e sem filtros.",
        ver: "Ver todos os casos clínicos →",
        tags: ["Mendoza · 5 dias", "Milão · 1 semana", "Agenesia dentária", "Reabilitação"],
        alts: [
            "Paciente de Mendoza: 20 facetas de cerâmica em 5 dias, Dr. Ariel Merino, AM Estética Dental",
            "Design de sorriso com facetas de cerâmica, paciente da Itália, Dr. Ariel Merino, AM Estética Dental",
            "Transformação completa em agenesia dentária, antes e depois em fundo branco, Dr. Ariel Merino, AM Estética Dental",
            "Caso extremo de facetas, Dr. Ariel Merino, AM Estética Dental",
        ],
    },
};

export default function GaleriaTurismo({ lang }: { lang: Extract<Lang, "en" | "pt"> }) {
    const t = T[lang];
    return (
        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
            <div className="max-w-6xl mx-auto">
                <div className="mb-10">
                    <span className="text-oro font-manrope uppercase tracking-[0.4em] text-[10px] block mb-3">{t.eyebrow}</span>
                    <h2 className="text-2xl font-manrope font-light text-crema">
                        {t.h2}
                        <span className="font-cormorant italic text-oro">{t.acento}</span>
                    </h2>
                    <p className="text-crema/45 font-manrope text-sm mt-3 max-w-xl">{t.bajada}</p>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                    {FOTOS.map((foto, i) => (
                        <Link key={foto.src} href={lang === "en" && foto.href.startsWith("/casos/") ? foto.href.replace("/casos/", "/en/cases/") : localizedPath(foto.href, lang)} className="relative aspect-square rounded-2xl overflow-hidden border border-oro/10 group block">
                            <Image src={foto.src} alt={t.alts[i]} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-carbon/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                            <div className="absolute bottom-3 left-3 right-3">
                                <span className="inline-block bg-carbon/70 backdrop-blur-xs border border-oro/30 text-oro text-[9px] font-manrope uppercase tracking-widest px-2.5 py-0.5 rounded-full">
                                    {t.tags[i]}
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
                <div className="mt-8 text-center">
                    <Link href={localizedPath("/casos-antes-y-despues", lang)} className="inline-flex items-center gap-2 text-oro/70 hover:text-oro font-manrope text-sm transition-colors">
                        {t.ver}
                    </Link>
                </div>
            </div>
        </section>
    );
}
