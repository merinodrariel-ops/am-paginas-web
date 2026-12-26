import MencionLaNacion from "@/components/MencionLaNacion";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import CasosBanda from "@/components/CasosBanda";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "¿Cuántas sesiones llevan las carillas de porcelana? | AM",
    description: "Cómo se planifican dos visitas para carillas de porcelana en Puerto Madero, qué hace el laboratorio entre turnos y cuándo se amplía el plazo.",
    alternates: {
        canonical: "https://www.amesteticadental.com/blog/cuantas-sesiones-se-necesitan-para-las-carillas",
    },
    openGraph: {
        title: "¿Cuántas sesiones se necesitan para las carillas de porcelana?",
        description: "Cómo se planifican dos visitas para carillas de porcelana en Puerto Madero, qué hace el laboratorio entre turnos y cuándo se amplía el plazo.",
        url: "https://www.amesteticadental.com/blog/cuantas-sesiones-se-necesitan-para-las-carillas",
        locale: "es_AR",
        type: "article",
        publishedTime: "2026-03-30T00:00:00-03:00",
        modifiedTime: "2026-12-26T00:00:00-03:00",
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "¿Cuántas sesiones se necesitan para las carillas de porcelana?",
    "image": "https://www.amesteticadental.com/og-image.jpg",
    "description": "Cómo se planifican dos visitas para carillas de porcelana en Puerto Madero, qué hace el laboratorio entre turnos y cuándo se amplía el plazo.",
    "author": {
        // El @id es lo que une las 11 notas del blog, la clínica y arielmerino.com
        // en UNA sola entidad. Sin él, cada artículo declaraba una "Dr. Ariel Merino"
        // distinta y la autoridad del autor no se acumulaba en ningún lado.
        "@id": "https://www.arielmerino.com/#person",
        "@type": "Person",
        "name": "Dr. Ariel Merino",
        "url": "https://www.wikidata.org/wiki/Q134287655",
        "jobTitle": "Odontólogo Estético",
    },
    "publisher": {
        "@type": "Organization",
        "name": "AM Estética Dental",
        "url": "https://www.amesteticadental.com",
    },
    "datePublished": "2026-03-30",
    "dateModified": "2026-12-26",
    "mainEntityOfPage": "https://www.amesteticadental.com/blog/cuantas-sesiones-se-necesitan-para-las-carillas",
};

const FAQ = [
    {
        q: "¿Cuánto tiempo pasa entre la primera y la segunda visita?",
        a: "En los casos aptos se suelen prever de 7 a 10 días entre visitas para la confección en el laboratorio. El equipo confirma las fechas según la evaluación y los ajustes previstos.",
    },
    {
        q: "¿Siempre salgo con provisorios de la primera visita?",
        a: "Se colocan cuando hace falta proteger o cubrir los dientes entre visitas. El equipo te indica cómo cuidarlos y qué hacer si alguno se afloja o se despega.",
    },
    {
        q: "¿Qué pasa si también necesito un recorte de encía?",
        a: "Tras la gingivectomía, en AM se prevén de 2 a 4 semanas de cicatrización y maduración de la encía. Antes de tomar el escaneo definitivo o cementar, el odontólogo comprueba que el borde de la encía esté estable.",
    },
    {
        q: "¿Se pueden hacer carillas de resina en una sola visita?",
        a: "En casos aptos, la resina compuesta directa se puede trabajar en una jornada de 3 a 4 horas. La elección del material se confirma según la forma de los dientes, su estado y la mordida.",
    },
];

const WA_LINK = "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Quiero%20saber%20m%C3%A1s%20sobre%20el%20proceso%20de%20carillas%20y%20cuántas%20sesiones%20necesito.";

