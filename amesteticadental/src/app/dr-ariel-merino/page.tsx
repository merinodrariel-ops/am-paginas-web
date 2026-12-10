import MencionLaNacion from "@/components/MencionLaNacion";
import { CLINICA_REF } from "@/lib/equipo-schema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { hreflangFor } from "@/lib/i18n-routes";
import Prensa from "@/components/Prensa";
import EquipoAM from "@/components/EquipoAM";
import { ANIOS_TRAYECTORIA, ANIOS_LABEL, ANIO_TITULO } from "@/lib/trayectoria";
import { SAME_AS_DR } from "@/lib/entidad";
import { ENTREVISTA_LA_NACION, notaPrensaSchema } from "@/lib/prensa";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    // El título se mantiene por debajo de 60 caracteres: Bing lo trunca (ver commit 1872b6a).
    title: `Dr. Ariel Merino | Odontólogo Estético · ${ANIOS_TRAYECTORIA} Años`,
    description:
        `${ANIOS_TRAYECTORIA} años dedicados casi exclusivamente a la estética dental. Fundador de AM Estética Dental: formación, criterio clínico y casos documentados.`,
    alternates: {
        canonical: "https://www.amesteticadental.com/dr-ariel-merino",
    languages: hreflangFor("/dr-ariel-merino"),
    },
    openGraph: {
        title: "Dr. Ariel Merino | Odontólogo Estético en Puerto Madero",
        description:
            "Perfil profesional del Dr. Ariel Merino: carillas de porcelana, diseño de sonrisa y odontología estética premium en Buenos Aires.",
        url: "https://www.amesteticadental.com/dr-ariel-merino",
        locale: "es_AR",
        type: "profile",
    },
};

const WA_LINK =
    "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Quiero%20agendar%20una%20consulta%20con%20el%20Dr.%20Ariel%20Merino.";
const EXPODENT_VIDEO_URL = "https://youtu.be/4tH0A3Qoj4A";
const EXPODENT_VIDEO_EMBED_URL = "https://www.youtube-nocookie.com/embed/4tH0A3Qoj4A";

// La conferencia de Expodent es la credencial de autoridad más fuerte de esta
// página —un congreso del sector, en La Rural— y hasta ahora existía sólo como
// texto y un iframe: ni Google ni los motores de IA tenían de dónde agarrarla.
// Declararla como VideoObject habilita la miniatura en resultados y le da al
// grafo una prueba verificable de que el Dr. diserta en congresos.
//
// Los datos salen de la ficha real del video, no de la descripción de la página:
// `name` es el título tal como está publicado en YouTube (el del iframe es más
// descriptivo del contenido, pero el schema tiene que coincidir con el video).
const EXPODENT_VIDEO = {
    id: "4tH0A3Qoj4A",
    titulo: "IA en Odontología: Cómo Transformar Sonrisas y Vidas en Minutos",
    descripcion:
        "Conferencia del Dr. Ariel Merino en Expodent Buenos Aires, en La Rural: inteligencia artificial, planificación digital y tecnología 3D aplicadas al diseño de sonrisa, y hasta dónde acompañan la decisión clínica sin reemplazar el diagnóstico.",
    subida: "2026-06-15T16:19:49-07:00",
    duracion: "PT1H26M8S",
};

const expodentVideoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: EXPODENT_VIDEO.titulo,
    description: EXPODENT_VIDEO.descripcion,
    thumbnailUrl: [
        `https://i.ytimg.com/vi/${EXPODENT_VIDEO.id}/maxresdefault.jpg`,
        `https://i.ytimg.com/vi/${EXPODENT_VIDEO.id}/hqdefault.jpg`,
    ],
    uploadDate: EXPODENT_VIDEO.subida,
    duration: EXPODENT_VIDEO.duracion,
    contentUrl: `https://www.youtube.com/watch?v=${EXPODENT_VIDEO.id}`,
    embedUrl: `https://www.youtube.com/embed/${EXPODENT_VIDEO.id}`,
    creator: { "@id": "https://www.arielmerino.com/#person" },
    publisher: {
        "@type": "Organization",
        "@id": "https://www.amesteticadental.com/#clinic",
        name: "AM Estética Dental",
    },
};

