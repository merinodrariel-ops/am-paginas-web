import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const CANONICAL = "https://www.amesteticadental.com/puentes-dentales";
const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20puentes%20dentales.";

const TITLE = "Puente dental fijo en Buenos Aires: cuándo conviene | AM";
const DESCRIPTION = "Descubrí cuándo un puente dental fijo puede reemplazar un diente, qué se evalúa al compararlo con un implante y qué influye en la inversión.";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: CANONICAL,
    },
    keywords: "puentes dentales Buenos Aires, puente dental precio Argentina, puente dental fijo cerámica, puente dental porcelana Buenos Aires, puente dental vs implante"
};

const FAQS = [
    {
        q: "¿Hay que preparar los dientes vecinos?",
        a: "En un puente convencional, los dientes que sirven de apoyo se preparan para recibir las coronas del puente. Antes de indicarlo se revisan su estructura, las encías y el soporte óseo.",
    },
    {
        q: "¿Qué cambia si tengo una corona en un diente vecino?",
        a: "Revisamos el diente debajo de esa corona y su soporte antes de decidir si puede sostener un puente. Si los dientes vecinos están sanos, un implante puede ser una opción para preservar su estructura cuando las condiciones clínicas lo permiten.",
    },
    {
        q: "¿Cuántas consultas voy a necesitar?",
        a: "El plan suele incluir la preparación de los dientes de apoyo, un registro de la boca y la colocación del puente. Puede requerir una prueba intermedia o pasos previos según el estado de los apoyos. El calendario se define en la evaluación.",
    },
    {
        q: "¿Qué molestias puedo sentir?",
        a: "La preparación se realiza con anestesia local. Después puede aparecer sensibilidad. Si la molestia persiste, aumenta o sentís que el puente toca primero al cerrar, pedí un control.",
    },
    {
        q: "¿Cuánto dura y cómo se limpia?",
        a: "La duración depende del estado de los dientes de apoyo, la mordida y el mantenimiento. Limpiá a diario debajo del diente que reemplaza al que falta con el hilo con enhebrador o el cepillo interdental que te indiquen en consulta.",
    },
];

const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "Puentes dentales Buenos Aires — AM Estética Dental",
    description: DESCRIPTION,
    url: CANONICAL,
    about: { "@type": "MedicalProcedure", name: "Puente dental fijo" },
    mainEntity: {
        "@type": "FAQPage",
        mainEntity: FAQS.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
        }))
    }
};