export default function ArticuloSesionesCarillas() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <Navbar />
            <main className="bg-carbon text-crema font-manrope min-h-screen">

                <section className="relative pt-40 pb-16 px-6 md:px-12">
                    <div className="absolute left-0 top-[20%] w-[400px] h-[400px] rounded-full bg-oro/4 blur-[130px] pointer-events-none" />
                    <div className="max-w-3xl mx-auto">
                        <div className="flex items-center gap-3 mb-8">
                            <Link href="/blog" className="text-crema/40 font-manrope text-xs hover:text-crema transition-colors">← Blog</Link>
                            <span className="text-crema/20 text-xs">/</span>
                            <span className="inline-block border border-oro/20 rounded-full px-3 py-1 font-manrope text-[9px] uppercase tracking-[0.25em] text-oro/70">Proceso</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
                            ¿Cuántas sesiones se necesitan{" "}
                            <span className="font-cormorant italic text-oro">para las carillas de porcelana?</span>
                        </h1>
                        <p className="text-crema/65 font-manrope text-lg font-light leading-relaxed mb-8">
                            En AM Estética Dental, los casos aptos se suelen planificar en dos visitas presenciales, separadas por 7 a 10 días de trabajo en el laboratorio propio. El cronograma se confirma después de evaluar el esmalte, las encías y la mordida. Si hace falta tratar las encías o sumar una prueba, se coordina un plazo distinto.
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-crema/35 font-manrope text-xs">
                            <span className="flex flex-col gap-1">
                                <span>Dr. Ariel Merino</span>
                                <MencionLaNacion />
                            </span>
                            <span>·</span>
                            <span>AM Estética Dental, Puerto Madero</span>
                            <span>·</span>
                            <time dateTime="2026-03-30">30 mar 2026</time>
                            <span>·</span>
                            <span>4 min de lectura</span>
                        </div>
                    </div>
                </section>

                <article className="px-6 md:px-12 pb-24">
                    <div className="max-w-3xl mx-auto space-y-12">

                        <section>
                            <h2 className="text-2xl md:text-3xl font-light text-crema mb-6">El cronograma en números</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="border border-oro/15 rounded-xl p-5 bg-carbon-soft text-center">
                                    <div className="text-oro font-semibold text-2xl">2 visitas</div>
                                    <div className="text-crema/65 text-sm">en casos aptos</div>
                                </div>
                                <div className="border border-oro/15 rounded-xl p-5 bg-carbon-soft text-center">
                                    <div className="text-oro font-semibold text-2xl">7 a 10 días</div>
                                    <div className="text-crema/65 text-sm">de laboratorio entre visitas</div>
                                </div>
                            </div>
                        </section>

                        <section className="space-y-8">
                            <h2 className="text-2xl md:text-3xl font-light text-crema">Qué pasa en cada sesión</h2>
                            <section className="space-y-4">
                                <h3 className="text-xl font-manrope font-medium text-crema">Primera visita: evaluación, diseño y escaneo</h3>
                                <p className="text-crema/70 leading-relaxed">
                                    Revisamos dientes, encías y mordida. Si corresponde, hacemos un mock-up, un ensayo en boca para evaluar la forma y la función antes de preparar el esmalte. Cuando el plan está confirmado y el caso lo permite, hacemos una preparación mínimamente invasiva, tomamos el escaneo y colocamos provisorios si hacen falta.
                                </p>
                                <figure>
                                    <div className="relative aspect-video overflow-hidden rounded-xl border border-oro/15">
                                        <Image
                                            src="https://res.cloudinary.com/drctvgyqd/image/upload/portafolio/diseno-de-sonrisa/diseno-de-sonrisa-analisis-facial-estetica-dental-am"
                                            alt="Análisis facial con líneas de referencia para planificar el diseño de sonrisa"
                                            fill
                                            sizes="(max-width: 768px) 100vw, 768px"
                                            className="object-cover"
                                        />
                                    </div>
                                    <figcaption className="mt-2 text-sm text-crema/55">Análisis facial durante la planificación digital.</figcaption>
                                </figure>
                            </section>

                            <section className="space-y-4">
                                <h3 className="text-xl font-manrope font-medium text-crema">Entre turnos: confección en el laboratorio propio</h3>
                                <p className="text-crema/70 leading-relaxed">
                                    Con el diseño y el escaneo, el laboratorio confecciona las carillas a medida. Si llevás provisorios, seguí las indicaciones de higiene y alimentación que te dé el equipo.
                                </p>
                                <figure>
                                    <div className="relative aspect-video overflow-hidden rounded-xl border border-oro/15">
                                        <Image
                                            src="https://res.cloudinary.com/drctvgyqd/image/upload/v1784870268/equipo-am/julian-batista-laboratorio-dental-diseno-3d-am-estetica-dental-puerto-madero.jpg"
                                            alt="Diseño digital de restauraciones en el laboratorio propio de AM Estética Dental"
                                            fill
                                            sizes="(max-width: 768px) 100vw, 768px"
                                            className="object-cover"
                                        />
                                    </div>
                                    <figcaption className="mt-2 text-sm text-crema/55">Diseño digital en el laboratorio de Puerto Madero.</figcaption>
                                </figure>
                            </section>

                            <section className="space-y-4">
                                <h3 className="text-xl font-manrope font-medium text-crema">Segunda visita: prueba, ajuste y cementación</h3>
                                <p className="text-crema/70 leading-relaxed">
                                    Probamos las carillas definitivas y revisamos su forma, color, ajuste y cómo encajan al morder. Si la prueba es satisfactoria, las adherimos. Cuando hace falta otro ajuste, coordinamos un turno adicional.
                                </p>
                                <figure>
                                    <div className="relative aspect-video overflow-hidden rounded-xl border border-oro/15">
                                        <Image
                                            src="https://res.cloudinary.com/drctvgyqd/image/upload/casos/galeria/caso-caries-carillas-diseno-sonrisa-ceramica-am-estetica-dental"
                                            alt="Resultado de una rehabilitación cerámica realizada en AM Estética Dental"
                                            fill
                                            sizes="(max-width: 768px) 100vw, 768px"
                                            className="object-cover"
                                        />
                                    </div>
                                    <figcaption className="mt-2 text-sm text-crema/55">Resultado de un caso clínico con restauraciones cerámicas.</figcaption>
                                </figure>
                            </section>
                        </section>

                        <section className="border border-oro/15 rounded-xl p-6 bg-carbon-soft">
                            <h2 className="text-xl font-medium text-crema mb-3">Cómo organizarte si viajás a Buenos Aires</h2>
                            <p className="text-crema/70 leading-relaxed mb-4">
                                Antes de reservar pasajes, coordiná las fechas con el equipo. Confirmá los turnos, el intervalo para el laboratorio y si tu caso requiere tratar las encías o hacer una prueba adicional.
                            </p>
                            <Link href="/turismo-dental" className="text-oro underline underline-offset-4">
                                Información para pacientes que viajan
                            </Link>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-light text-crema mb-6">Preguntas frecuentes</h2>
                            <div className="space-y-4">
                                {FAQ.map(({ q, a }) => (
                                    <div key={q} className="border border-oro/15 rounded-xl p-5 bg-carbon-soft">
                                        <h3 className="text-crema font-medium mb-2">{q}</h3>
                                        <p className="text-crema/70 leading-relaxed">{a}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="border-t border-oro/15 pt-10">
                            <h2 className="text-2xl font-light text-crema mb-4">En resumen</h2>
                            <p className="text-crema/70 leading-relaxed">
                                En casos aptos, planificamos dos visitas con 7 a 10 días de laboratorio entre ambas. Si hay que tratar las encías o sumar una prueba, te indicamos el plazo según tu caso.
                            </p>
                            <p className="mt-3 text-sm text-crema/65">
                                Sobre las etapas generales del tratamiento:{" "}
                                <a href="https://my.clevelandclinic.org/health/treatments/23522-dental-veneers" className="text-oro underline underline-offset-4">
                                    guía de carillas de Cleveland Clinic
                                </a>.
                            </p>
                        </section>

                        <CasosBanda
                            tratamientos={["Carillas"]}
                            cantidad={3}
                            titulo="Casos de carillas de la clínica"
                            bajada="En cada ficha figura la duración real del tratamiento, no un promedio."
                        />

                        <section className="border border-oro/20 rounded-2xl p-8 bg-carbon-soft text-center">
                            <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">¿Listo para empezar?</span>
                            <h3 className="text-crema font-manrope font-light text-xl mb-4">
                                Coordiná tu evaluación
                            </h3>
                            <p className="text-crema/55 font-manrope text-sm mb-6 max-w-md mx-auto">
                                El equipo te orienta sobre las visitas y los tiempos de tu caso.
                            </p>
                            <a
                                href={WA_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-3.5 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
                            >
                                Consultar por WhatsApp →
                            </a>
                        </section>

                        <section>
                            <span className="text-oro/50 font-manrope uppercase tracking-[0.3em] text-xs block mb-5">Seguir leyendo</span>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    { titulo: "Diseño de sonrisa digital: cómo funciona", href: "/blog/diseno-de-sonrisa-digital-como-funciona", desc: "El proceso de la primera sesión en detalle." },
                                    { titulo: "¿Cuánto duran las carillas de porcelana?", href: "/blog/cuanto-duran-las-carillas-de-porcelana", desc: "Vida útil y cómo maximizarla." },
                                ].map((l) => (
                                    <Link key={l.href} href={l.href} className="border border-oro/12 rounded-xl p-5 bg-carbon-soft hover:border-oro/30 transition-colors group">
                                        <h4 className="text-crema font-manrope font-medium text-sm mb-1 group-hover:text-oro transition-colors">{l.titulo}</h4>
                                        <p className="text-crema/45 font-manrope text-xs">{l.desc}</p>
                                        <span className="text-oro/35 group-hover:text-oro text-sm mt-2 block transition-colors">→</span>
                                    </Link>
                                ))}
                            </div>
                        </section>

                    </div>
                </article>
            </main>
        </>
    );
}