const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.arielmerino.com/#person",
    name: "Dr. Ariel Merino",
    url: "https://www.amesteticadental.com/dr-ariel-merino",
    image: [
        "https://res.cloudinary.com/drctvgyqd/image/upload/v1784870282/dr-merino/dr-ariel-merino-traje-perfil.webp",
        "https://res.cloudinary.com/drctvgyqd/image/upload/v1784870272/dr-merino/dr-ariel-merino-ambo-principal.webp",
    ],
    jobTitle: "Odontólogo Estético",
    // Matrícula nacional, publicada también en su ficha de Expodent Buenos Aires.
    // Es la señal de E-E-A-T más concreta que puede dar un perfil médico.
    identifier: {
        "@type": "PropertyValue",
        propertyID: "Matrícula Nacional",
        value: "MN 34.869",
    },
    worksFor: CLINICA_REF,
    address: {
        "@type": "PostalAddress",
        streetAddress: "Camila O'Gorman 412, Oficina 101",
        addressLocality: "Puerto Madero",
        addressRegion: "Ciudad Autónoma de Buenos Aires",
        postalCode: "C1107DED",
        addressCountry: "AR",
    },
    alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "UCALP",
    },
    // Penn es afiliación, no `alumniOf`: no estudió ahí, es el instructor del curso
    // "Full Veneers" de su programa de educación continua. Es la única entidad del
    // perfil que no pertenece a la marca, y por eso es la señal externa más fuerte.
    affiliation: {
        "@type": "CollegeOrUniversity",
        name: "University of Pennsylvania School of Dental Medicine",
        url: "https://www.dental.upenn.edu/",
        parentOrganization: {
            "@type": "CollegeOrUniversity",
            name: "University of Pennsylvania",
            url: "https://www.upenn.edu/",
        },
    },
    sameAs: SAME_AS_DR,
    description: `Odontólogo recibido en ${ANIO_TITULO} por la Universidad Católica de La Plata, con ${ANIOS_TRAYECTORIA} años de ejercicio dedicados casi exclusivamente a la estética dental. Fundador de AM Estética Dental, reconocida por Forbes Argentina como la única clínica dental del país en sus páginas.`,
    subjectOf: [
        { "@id": `https://www.youtube.com/watch?v=${EXPODENT_VIDEO.id}` },
        notaPrensaSchema(ENTREVISTA_LA_NACION),
    ],
    knowsAbout: [
        "Carillas de porcelana",
        "Diseño de sonrisa digital",
        "Lentes de contacto dental",
        "Odontología estética",
        "Alineadores invisibles",
        "Rehabilitación oral estética",
    ],
};

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: "https://www.amesteticadental.com",
        },
        {
            "@type": "ListItem",
            position: 2,
            name: "Dr. Ariel Merino",
            item: "https://www.amesteticadental.com/dr-ariel-merino",
        },
    ],
};