export default function PuentesDentalesPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <main className="bg-carbon text-crema font-manrope min-h-screen">

                <header className="px-6 py-5 border-b border-oro/10 flex items-center justify-between">
                    <Link href="/" className="font-cormorant italic text-oro text-xl">AM Estética Dental</Link>
                    <a href={WA} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-oro text-carbon px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">
                        Consultar la inversión por WhatsApp →
                    </a>
                </header>

                {/* Hero */}
                <section className="px-6 py-20 max-w-5xl mx-auto text-center">
                    <span className="text-oro uppercase tracking-[0.4em] text-xs block mb-6">Buenos Aires · Puerto Madero</span>
                    <h1 className="text-4xl md:text-6xl font-light text-crema leading-tight mb-6">
                        Puente dental fijo de cerámica <span className="font-cormorant italic text-oro">para reemplazar un diente</span>
                    </h1>
                    <p className="text-crema/65 text-lg font-light leading-relaxed max-w-2xl mx-auto mb-10">
                        Un puente fijo ocupa el espacio del diente que falta y se sostiene en los dientes vecinos. Para saber si es una opción para vos, evaluamos los apoyos, las encías y la mordida.
                    </p>
                    <a href={WA} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-oro text-carbon px-8 py-4 rounded-full font-semibold hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">
                        Consultar la inversión por WhatsApp →
                    </a>
                </section>

                {/* Qué es */}
                <section className="px-6 py-16 max-w-4xl mx-auto">
                    <div className="border border-oro/15 rounded-2xl p-10">
                        <h2 className="text-2xl font-light text-crema mb-6">
                            Qué dientes sostienen un puente fijo
                        </h2>
                        <p className="text-crema/70 leading-relaxed mb-4">
                            Un puente dental es una estructura fija de cerámica que reemplaza uno o más dientes perdidos apoyándose en los dientes naturales adyacentes (llamados dientes pilares). Estos dientes son preparados y recubiertos con coronas que sostienen la pieza artificial (póntico) en el medio.
                        </p>
                        <p className="text-crema/70 leading-relaxed">
                            El puente queda fijo en boca y requiere limpieza diaria alrededor de los apoyos y debajo de la pieza artificial.
                        </p>
                    </div>
                </section>

                {/* Puente vs Implante */}
                <section className="px-6 py-16 max-w-4xl mx-auto">
                    <h2 className="text-2xl font-light text-crema mb-10 text-center">
                        Qué evaluamos al comparar un puente con un implante
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="border border-oro/15 rounded-2xl p-7">
                            <h3 className="text-crema font-semibold mb-4 text-lg">Puente dental</h3>
                            <p className="text-crema/55 text-sm mb-4">Puede considerarse si:</p>
                            <ul className="space-y-3 text-crema/65 text-sm">
                                {[
                                    "Los dientes vecinos pueden sostener el puente y ya necesitan coronas o tienen coronas que se pueden reemplazar",
                                    "No hay suficiente hueso para un implante",
                                    "Se prefiere un tiempo de tratamiento más corto",
                                    "La cirugía para colocar un implante no está indicada",
                                ].map(item => (
                                    <li key={item} className="flex items-start gap-2">
                                        <span className="text-crema/30 mt-0.5">·</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="border border-oro/40 rounded-2xl p-7 relative">
                            <h3 className="text-oro font-semibold mb-4 text-lg">Implante dental</h3>
                            <p className="text-crema/55 text-sm mb-4">Puede considerarse si:</p>
                            <ul className="space-y-3 text-crema/65 text-sm">
                                {[
                                    "Los dientes vecinos están sanos y se busca preservar su estructura",
                                    "Hay hueso suficiente en la zona donde falta el diente",
                                    "El paciente tiene buena salud general",
                                ].map(item => (
                                    <li key={item} className="flex items-start gap-2">
                                        <span className="text-oro/50 mt-0.5">·</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Proceso */}
                <section className="px-6 py-16 max-w-4xl mx-auto">
                    <h2 className="text-2xl font-light text-crema mb-10 text-center">
                        El <span className="font-cormorant italic text-oro">proceso</span>
                    </h2>
                    <div className="space-y-4">
                        {[
                            { paso: "01", titulo: "Evaluación y diagnóstico", desc: "Radiografías para evaluar el hueso y los dientes pilares. Planificamos el diseño del puente." },
                            { paso: "02", titulo: "Preparación de los pilares", desc: "Se reducen los dientes adyacentes para que las coronas entren correctamente. Se toma impresión digital." },
                            { paso: "03", titulo: "Puente provisorio", desc: "Se coloca un puente provisorio mientras el laboratorio fabrica el definitivo (10-20 días)." },
                            { paso: "04", titulo: "Prueba y ajuste", desc: "Verificamos el color, la forma y la oclusión. Se hacen ajustes si es necesario." },
                            { paso: "05", titulo: "Cementado definitivo", desc: "El puente se cementa con adhesivo de alta resistencia. Se vuelve a comprobar cómo cierra la mordida." },
                        ].map(({ paso, titulo, desc }) => (
                            <div key={paso} className="flex gap-6 items-start p-6 border border-oro/10 rounded-xl">
                                <span className="text-oro/40 font-cormorant italic text-3xl shrink-0">{paso}</span>
                                <div>
                                    <h3 className="text-crema font-semibold mb-1">{titulo}</h3>
                                    <p className="text-crema/60 text-sm leading-relaxed">{desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA medio */}
                <section className="px-6 py-16 max-w-4xl mx-auto text-center border-y border-oro/10">
                    <h2 className="text-3xl font-light text-crema mb-4">
                        Qué incluye la inversión en un puente de cerámica
                    </h2>
                    <p className="text-crema/55 mb-8 max-w-xl mx-auto">La inversión depende de cuántas piezas forman el puente, del material y de si los dientes que lo sostienen necesitan tratamiento previo. En la evaluación te explicamos las etapas y qué incluye tu plan.</p>
                    <a href={WA} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-oro text-carbon px-8 py-4 rounded-full font-semibold hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">
                        Consultar la inversión por WhatsApp →
                    </a>
                </section>

                <section className="px-6 py-16 max-w-3xl mx-auto">
                    <h2 className="text-2xl font-light text-crema mb-4">Cómo se limpia y controla un puente fijo</h2>
                    <p className="text-crema/70 leading-relaxed">Limpiá a diario debajo de la pieza artificial con el hilo con enhebrador o el cepillo interdental que te indiquen en consulta. En los controles revisamos los dientes de apoyo, las encías y la mordida.</p>
                </section>

                {/* FAQ */}
                <section className="px-6 py-16 max-w-3xl mx-auto">
                    <h2 className="text-2xl font-light text-crema mb-10 text-center">
                        Preguntas frecuentes sobre puentes dentales
                    </h2>
                    <div className="space-y-3">
                        {FAQS.map(({ q, a }) => (
                            <details key={q} className="border border-oro/15 rounded-xl group">
                                <summary className="px-6 py-5 cursor-pointer text-crema/90 font-medium list-none flex items-center justify-between gap-4">
                                    {q}
                                    <span className="text-oro text-xl shrink-0 group-open:rotate-45 transition-transform">+</span>
                                </summary>
                                <div className="px-6 pb-5 text-crema/60 text-sm leading-relaxed border-t border-oro/10 pt-4">
                                    {a}
                                </div>
                            </details>
                        ))}
                    </div>
                </section>

                {/* Links relacionados */}
                <section className="px-6 py-12 max-w-4xl mx-auto">
                    <h3 className="text-crema/50 text-sm uppercase tracking-widest mb-6 text-center">También puede interesarte</h3>
                    <div className="flex flex-wrap gap-3 justify-center">
                        {[
                            { href: "/implantes-dentales-buenos-aires", label: "Implantes dentales Buenos Aires" },
                            { href: "/coronas-y-fundas-dentales", label: "Coronas dentales" },
                            { href: "/odontologia-estetica-buenos-aires", label: "Odontología estética" },
                        ].map(({ href, label }) => (
                            <Link key={href} href={href}
                                className="text-crema/60 hover:text-oro text-sm border border-oro/15 hover:border-oro/40 rounded-full px-4 py-2 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">
                                {label}
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Galería — casos reales */}
                <section className="px-6 py-16 border-t border-oro/8">
                    <div className="max-w-6xl mx-auto">
                        <div className="mb-10">
                            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-[10px] block mb-3">Casos reales</span>
                            <h2 className="text-2xl font-light text-crema">
                                Transformaciones que <span className="font-cormorant italic text-oro">cambian vidas.</span>
                            </h2>
                            <p className="text-crema/45 text-sm mt-3 max-w-xl">Rehabilitación oral completa: alineadores, implantes y 24 cerámicas. El caso de rehabilitación más extremo del Dr. Ariel Merino.</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                            {[
                                { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-rostro-portada-mega-transformacion-rehabilitacion-oral-dr-ariel-merino-am-estetica-dental", alt: "Mega transformación rehabilitación oral completa — antes y después rostro — Dr. Ariel Merino AM Estética Dental" },
                                { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-perfil-facial-resultado-final-24-ceramicas-implantes-dentales-dr-ariel-merino-am-estetica-dental-puerto-madero", alt: "Resultado final perfil facial — 24 cerámicas e implantes dentales — Dr. Ariel Merino AM Estética Dental Puerto Madero" },
                                { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/galeria/caso-extremo-carillas-veneers-03-dr-ariel-merino-am-estetica-dental", alt: "Caso extremo de rehabilitación con carillas veneers — Dr. Ariel Merino AM Estética Dental" },
                            ].map((foto) => (
                                <div key={foto.src} className="relative aspect-square rounded-2xl overflow-hidden border border-oro/10 group">
                                    <Image src={foto.src} alt={foto.alt} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-carbon/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 text-center">
                            <Link href="/casos/agenesia-dental-rehabilitacion-completa-implantes-24-ceramicas" className="inline-flex items-center gap-2 text-oro/70 hover:text-oro font-manrope text-sm transition-colors">
                                Ver el caso completo →
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Footer CTA */}
                <section className="px-6 py-20 max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-light text-crema mb-4">
                        Evaluación para reemplazar un diente
                    </h2>
                    <p className="text-crema/55 mb-8 max-w-xl mx-auto">Dr. Ariel Merino · AM Estética Dental · Camila O&apos;Gorman 412, Puerto Madero, Buenos Aires.</p>
                    <a href={WA} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-oro text-carbon px-8 py-4 rounded-full font-semibold hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">
                        Escribinos por WhatsApp →
                    </a>
                </section>

            </main>
        </>
    );
}
