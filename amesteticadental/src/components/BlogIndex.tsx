import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Contacto from "@/components/Contacto";
import { ARTICULOS, ARTICLE_COPY_EN } from "@/data/blog-index";
import { localizedPath } from "@/lib/i18n-routes";

const COPY = {
    es: {
        first: "Todo sobre",
        accent: "estética dental",
        lead: "Artículos del Dr. Ariel Merino sobre carillas, diseño de sonrisa y odontología estética. Sin términos técnicos innecesarios — todo lo que necesitás saber para tomar una decisión informada.",
        read: "Leer artículo →",
        spanish: "Leer en español →",
        readingTime: "de lectura",
    },
    en: {
        first: "All about",
        accent: "cosmetic dentistry",
        lead: "Articles by Dr. Ariel Merino on veneers, smile design and cosmetic dentistry, in plain language to help you make an informed decision.",
        read: "Read article →",
        spanish: "Read in Spanish →",
        readingTime: "read",
    },
};

export default function BlogIndex({ lang }: { lang: "es" | "en" }) {
    const t = COPY[lang];

    const articles = ARTICULOS.map((article) => {
        const esPath = `/blog/${article.slug}`;
        const href = localizedPath(esPath, lang);
        return {
            ...article,
            ...(lang === "en" ? ARTICLE_COPY_EN[article.slug] : undefined),
            href,
            inSpanish: lang === "en" && href === esPath,
        };
    });

    return (
        <>
            <Navbar />
            <main className="bg-carbon text-crema font-manrope min-h-screen overflow-hidden" lang={lang}>

                {/* ── HERO ── */}
                <section className="relative pt-40 2xl:pt-48 pb-20 px-6 md:px-12">
                    <div className="absolute right-[-5%] top-[20%] w-[500px] h-[400px] rounded-full bg-oro/5 blur-[130px] pointer-events-none" />
                    <div className="max-w-4xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">
                            Blog · AM Estética Dental
                        </span>
                        <h1 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
                            {t.first}{" "}
                            <span className="font-cormorant italic text-oro">{t.accent}</span>
                        </h1>
                        <p className="text-crema/60 font-manrope text-lg font-light max-w-2xl">
                            {t.lead}
                        </p>
                    </div>
                </section>

                {/* ── ARTÍCULOS ── */}
                <section className="py-12 px-6 md:px-12 pb-32">
                    <div className="max-w-4xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {articles.map((art) => (
                                <Link
                                    key={art.slug}
                                    href={art.href}
                                    hrefLang={art.inSpanish ? "es" : lang}
                                    className="overflow-hidden border border-oro/15 rounded-2xl bg-carbon-soft hover:border-oro/35 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter] group"
                                >
                                    <div className="relative aspect-[16/9] overflow-hidden">
                                        <Image
                                            src={art.imagen}
                                            alt={art.alt}
                                            fill
                                            sizes="(max-width: 768px) 92vw, 420px"
                                            className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-carbon-soft via-carbon/10 to-transparent" />
                                    </div>
                                    <div className="p-7">
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="inline-block border border-oro/20 rounded-full px-3 py-1 font-manrope text-[9px] uppercase tracking-[0.25em] text-oro/70">
                                            {art.categoria}
                                        </span>
                                        <span className="text-crema/30 font-manrope text-xs">{art.lectura} {t.readingTime}</span>
                                    </div>
                                    <h2 className="text-crema font-manrope font-medium text-base leading-snug mb-3 group-hover:text-oro transition-colors">
                                        {art.titulo}
                                    </h2>
                                    <p className="text-crema/55 font-manrope text-sm leading-relaxed mb-5">
                                        {art.descripcion}
                                    </p>
                                    <span className="text-oro/40 group-hover:text-oro transition-colors text-sm">{art.inSpanish ? t.spanish : t.read}</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {lang === "en" && <Contacto lang="en" />}
            </main>
        </>
    );
}