export default function DrArielMerinoPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(expodentVideoSchema) }} />

            <Navbar />

            <main className="bg-carbon text-crema font-manrope">
                <section className="relative px-6 md:px-12 pt-32 pb-24 overflow-hidden">
                    <div className="absolute right-[-10%] top-[12%] w-[520px] h-[520px] rounded-full bg-oro/5 blur-[140px] pointer-events-none" />
                    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
                        <div>
                            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8">
                                Perfil Profesional · Puerto Madero · Buenos Aires
                            </span>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-light text-crema leading-[0.98] mb-6">
                                Dr. Ariel Merino
                            </h1>
                            <p className="text-oro font-manrope text-lg md:text-xl mb-8">
                                Odontólogo Estético · Fundador de AM Estética Dental
                            </p>
                            <p className="text-crema/70 font-manrope text-lg font-light leading-relaxed max-w-2xl mb-10">
                                {ANIOS_TRAYECTORIA} años de ejercicio desde su título de grado en {ANIO_TITULO}, dedicados casi exclusivamente a la estética dental de alta complejidad.
                                Especialista en carillas de porcelana, diseño de sonrisa digital y rehabilitaciones estéticas. Atiende personalmente cada caso desde Puerto Madero con un enfoque de alta precisión clínica y resultado natural.
                            </p>

                            <p className="mb-6 text-sm"><MencionLaNacion /></p>

                            <div className="flex flex-col sm:flex-row gap-4 items-start mb-12">
                                <a
                                    href={WA_LINK}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
                                >
                                    Agendar consulta con el Dr. Merino →
                                </a>
                                <Link
                                    href="/estetica-dental"
                                    className="inline-flex items-center gap-2 text-crema/55 font-manrope text-sm hover:text-crema transition-colors pt-3 sm:pt-4"
                                >
                                    ← Ver tratamientos de estética dental
                                </Link>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pt-8 border-t border-oro/10">
                                {[
                                    { valor: "MN 34.869", etiqueta: "matrícula nacional" },
                                    { valor: ANIOS_LABEL, etiqueta: "de ejercicio en estética dental" },
                                    { valor: "UCALP", etiqueta: `título de grado, ${ANIO_TITULO}` },
                                    { valor: "Forbes", etiqueta: "reconocimiento editorial" },
                                    { valor: "AOA", etiqueta: "posgrado rehabilitación oral y estética" },
                                ].map((item) => (
                                    <div key={item.etiqueta}>
                                        <div className="text-oro font-manrope font-semibold text-lg">{item.valor}</div>
                                        <div className="text-crema-muted font-manrope text-xs leading-relaxed">{item.etiqueta}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden border border-oro/10 bg-carbon-soft">
                                <Image
                                    src="https://res.cloudinary.com/drctvgyqd/image/upload/v1784870282/dr-merino/dr-ariel-merino-traje-perfil.webp"
                                    alt="Dr. Ariel Merino con traje azul en AM Estética Dental Puerto Madero"
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 42vw"
                                    className="object-cover object-top"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-carbon/70 via-transparent to-transparent" />
                            </div>
                            <div className="absolute -bottom-6 -left-2 md:-left-8 bg-carbon border border-oro/20 rounded-2xl px-5 py-4 shadow-xl max-w-[240px]">
                                <p className="text-oro font-manrope text-[10px] uppercase tracking-[0.3em] mb-2">Consulta directa</p>
                                <p className="text-crema/75 font-manrope text-xs leading-relaxed">
                                    Evaluación, planificación y definición final del caso con criterio directo del Dr. Merino.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
                    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-14 items-center">
                        <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden border border-oro/10 bg-carbon">
                            <Image
                                src="https://res.cloudinary.com/drctvgyqd/image/upload/v1784870272/dr-merino/dr-ariel-merino-ambo-principal.webp"
                                alt="Dr. Ariel Merino con ambo en la clínica AM Estética Dental"
                                fill
                                sizes="(max-width: 1024px) 100vw, 36vw"
                                className="object-cover object-top"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-carbon/75 via-transparent to-transparent" />
                        </div>

                        <div>
                            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Trayectoria</span>
                            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
                                Una práctica enfocada exclusivamente en <span className="font-cormorant italic text-oro">estética dental</span>
                            </h2>
                            <div className="space-y-5 text-crema/72 font-manrope leading-relaxed">
                                <p>
                                    Ariel Merino se formó como odontólogo en UCALP y completó un posgrado en Rehabilitación Oral y Estética en AOA. Desde entonces orientó toda su práctica a tratamientos donde el resultado visual tiene que estar a la altura del rostro, la profesión y el estilo de vida del paciente.
                                </p>
                                <p>
                                    En AM Estética Dental trabaja con casos de carillas de porcelana, lentes de contacto dental, diseño de sonrisa digital y rehabilitaciones estéticas complejas. El foco no está en hacer más, sino en intervenir lo mínimo necesario para lograr un cambio contundente y natural.
                                </p>
                                <p>
                                    Fue docente invitado en la cátedra de Prostodoncia de la <strong className="text-crema">University of Pennsylvania School of Dental Medicine (Penn Dental)</strong>, una de las escuelas de odontología más prestigiosas de Estados Unidos, donde dio una conferencia sobre Full Veneers.
                                </p>
                                <p>
                                    Su nombre aparece citado en medios, perfiles públicos y piezas editoriales como parte de una construcción de autoridad real: práctica clínica, casos visibles, presencia de marca y consistencia en la información pública.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-24 px-6 md:px-12 bg-carbon-soft border-b border-oro/10">
                    <div className="max-w-5xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">
                            Docencia internacional · Penn Dental Medicine
                        </span>
                        <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
                            Instructor del curso <span className="font-cormorant italic text-oro">&ldquo;Full Veneers&rdquo;</span> en la Universidad de Pensilvania
                        </h2>
                        <div className="space-y-5 text-crema/72 font-manrope leading-relaxed max-w-3xl">
                            <p>
                                La University of Pennsylvania School of Dental Medicine es una de las escuelas dentales fundacionales de los Estados Unidos. En el catálogo de su programa de <em>Continuing Dental Education</em>, el curso sobre carillas de porcelana <em>Full Veneers</em> figura a nombre de Ariel Merino, DDS.
                            </p>
                            <p>
                                Se dicta en inglés y está acreditado con 1.5 créditos CE: los que un odontólogo estadounidense necesita para renovar su matrícula. A diferencia de una conferencia, un curso acreditado lo avala la escuela, que revisa quién enseña y qué enseña antes de otorgar los créditos.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3 mt-8">
                            <Link
                                href="/blog/curso-carillas-universidad-de-pensilvania"
                                className="inline-flex items-center gap-3 border border-oro/30 text-oro px-6 py-3 rounded-full font-manrope font-semibold text-sm hover:bg-oro/10 transition-colors"
                            >
                                Qué significa esta credencial →
                            </Link>
                            <a
                                href="https://cde.dental.upenn.edu/Course/38-Full-Veneers"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 border border-oro/15 text-crema/60 px-6 py-3 rounded-full font-manrope text-sm hover:text-crema hover:border-oro/35 transition-colors"
                            >
                                Ver el curso en el catálogo de Penn →
                            </a>
                        </div>
                    </div>
                </section>

                <section className="py-24 px-6 md:px-12 bg-carbon border-b border-oro/10">
                    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-12 items-center">
                        <div>
                            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">
                                Conferencias · Expodent 2026
                            </span>
                            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
                                Inteligencia artificial aplicada al <span className="font-cormorant italic text-oro">diseño de sonrisa</span>
                            </h2>
                            <div className="space-y-5 text-crema/72 font-manrope leading-relaxed">
                                <p>
                                    En Expodent 2026, realizado en La Rural de Buenos Aires, el Dr. Ariel Merino presentó una conferencia sobre inteligencia artificial, planificación digital y tecnología 3D aplicada a la odontología estética.
                                </p>
                                <p>
                                    La presentación abordó cómo las herramientas digitales pueden ayudar a ordenar la comunicación con el paciente, visualizar alternativas y acompañar la toma de decisiones clínicas sin reemplazar el diagnóstico odontológico.
                                </p>
                            </div>
                            <a
                                href={EXPODENT_VIDEO_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 mt-8 border border-oro/30 text-oro px-6 py-3 rounded-full font-manrope font-semibold text-sm hover:bg-oro/10 transition-colors"
                            >
                                Ver conferencia en YouTube →
                            </a>
                        </div>

                        <div className="border border-oro/15 rounded-[28px] overflow-hidden bg-carbon-soft">
                            <div className="relative aspect-video bg-carbon">
                                <iframe
                                    title="Diseño de Sonrisa con IA: La Revolución Digital en la Odontología Moderna (Expodent 2026)"
                                    src={EXPODENT_VIDEO_EMBED_URL}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    className="absolute inset-0 h-full w-full border-0"
                                />
                            </div>
                            <div className="px-6 py-5 border-t border-oro/10">
                                <p className="text-oro/70 font-manrope text-[10px] uppercase tracking-[0.3em] mb-2">
                                    Video completo
                                </p>
                                <p className="text-crema/60 font-manrope text-sm leading-relaxed">
                                    Diseño de Sonrisa con IA: La Revolución Digital en la Odontología Moderna.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-24 px-6 md:px-12">
                    <div className="max-w-5xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Especialidades</span>
                        <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
                            Áreas en las que trabaja el <span className="font-cormorant italic text-oro">Dr. Merino</span>
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                {
                                    titulo: "Carillas de Porcelana",
                                    texto: "Casos de cambio completo de forma, color y proporción con foco en naturalidad y permanencia.",
                                    href: "/carillas-dentales",
                                },
                                {
                                    titulo: "Diseño de Sonrisa Digital",
                                    texto: "Planificación visual del resultado antes de iniciar cualquier desgaste o restauración.",
                                    href: "/diseno-de-sonrisa",
                                },
                                {
                                    titulo: "Lentes de Contacto Dental",
                                    texto: "Protocolos ultraconservadores para casos donde el objetivo es mejorar sin sobreactuar.",
                                    href: "/lentes-de-contacto-dental",
                                },
                                {
                                    titulo: "Alineadores Invisibles",
                                    texto: "Corrección de posición dentaria integrada a un plan estético completo.",
                                    href: "/alineadores-invisibles",
                                },
                            ].map((item) => (
                                <Link
                                    key={item.titulo}
                                    href={item.href}
                                    className="border border-oro/15 rounded-2xl p-6 bg-carbon-soft hover:border-oro/35 transition-colors group"
                                >
                                    <h3 className="text-crema font-manrope font-medium text-sm mb-2 group-hover:text-oro transition-colors">{item.titulo}</h3>
                                    <p className="text-crema/55 font-manrope text-sm leading-relaxed">{item.texto}</p>
                                    <span className="text-oro/40 group-hover:text-oro transition-colors text-sm mt-4 block">→</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
                    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                titulo: "Formación",
                                detalle: "Odontólogo · UCALP (2010) · M.N. 34.869\nPosgrado en Rehabilitación Oral y Estética · AOA\nInstructor del curso \"Full Veneers\" · Penn Dental Medicine · University of Pennsylvania",
                            },
                            {
                                titulo: "Ubicación",
                                detalle: "Camila O'Gorman 412, Oficina 101\nPuerto Madero, Buenos Aires",
                            },
                            {
                                titulo: "Perfiles públicos",
                                detalle: "LinkedIn, Instagram, YouTube, TikTok y Wikidata con datos consistentes del doctor y la clínica.",
                            },
                        ].map((item) => (
                            <div key={item.titulo} className="border border-oro/15 rounded-2xl p-6 bg-carbon">
                                <p className="text-oro font-manrope text-[10px] uppercase tracking-[0.3em] mb-3">{item.titulo}</p>
                                <p className="text-crema/70 font-manrope text-sm leading-relaxed whitespace-pre-line">{item.detalle}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <Prensa />

                <section className="py-28 px-6 md:px-12 text-center relative overflow-hidden">
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[420px] rounded-full bg-oro/5 blur-[120px] pointer-events-none" />
                    <div className="relative max-w-2xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Próximo paso</span>
                        <h2 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
                            Si querés tratarte con el <span className="font-cormorant italic text-oro">Dr. Merino</span>, empezá por una evaluación inicial
                        </h2>
                        <p className="text-crema/60 font-manrope text-base mb-10">
                            La consulta sirve para entender tu caso, definir si necesitás carillas, alineadores o diseño de sonrisa, y plantear un plan realista antes de tomar cualquier decisión.
                        </p>
                        <a
                            href={WA_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-manrope font-semibold text-base hover:bg-oro-light transition-colors"
                        >
                            Hablar por WhatsApp →
                        </a>
                    </div>
                </section>
                <EquipoAM />
            </main>
        </>
    );
}
