"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { flushSync } from "react-dom";

// Sección de tecnología — reemplaza los widgets del template base
// Diseño editorial limpio con la estética del proyecto Stitch

const tecnologias = [
    {
        numero: "01",
        titulo: "Escáner Intraoral Digital",
        descripcion: "Sin pasta. Sin moldes. Sin ansiedad. Capturamos la geometría de tu boca con precisión de 10 micrones en menos de 3 minutos.",
        detalle: "iTero Element 5D — el mismo escáner que usan las mejores clínicas de Nueva York y Madrid.",
    },
    {
        numero: "02",
        titulo: "Diseño de Sonrisa 3D",
        descripcion: "Tu nueva sonrisa existe en pantalla antes de que toquemos un solo diente. La ves, la aprobás, la ajustamos. Después la ejecutamos.",
        detalle: "Software DSD — Digital Smile Design. El estándar internacional de la odontología estética de autor.",
    },
    {
        numero: "03",
        titulo: "Laboratorio CAD/CAM",
        descripcion: "Las carillas y coronas se diseñan digitalmente y se fabrican con máquinas de fresado de precisión. El técnico puede ajustar la forma y el color durante la prueba.",
        detalle: "Materiales e.max y Vita Suprinity — los cerámicos de alta resistencia que usan los mejores laboratorios del mundo.",
    },
    {
        numero: "04",
        titulo: "Protocolo Fotográfico Clínico",
        descripcion: "Cada caso se documenta con fotografía clínica profesional antes, durante y después. Es la base de los resultados firmados @drarielmerino.",
        detalle: "Registros que permiten análisis biomecánico y justifican cada decisión clínica.",
    },
];

const tecnologiasEn = [
    {
        numero: "01",
        titulo: "Digital Intraoral Scanner",
        descripcion: "No paste. No moulds. No anxiety. We capture the geometry of your mouth with 10-micron precision in under 3 minutes.",
        detalle: "iTero Element 5D — the same scanner used by leading clinics in New York and Madrid.",
    },
    {
        numero: "02",
        titulo: "3D Smile Design",
        descripcion: "Your new smile exists on screen before we touch a single tooth. You see it, you approve it, we adjust it. Only then do we execute it.",
        detalle: "DSD software — Digital Smile Design. The international standard of author-led cosmetic dentistry.",
    },
    {
        numero: "03",
        titulo: "In-House CAD/CAM Laboratory",
        descripcion: "Veneers and crowns are designed digitally and milled on precision machines, in our own lab. Our technician can refine the shape and shade during your fitting.",
        detalle: "e.max and Vita Suprinity — the high-strength ceramics used by the best laboratories in the world.",
    },
    {
        numero: "04",
        titulo: "Clinical Photography Protocol",
        descripcion: "Every case is documented with professional clinical photography before, during and after. It is the basis of the results signed @drarielmerino.",
        detalle: "Records that enable biomechanical analysis and justify every clinical decision.",
    },
];

const UI = {
    es: {
        eyebrow: "Tiempos optimizados",
        h2a: "Laboratorio",
        h2b: "propio",
        benefit: "Resultados en días, no en meses",
        lead: "Diseñamos, fabricamos y ajustamos tus carillas en la clínica. Así podemos acortar la espera entre la prueba y la colocación. El plazo depende de cada caso.",
        lab: "Laboratorio de AM Estética Dental, fresadoras y horno de cerámica",
        tour: "Recorrido por AM Estética Dental en Puerto Madero",
        watch: "Ver recorrido completo con música · 34 s",
        back: "Volver al laboratorio · 9 s",
        cta: "Consultar por WhatsApp",
        wa: "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Quiero%20conocer%20m%C3%A1s%20sobre%20la%20tecnolog%C3%ADa%20de%20AM%20Est%C3%A9tica%20Dental.",
        secondary: "Ver Clínica y Tecnología",
        secondaryHref: "/clinica",
    },
    en: {
        eyebrow: "Shorter timelines",
        h2a: "In-house",
        h2b: "laboratory",
        benefit: "Results in days, not months",
        lead: "We design, make and adjust your veneers here at the clinic. This can shorten the wait between your fitting and final placement. Timing depends on your individual case.",
        lab: "Inside the AM Estética Dental lab, milling machines and ceramic furnace",
        tour: "Tour of AM Estética Dental in Puerto Madero",
        watch: "Watch the full tour with music · 34 s",
        back: "Back to the lab · 9 s",
        cta: "Ask on WhatsApp",
        wa: "https://api.whatsapp.com/send?phone=5491170219298&text=Hi!%20I'd%20like%20to%20know%20more%20about%20the%20technology%20at%20AM%20Est%C3%A9tica%20Dental.",
        secondary: "See the Clinic & Technology",
        secondaryHref: "/en/clinic",
    },
} as const;

