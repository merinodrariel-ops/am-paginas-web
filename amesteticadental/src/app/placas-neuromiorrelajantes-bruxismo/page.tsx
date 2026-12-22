import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";

const CANONICAL = "https://www.amesteticadental.com/placas-neuromiorrelajantes-bruxismo";
const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Quisiera%20consultar%20por%20una%20placa%20neuromiorrelajante%20para%20bruxismo%20a%20medida.";

const TITLE = "Placa de descanso para bruxismo en Buenos Aires | AM";
const DESCRIPTION = "Conocé cuándo se indica una placa rígida para bruxismo, cómo se ajusta a tu mordida y qué revisar si ya usás una. AM Estética Dental, Puerto Madero.";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: CANONICAL,
        locale: "es_AR",
        type: "website",
        images: ["/images/placa-neuromiorrelajante-bruxismo-am-estetica-dental.png"],
    },
    keywords: "placas neuromiorrelajantes bruxismo, placa de bruxismo precio, placa miorrelajante puerto madero, ferula de descarga rigida buenos aires, desgaste dental por bruxismo",
};

const FAQS = [
    {
        q: "¿Para qué sirve la placa rígida si aprieto al dormir?",
        a: "La placa separa los dientes superiores de los inferiores y ayuda a protegerlos del desgaste por el contacto directo. El apretamiento puede continuar mientras la usás. Si la tensión o el dolor persisten, conviene revisar sus posibles causas en consulta.",
    },
    {
        q: "¿Cómo sé si necesito una placa?",
        a: "La tensión al despertar, los bordes dentales gastados o que alguien te escuche rechinar son motivos para consultar. Revisamos los síntomas, los dientes y la mordida para decidir si corresponde indicar una placa.",
    },
    {
        q: "¿Qué se ajusta cuando me pruebo la placa?",
        a: "Comprobamos cómo asienta sobre los dientes y dónde toca al cerrar y mover la mandíbula. Ese control permite ajustar los contactos según tu mordida.",
    },
    {
        q: "¿Qué hago si mi placa empieza a molestar o queda floja?",
        a: "Traela a un control para revisar el ajuste y el desgaste. Contanos desde cuándo lo notás y si hubo algún cambio dental reciente, como una corona. El examen permite decidir si conviene ajustar la placa o hacer una nueva.",
    },
    {
        q: "¿Cómo se limpia y guarda?",
        a: "Seguí las indicaciones de limpieza para el material de tu placa. Para la placa rígida de AM, usá agua fría y jabón neutro. Guardala limpia en su estuche ventilado y llevala a los controles.",
    },
];

const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "Placas Neuromiorrelajantes para Bruxismo — AM Estética Dental Puerto Madero",
    description: DESCRIPTION,
    url: CANONICAL,
    about: {
        "@type": "MedicalCondition",
        name: "Bruxismo",
        alternateName: ["Rechinar los dientes", "Apretamiento dental"],
    },
    mainEntity: {
        "@type": "MedicalProcedure",
        name: "Confección y Calibración de Placa Neuromiorrelajante Rígida",
        procedureType: "NonSurgicalProcedure",
    },
    author: {
        "@type": "Person",
        name: "Dr. Ariel Merino",
        jobTitle: "Especialista en Estética Dental y Rehabilitación Oral de Alta Complejidad",
        identifier: "MN 34.869",
        description: "Docente de cursos de estética y rehabilitación oral a nivel nacional e internacional (docente invitado University of Pennsylvania). Fundador y Director de AM Estética Dental en Puerto Madero y Uruguay.",
    },
    provider: {
        "@type": "Dentist",
        name: "AM Estética Dental",
        url: "https://www.amesteticadental.com",
        telephone: "+54 9 11 7021-9298",
        priceRange: "$$$$",
        address: {
            "@type": "PostalAddress",
            streetAddress: "Camila O'Gorman 412, Oficina 101",
            addressLocality: "Puerto Madero",
            addressRegion: "Ciudad Autónoma de Buenos Aires",
            addressCountry: "AR",
        },
    },
    mainEntityOfPage: {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
                "@type": "Answer",
                text: f.a,
            },
        })),
    },
};

