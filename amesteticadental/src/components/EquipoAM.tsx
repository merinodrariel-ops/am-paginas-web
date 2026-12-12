import Link from "next/link";
import RetratoMiembro from "@/components/equipo/RetratoMiembro";
import { equipoAM } from "@/data/equipo";

const COPY = {
    es: {
        label: "Nuestro Equipo",
        title: "El equipo detrás de",
        accent: "cada sonrisa.",
        lead: "AM Estética Dental es un equipo multidisciplinario en Puerto Madero. Cada especialidad integrada para que cada caso tenga el resultado que merece.",
        cta: "Conocer al Equipo AM",
        href: "/equipo-am",
    },
    en: {
        label: "Our team",
        title: "The team behind",
        accent: "every smile.",
        lead: "AM Estética Dental brings together a multidisciplinary team in Puerto Madero. Our specialists work together to plan and carry out each case.",
        cta: "Meet the AM team",
        href: "/en/team",
    },
};

export default function EquipoAM({ lang = "es" }: { lang?: "es" | "en" }) {
    const t = COPY[lang];
    const team = lang === "es" ? equipoAM : equipoAM.map((member) => ({
        ...member,
        rol: member.rolEn ?? member.rol,
        alt: member.altEn ?? member.alt,
    }));
    return (
        <section id="equipo" className="py-32 px-4 bg-carbon relative z-10">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-20">
                    <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">
                        {t.label}
                    </span>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
                        <h2 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight">
                            {t.title}{" "}
                            <span className="font-cormorant italic text-oro">{t.accent}</span>
                        </h2>
                        <p className="text-crema/60 font-manrope text-lg font-light leading-relaxed">
                            {t.lead}
                        </p>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {team.map((miembro) => (
                        <div key={miembro.nombre} className="group flex flex-col items-center text-center">
                            <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-4 border border-oro/10 group-hover:border-oro/30 transition-colors duration-300">
                                <RetratoMiembro
                                    miembro={miembro}
                                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-carbon/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                            </div>
                            <h3 className="font-manrope font-light text-crema text-sm leading-snug mb-1">
                                {miembro.nombre}
                            </h3>
                            <p className="font-manrope text-[10px] uppercase tracking-[0.25em] text-oro/60">
                                {miembro.rol}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Link
                        href={t.href}
                        className="inline-flex items-center justify-center rounded-full border border-oro/25 px-6 py-3 text-sm font-medium text-oro transition-colors hover:border-oro/50 hover:bg-oro/10"
                    >
                        {t.cta}
                    </Link>
                </div>

            </div>
        </section>
    );
}