const media = "https://res.cloudinary.com/drctvgyqd/video/upload";
const tour = "v1797298192/clinica/recorrido-am-estetica-dental-puerto-madero-oficina-101-chill";
const previewUrl = `${media}/so_22.5,eo_31.45,q_auto:eco,vc_h264/${tour}.mp4`;
const tourUrl = `${media}/q_auto:eco,vc_h264/${tour}.mp4`;

function LabVideo({ ui }: { ui: (typeof UI)[keyof typeof UI] }) {
    const ref = useRef<HTMLVideoElement>(null);
    const [full, setFull] = useState(false);

    useEffect(() => {
        const video = ref.current;
        if (!video || !("IntersectionObserver" in window)) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) video.pause();
            else if (entry.intersectionRatio >= 0.35 && !reduced.matches && video.loop && video.muted) {
                void video.play().catch(() => {});
            }
        }, { threshold: [0, 0.35] });
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    function switchVideo() {
        const video = ref.current;
        if (!video) return;
        // Switch the source before play(), within the same user gesture.
        flushSync(() => setFull(!full));
        video.muted = full;
        video.scrollIntoView({ block: "center", behavior: "instant" });
        void video.play().catch(() => {});
    }

    return (
        <div className="mx-auto w-full max-w-[min(100%,37svh)] lg:sticky lg:top-28 lg:col-span-2">
            <video
                ref={ref}
                className="block aspect-[9/16] w-full rounded-2xl border border-oro/20 bg-black object-cover"
                aria-label={full ? ui.tour : ui.lab}
                poster={`${media}/so_24,w_720,q_auto,f_jpg/${tour}.jpg`}
                src={full ? tourUrl : previewUrl}
                width={720}
                height={1280}
                controls
                playsInline
                muted={!full}
                loop={!full}
                preload="none"
            />
            <button
                type="button"
                onClick={switchVideo}
                className="mt-3 min-h-12 w-full cursor-pointer rounded-full border border-oro/40 px-3 py-3 font-manrope text-sm text-oro transition-colors hover:bg-oro/10 focus-visible:outline-oro"
            >
                {full ? ui.back : ui.watch}
            </button>
        </div>
    );
}

export default function Features({ lang = "es" }: { lang?: "es" | "en" }) {
    const ui = UI[lang];
    const items = lang === "en" ? tecnologiasEn : tecnologias;
    return (
        <section id="tecnologia" className="scroll-mt-20 py-16 md:py-28 px-4 bg-carbon relative z-10">

            {/* Glow sutil */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[600px] h-[600px] rounded-full bg-oro/3 blur-[140px]" />
            </div>

            <div className="max-w-6xl mx-auto relative">

                {/* Header */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-12 items-center mb-9 md:mb-14">
                    <div>
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">
                            {ui.eyebrow}
                        </span>
                        <h2 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight">
                            {ui.h2a}{" "}
                            <span className="font-cormorant italic text-oro">{ui.h2b}</span>
                        </h2>
                    </div>
                    <div>
                        <p className="mb-3 text-balance font-cormorant text-3xl leading-tight text-crema md:text-4xl">{ui.benefit}</p>
                        <p className="font-manrope text-base font-light leading-relaxed text-crema-muted">{ui.lead}</p>
                    </div>
                </div>

                {/* Visual + lista de tecnologías */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">

                    <LabVideo ui={ui} />

                    {/* Lista de tecnologías */}
                    <div className="lg:col-span-3 border border-oro/10 rounded-2xl overflow-hidden divide-y divide-oro/10">
                        {items.map((t) => (
                            <div
                                key={t.numero}
                                className="bg-carbon p-8 hover:bg-carbon-soft transition-colors group"
                            >
                                <div className="flex items-start gap-6">
                                    <span className="text-oro/30 font-manrope font-light text-3xl leading-none flex-none group-hover:text-oro/50 transition-colors">
                                        {t.numero}
                                    </span>
                                    <div>
                                        <h3 className="text-crema font-manrope font-medium text-lg mb-3 leading-snug">
                                            {t.titulo}
                                        </h3>
                                        <p className="text-crema/70 font-manrope text-sm leading-relaxed mb-4">
                                            {t.descripcion}
                                        </p>
                                        <p className="text-oro/60 font-manrope text-xs leading-relaxed italic border-l border-oro/20 pl-3">
                                            {t.detalle}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        href={ui.wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro/90 transition-colors shadow-lg hover:shadow-oro/10"
                    >
                        {ui.cta}
                        <span>→</span>
                    </a>
                    <Link
                        href={ui.secondaryHref}
                        className="inline-flex items-center justify-center gap-2 border border-crema/25 text-crema px-8 py-4 rounded-full font-manrope font-medium text-sm hover:bg-crema/5 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]"
                    >
                        {ui.secondary}
                    </Link>
                </div>

            </div>
        </section>
    );
}