const PILARES = [
    {
        num: "01",
        titulo: "Escaneo Digital 3D",
        desc: "Registramos la forma de tus dientes y cómo cerrás la boca para diseñar una placa a medida.",
    },
    {
        num: "02",
        titulo: "Polímero Médico Rígido",
        desc: "Confeccionamos la placa rígida a partir del registro de tu boca.",
    },
    {
        num: "03",
        titulo: "Guías de Desoclusión",
        desc: "Diseñamos las zonas de contacto de la placa para los movimientos de tu mandíbula.",
    },
    {
        num: "04",
        titulo: "Calibración en Boca",
        desc: "El Dr. Ariel Merino comprueba cómo asienta la placa y ajusta los contactos al cerrar y mover la mandíbula.",
    },
];

export default function PlacasBruxismoPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <Navbar />

            <main className="bg-carbon text-crema font-manrope min-h-screen">

                {/* ── HERO CON VIDEO CINEMATOGRÁFICO DE LA PLACA Y ESTUCHE AM ── */}
                <section className="relative px-6 md:px-12 pt-36 pb-20 max-w-6xl mx-auto">
                    <div className="absolute right-[-5%] top-[10%] w-[450px] h-[450px] rounded-full bg-oro/6 blur-[120px] pointer-events-none" />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-7">
                            <span className="text-oro uppercase tracking-[0.35em] text-xs font-semibold block mb-6">
                                Bruxismo · Puerto Madero
                            </span>
                            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-crema leading-[1.05] mb-8">
                                Placa de descanso <span className="font-cormorant italic text-oro">para bruxismo hecha a medida</span>
                            </h1>
                            <p className="text-crema/70 text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
                                Si apretás o rechinás los dientes, una placa rígida hecha a medida puede ayudar a protegerlos del desgaste. En consulta evaluamos tu mordida y ajustamos en boca los puntos de contacto de la placa.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 items-start">
                                <a
                                    href={WA}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-semibold text-sm hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter] shadow-lg shadow-oro/10"
                                >
                                    Solicitar evaluación de bruxismo por WhatsApp →
                                </a>
                                <Link
                                    href="#protocolo"
                                    className="inline-flex items-center gap-2 border border-oro/30 text-crema px-7 py-4 rounded-full font-medium text-sm hover:border-oro transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]"
                                >
                                    Ver cómo se calibra
                                </Link>
                            </div>
                        </div>

                        {/* Video de la placa en estuche de terciopelo AM */}
                        <div className="lg:col-span-5">
                            <figure className="relative aspect-[4/5] w-full max-w-[480px] mx-auto overflow-hidden rounded-[24px] border border-oro/25 bg-carbon-soft shadow-[0_20px_70px_rgba(0,0,0,0.5)]">
                                <video
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    preload="metadata"
                                    poster="/images/placa-neuromiorrelajante-bruxismo-am-estetica-dental.png"
                                    aria-label="Placa neuromiorrelajante rígida de bruxismo en estuche exclusivo de AM Estética Dental"
                                    className="absolute inset-0 h-full w-full object-cover"
                                >
                                    <source src="/videos/placa-neuromiorrelajante-bruxismo-am-animacion.mp4" type="video/mp4" />
                                </video>
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon via-transparent to-carbon/10" />
                                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 md:p-6">
                                    <span className="mb-2 inline-flex rounded-full border border-oro/30 bg-carbon/80 px-3 py-1 text-[9px] uppercase tracking-[0.28em] text-oro backdrop-blur-sm">
                                        Ingeniería Oclusal · AM Estética Dental
                                    </span>
                                    <figcaption className="text-xs leading-relaxed text-crema/70">
                                        Polímero de grado médico transparente, desoclusión guiada y estuche exclusivo grabado en oro.
                                    </figcaption>
                                </div>
                            </figure>
                        </div>
                    </div>
                </section>

                {/* ── AUTORIDAD MÉDICA CON FOTO DEL DR. MERINO ── */}
                <section className="px-6 md:px-12 py-10 border-y border-oro/10 bg-carbon/50">
                    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6 items-center justify-between">
                        <div className="flex items-center gap-6">
                            <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border border-oro/30 shrink-0">
                                <Image
                                    src="https://res.cloudinary.com/drctvgyqd/image/upload/w_300,h_300,c_fill,g_face,q_auto,f_auto/equipo/dr-ariel-merino-director-clinico-am-estetica-dental-puerto-madero"
                                    alt="Dr. Ariel Merino"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div>
                                <span className="text-oro/70 uppercase tracking-widest text-[11px] block mb-1">Criterio Oclusal y Diagnóstico</span>
                                <p className="text-crema font-medium text-lg">Dr. Ariel Merino <span className="text-xs text-oro/80 font-normal">MN 34.869</span></p>
                                <p className="text-crema/60 text-xs sm:text-sm mt-1 max-w-2xl">
                                    Especialista en Estética Dental y Rehabilitación Oral de Alta Complejidad. Docente de cursos a nivel nacional e internacional (docente invitado University of Pennsylvania). Fundador y Director de AM Estética Dental en Puerto Madero y Uruguay.
                                </p>
                            </div>
                        </div>
                        <div className="shrink-0">
                            <span className="inline-block border border-oro/25 text-oro text-xs px-4 py-2 rounded-full uppercase tracking-wider font-semibold">
                                Calibración milimétrica en sillón
                            </span>
                        </div>
                    </div>
                </section>

                {/* ── INDICACIÓN DE LA PLACA ── */}
                <section className="px-6 md:px-12 py-20 bg-carbon/70 border-t border-oro/10">
                    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                        <div className="md:col-span-6">
                            <span className="text-oro uppercase tracking-[0.3em] text-xs block mb-3">Evaluación clínica</span>
                            <h2 className="text-3xl md:text-4xl font-light text-crema mb-6 leading-tight">
                                ¿Cuándo se indica una placa para bruxismo?
                            </h2>
                            <div className="space-y-4 text-crema/70 text-sm md:text-base leading-relaxed font-light">
                                <p>La tensión al despertar, los bordes dentales gastados o que alguien te escuche rechinar son motivos para consultar. Revisamos los síntomas, los dientes y la mordida para decidir si corresponde indicar una placa.</p>
                                <p>Una placa rígida hecha a medida puede ayudar a proteger tus dientes del desgaste por el contacto directo.</p>
                            </div>
                        </div>

                        {/* Fotografía de impacto del estuche y la placa rígida */}
                        <div className="md:col-span-6">
                            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-oro/20 bg-carbon-soft shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                                <Image
                                    src="/images/placa-neuromiorrelajante-bruxismo-am-estetica-dental.png"
                                    alt="Placa neuromiorrelajante rígida de precisión AM Estética Dental"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute bottom-4 left-4 right-4">
                                    <span className="inline-flex items-center border border-oro/30 bg-carbon/85 backdrop-blur-sm rounded-full px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-oro">
                                        Material Rígido Cristalino · Desoclusión Guiada
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── LOS 4 PILARES DEL PROTOCOLO DE ALTA PRECISIÓN ── */}
                <section id="protocolo" className="px-6 md:px-12 py-20 max-w-6xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="text-oro uppercase tracking-[0.3em] text-xs block mb-3">Protocolo Clínico</span>
                        <h2 className="text-3xl md:text-4xl font-light text-crema">
                            Del escaneo digital al ajuste de la mordida
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {PILARES.map((p) => (
                            <div key={p.num} className="border border-oro/15 rounded-2xl p-7 bg-carbon/40 hover:border-oro/40 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">
                                <span className="text-oro font-cormorant italic text-3xl block mb-4">{p.num}</span>
                                <h3 className="text-crema text-lg font-medium mb-3">{p.titulo}</h3>
                                <p className="text-crema/65 text-sm leading-relaxed font-light">{p.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── CASOS DE DESGASTE POR BRUXISMO RESUELTOS EN AM ── */}
                <section className="px-6 md:px-12 py-20 max-w-6xl mx-auto border-t border-oro/10">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="text-oro uppercase tracking-[0.3em] text-xs block mb-3">Consecuencias del Bruxismo</span>
                        <h2 className="text-3xl md:text-4xl font-light text-crema">
                            Cuando el bruxismo ya gastó tus dientes: <span className="font-cormorant italic text-oro">recuperación estética y funcional.</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-oro/20 bg-carbon-soft">
                            <Image
                                src="https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/rehabilitacion-completa-sonrisa/carillas-coronas-arcada-superior-antes-despues-intraoral-rehabilitacion-dr-ariel-merino-am-estetica-dental-puerto-madero-buenos-aires.png"
                                alt="Restauración de desgaste severo por bruxismo con carillas cerámicas — AM Estética Dental"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="space-y-6 text-crema/70 font-light text-sm md:text-base leading-relaxed">
                            <p>
                                El esmalte perdido por desgaste no se regenera. Cuando el desgaste cambia la forma de los dientes o afecta la mordida, evaluamos si hace falta restaurarlos.
                            </p>
                            <p>
                                Si está indicada una restauración, el plan puede incluir una placa personalizada para ayudar a proteger los dientes y las restauraciones.
                            </p>
                            <div>
                                <Link
                                    href="/bruxismo-desgaste-dental-carillas-ceramicas"
                                    className="inline-flex items-center gap-2 text-oro hover:text-oro/80 text-sm font-semibold transition-colors"
                                >
                                    Conocé cómo rehabilitamos el desgaste por bruxismo con carillas →
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="px-6 py-16 max-w-3xl mx-auto">
                    <h2 className="text-2xl font-light text-crema mb-4">Cómo cuidar la placa y cuándo revisarla</h2>
                    <p className="text-crema/70 leading-relaxed">Seguí las indicaciones de limpieza para el material de tu placa. Para la placa rígida de AM, usá agua fría y jabón neutro. Guardala limpia en su estuche ventilado y llevala a los controles. Si empieza a molestar o queda floja, traela a un control para revisar el ajuste.</p>
                </section>

                {/* ── FAQ ESTRUCTURADA GEO ── */}
                <section className="px-6 md:px-12 py-20 bg-carbon/70 border-t border-oro/10">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-14">
                            <span className="text-oro uppercase tracking-[0.3em] text-xs block mb-3">Preguntas Frecuentes</span>
                            <h2 className="text-3xl md:text-4xl font-light text-crema">
                                Preguntas frecuentes sobre la placa de descanso
                            </h2>
                        </div>

                        <div className="space-y-4">
                            {FAQS.map(({ q, a }) => (
                                <details key={q} className="border border-oro/15 rounded-2xl group bg-carbon/30">
                                    <summary className="px-6 py-5 cursor-pointer text-crema font-medium list-none flex items-center justify-between gap-4">
                                        <span className="text-base md:text-lg font-light">{q}</span>
                                        <span className="text-oro text-2xl shrink-0 group-open:rotate-45 transition-transform font-light">+</span>
                                    </summary>
                                    <div className="px-6 pb-6 text-crema/70 text-sm md:text-base font-light leading-relaxed border-t border-oro/10 pt-4">
                                        {a}
                                    </div>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── CTA FINAL ── */}
                <section className="px-6 md:px-12 py-24 max-w-4xl mx-auto text-center">
                    <span className="text-oro uppercase tracking-[0.35em] text-xs block mb-4">Puerto Madero · Buenos Aires</span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-crema mb-6 leading-tight">
                        Consultá por bruxismo y desgaste dental
                    </h2>
                    <p className="text-crema/65 text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto mb-10">
                        Evaluación clínica y escaneo digital en Camila O&apos;Gorman 412, Oficina 101, Puerto Madero.
                    </p>
                    <a
                        href={WA}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-oro text-carbon px-9 py-4 rounded-full font-semibold text-sm hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter] shadow-xl shadow-oro/10"
                    >
                        Agendar consulta de bruxismo por WhatsApp →
                    </a>
                </section>

            </main>
        </>
    );
}
