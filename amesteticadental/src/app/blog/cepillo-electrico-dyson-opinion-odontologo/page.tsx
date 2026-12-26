import MencionLaNacion from "@/components/MencionLaNacion";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ENTREVISTA_RADIO_MITRE } from "@/lib/prensa";

const CANONICAL = "https://www.amesteticadental.com/blog/cepillo-electrico-dyson-opinion-odontologo";
const FICHA_DYSON = "https://www.dyson.com/oral-care/electric-toothbrush/camerajet/ceramic-pink-set";
const GUIA_ADA = "https://www.mouthhealthy.org/all-topics-a-z/brushing-your-teeth";
const WA_LINK = "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Le%C3%AD%20el%20art%C3%ADculo%20sobre%20el%20cepillo%20Dyson%20y%20quiero%20consultar%20por%20mi%20higiene%20y%20mi%20caso.";

// El video vive en YouTube: es la fuente canónica y la que acumula señales.
// Acá se embebe y se declara con VideoObject para que Google pueda mostrar la
// miniatura del video junto a esta página en los resultados de búsqueda.
const VIDEO = {
    id: "eOdr9gqT7k8",
    titulo: "Dyson US$500: ¿El mejor cepillo del mundo? | Dr. Ariel Merino",
    descripcion:
        "El Dr. Ariel Merino analiza el primer cepillo de dientes de Dyson: cámara intraoral, detección asistida por inteligencia artificial, irrigador integrado y un precio cercano a los US$ 500. Qué aporta de verdad en la higiene diaria y qué es marketing.",
    subida: "2026-09-05T22:27:15-07:00",
    duracion: "PT5M2S",
};

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "Cepillo eléctrico Dyson CameraJet: opinión y precio | AM",
    description: "Qué hace la cámara del Dyson CameraJet, cuánto cuesta en EE. UU. y qué conviene evaluar antes de elegir este cepillo eléctrico.",
    alternates: {
        canonical: CANONICAL,
    },
    openGraph: {
        title: "Cepillo eléctrico Dyson CameraJet: qué aporta a tu higiene diaria",
        description: "Qué hace la cámara del Dyson CameraJet, cuánto cuesta en EE. UU. y qué conviene evaluar antes de elegir este cepillo eléctrico.",
        url: CANONICAL,
        locale: "es_AR",
        type: "article",
        publishedTime: "2026-09-06T00:00:00-03:00",
        modifiedTime: "2026-12-26T00:00:00-03:00",
        images: [`https://i.ytimg.com/vi/${VIDEO.id}/maxresdefault.jpg`],
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Cepillo eléctrico Dyson CameraJet: qué aporta a tu higiene diaria",
    image: `https://i.ytimg.com/vi/${VIDEO.id}/maxresdefault.jpg`,
    description: "Qué hace la cámara del Dyson CameraJet, cuánto cuesta en EE. UU. y qué conviene evaluar antes de elegir este cepillo eléctrico.",
    author: {
        "@type": "Person",
        name: "Dr. Ariel Merino",
        url: "https://www.wikidata.org/wiki/Q134287655",
        jobTitle: "Odontólogo Estético",
    },
    publisher: {
        "@type": "Organization",
        name: "AM Estética Dental",
        url: "https://www.amesteticadental.com",
    },
    datePublished: "2026-09-06",
    dateModified: "2026-12-26",
    mainEntityOfPage: CANONICAL,
    citation: [FICHA_DYSON, GUIA_ADA, ENTREVISTA_RADIO_MITRE.href],
};

const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: VIDEO.titulo,
    description: VIDEO.descripcion,
    thumbnailUrl: [
        `https://i.ytimg.com/vi/${VIDEO.id}/maxresdefault.jpg`,
        `https://i.ytimg.com/vi/${VIDEO.id}/hqdefault.jpg`,
    ],
    uploadDate: VIDEO.subida,
    duration: VIDEO.duracion,
    contentUrl: `https://www.youtube.com/watch?v=${VIDEO.id}`,
    embedUrl: `https://www.youtube.com/embed/${VIDEO.id}`,
    inLanguage: "es-AR",
    creator: {
        "@type": "Person",
        name: "Dr. Ariel Merino",
        url: "https://www.amesteticadental.com/dr-ariel-merino",
    },
    publisher: {
        "@type": "Organization",
        name: "AM Estética Dental",
        url: "https://www.amesteticadental.com",
    },
    isPartOf: CANONICAL,
};

const FUNCIONES = [
    {
        titulo: "Cámara intraoral",
        descripcion: "En el modo de visualización en vivo, la cámara muestra imágenes de la boca en la aplicación del teléfono.",
        detalle: "Puede ayudarte a ver zonas difíciles de observar en el espejo, como los dientes de atrás.",
    },
    {
        titulo: "Detección asistida por algoritmo",
        descripcion: "La cámara y el algoritmo localizan los espacios entre los dientes para dirigir el chorro de enjuague.",
        detalle: "Dyson recomienda una pasta que genere poca espuma para que la cámara tenga una imagen clara.",
    },
    {
        titulo: "Irrigador integrado",
        descripcion: "El cabezal lanza un chorro de enjuague desde un depósito desmontable que se retira para rellenarlo y limpiarlo.",
        detalle: "El chorro se puede activar en forma automática o manual.",
    },
    {
        titulo: "Cepillado lento",
        descripcion: "La instrucción de uso pide desplazar el cabezal despacio: cuanto más lento, mejor trabaja el sistema.",
        detalle: "Es lo contrario del gesto habitual, y coincide con lo que la odontología viene señalando hace décadas sobre técnica de cepillado.",
    },
];

const FAQ = [
    {
        q: "¿Cuánto cuesta el cepillo Dyson CameraJet?",
        a: "Al 26 de diciembre de 2026, la ficha estadounidense de Dyson mostraba USD 499,99 para el modelo Ceramic Pink. Es una referencia de ese mercado. La disponibilidad, el envío y el importe final dependen del país y del vendedor.",
    },
    {
        q: "¿La cámara del CameraJet detecta placa o caries?",
        a: "Dyson describe un sistema que usa la cámara para ubicar espacios entre dientes y dirigir el chorro. Para evaluar placa, caries o el estado de las encías hace falta una revisión profesional.",
    },
    {
        q: "¿El chorro integrado reemplaza al hilo dental?",
        a: "Depende de cómo se pueda limpiar cada espacio. El hilo, los cepillos interdentales y los irrigadores son herramientas que se eligen según la boca y la facilidad de uso. Si usás ortodoncia o tenés un puente o implantes, pedí que te indiquen cuál conviene en cada zona.",
    },
    {
        q: "¿Qué cepillo conviene si tengo carillas o coronas?",
        a: "Podés usar uno manual o eléctrico de cerdas suaves con presión ligera. En el control, pedí que te muestren cómo cepillar el borde junto a la encía y limpiar entre las restauraciones.",
    },
];

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
};

export default function BlogCepilloDyson() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <Navbar />
            <main className="bg-carbon text-crema font-manrope min-h-screen">
                <section className="relative pt-40 pb-16 px-6 md:px-12">
                    <div className="absolute right-0 top-[20%] w-[420px] h-[420px] rounded-full bg-oro/4 blur-[140px] pointer-events-none" />
                    <div className="max-w-3xl mx-auto">
                        <div className="flex items-center gap-3 mb-8">
                            <Link href="/blog" className="text-crema/40 font-manrope text-xs hover:text-crema transition-colors">← Blog</Link>
                            <span className="text-crema/20 text-xs">/</span>
                            <span className="inline-block border border-oro/20 rounded-full px-3 py-1 font-manrope text-[9px] uppercase tracking-[0.25em] text-oro/70">Higiene y tecnología</span>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
                            Cepillo eléctrico Dyson CameraJet:{" "}
                            <span className="font-cormorant italic text-oro">qué aporta a tu higiene diaria</span>
                        </h1>

                        <p className="text-crema/65 font-manrope text-lg font-light leading-relaxed mb-8">
                            El CameraJet combina cepillado eléctrico, cámara y un chorro dirigido a los espacios entre los dientes. La cámara permite ver zonas difíciles de mirar y el sistema la usa para orientar el chorro. Si estás evaluando la inversión, pensá qué parte de tu rutina querés mejorar y qué ayuda concreta te daría el dispositivo.
                        </p>

                        <div className="flex items-center gap-6 text-crema/35 font-manrope text-xs">
                            <span className="flex flex-col gap-1">
                                <span>Dr. Ariel Merino</span>
                                <MencionLaNacion />
                            </span>
                            <span>·</span>
                            <span>AM Estética Dental, Puerto Madero</span>
                            <span>·</span>
                            <time dateTime="2026-09-06">6 sep 2026</time>
                            <span>·</span>
                            <span>6 min de lectura</span>
                        </div>
                    </div>
                </section>

                {/* ── VIDEO ── */}
                <section className="px-6 md:px-12 pb-16">
                    <div className="max-w-3xl mx-auto">
                        <div className="relative w-full overflow-hidden rounded-2xl border border-oro/15 bg-carbon-soft" style={{ aspectRatio: "16 / 9" }}>
                            <iframe
                                src={`https://www.youtube-nocookie.com/embed/${VIDEO.id}`}
                                title={VIDEO.titulo}
                                loading="lazy"
                                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                                className="absolute inset-0 w-full h-full"
                            />
                        </div>
                        <p className="text-crema/35 font-manrope text-xs mt-3">
                            Análisis en video del Dr. Ariel Merino ·{" "}
                            <a href={`https://www.youtube.com/watch?v=${VIDEO.id}`} target="_blank" rel="noopener noreferrer" className="text-oro/60 hover:text-oro transition-colors">
                                Ver en YouTube →
                            </a>
                        </p>
                        <p className="mt-3 text-crema/65 text-sm leading-relaxed">
                            Aclaración sobre el video: la cámara localiza espacios entre dientes para dirigir el chorro. Dyson describe el depósito como desmontable.
                        </p>
                    </div>
                </section>

                <article className="px-6 md:px-12 pb-24">
                    <div className="max-w-3xl mx-auto space-y-12">
                        <div className="border-l-2 border-oro/30 pl-6">
                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                La cámara tiene dos usos: mostrar una imagen en vivo y ayudar a dirigir el chorro. Esa distinción importa al evaluar qué puede aportar el cepillo a tu rutina.
                            </p>
                            <p className="mt-3 text-crema/65 font-manrope text-sm leading-relaxed">
                                En la <a href={ENTREVISTA_RADIO_MITRE.href} className="text-oro underline underline-offset-4">entrevista con Radio Mitre</a> también hablamos de cómo usar esta tecnología como complemento de la higiene diaria.
                            </p>
                        </div>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-8">
                                Qué hace, función por función
                            </h2>
                            <div className="space-y-5">
                                {FUNCIONES.map((f) => (
                                    <div key={f.titulo} className="border border-oro/12 rounded-2xl p-6 bg-carbon-soft">
                                        <h3 className="text-crema font-manrope font-medium text-sm mb-3">{f.titulo}</h3>
                                        <p className="text-crema/65 font-manrope text-sm leading-relaxed mb-3">{f.descripcion}</p>
                                        <p className="text-crema/45 font-manrope text-xs leading-relaxed">{f.detalle}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-4 text-crema/65 font-manrope text-sm leading-relaxed">
                                <a href={FICHA_DYSON} className="text-oro underline underline-offset-4">Ver la ficha técnica del Dyson CameraJet</a>
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5">
                                Qué detecta la cámara del Dyson CameraJet
                            </h2>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                Según Dyson, la cámara y su sistema de reconocimiento localizan los espacios entre los dientes para dirigir el chorro. La aplicación también permite ver imágenes de la boca en directo. Esa función sirve para observar zonas visibles y tiene un alcance distinto al de una evaluación odontológica.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-8">
                                Qué se sabe sobre su limpieza
                            </h2>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                Dyson publica resultados de pruebas del dispositivo completo. Esos datos corresponden a los modos de uso y a los cepillos que se compararon en cada prueba. La contribución específica de la cámara a la salud de las encías sigue siendo una pregunta aparte. Para la rutina diaria, la <a href={GUIA_ADA} className="text-oro underline underline-offset-4">Asociación Dental Americana</a> recomienda cepillarse dos veces por día con cerdas suaves y pasta con flúor, además de limpiar entre los dientes.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5">
                                Si tenés carillas, coronas o implantes
                            </h2>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed mb-4">
                                Si tenés{" "}
                                <Link href="/carillas-dentales" className="text-oro hover:text-oro-light transition-colors">carillas dentales</Link>, pedí que te muestren cómo limpiar el borde junto a la encía y entre los dientes.
                            </p>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed mb-6">
                                La técnica también se adapta cuando tenés{" "}
                                <Link href="/coronas-y-fundas-dentales" className="text-oro hover:text-oro-light transition-colors">coronas</Link> y para{" "}
                                <Link href="/implantes-dentales-buenos-aires" className="text-oro hover:text-oro-light transition-colors">implantes dentales</Link>. En el control, el equipo puede orientarte sobre qué herramienta usar en cada espacio.
                            </p>
                            <div className="border border-oro/15 rounded-xl p-5 bg-carbon-soft">
                                <p className="text-crema/65 font-manrope text-sm leading-relaxed">
                                    Para el cepillado diario, usá cerdas suaves y presión ligera.
                                </p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-5">
                                Qué conviene evaluar antes de comprarlo
                            </h2>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                Si tu prioridad es ver mejor las zonas que solés pasar por alto, la cámara puede interesarte. Si te cuesta limpiar entre los dientes, consultá qué alternativa se adapta a tu boca y a tu habilidad para usarla todos los días. Si tenés carillas, coronas o implantes, pedí que te muestren cómo limpiar alrededor de cada restauración.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-8">
                                Preguntas frecuentes
                            </h2>
                            <div className="space-y-4">
                                {FAQ.map((item) => (
                                    <div key={item.q} className="border border-oro/12 rounded-2xl p-6 bg-carbon-soft">
                                        <h3 className="text-crema font-manrope font-medium text-sm mb-3">{item.q}</h3>
                                        <p className="text-crema/60 font-manrope text-sm leading-relaxed">{item.a}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="border-t border-oro/15 pt-10">
                            <h2 className="text-2xl font-manrope font-light text-crema mb-4">La conclusión</h2>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed mb-4">
                                El CameraJet puede ayudarte a ver por dónde pasa el cabezal y a dirigir el chorro entre los dientes. Si evaluás la inversión, pensá qué parte de tu rutina querés mejorar.
                            </p>
                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                La base sigue siendo el cepillado con pasta con flúor dos veces por día, la limpieza entre los dientes y los controles periódicos.
                            </p>
                        </section>

                        <section className="border border-oro/20 rounded-2xl p-8 bg-carbon-soft text-center">
                            <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">¿Querés saber cómo está tu higiene de verdad?</span>
                            <h3 className="text-crema font-manrope font-light text-xl mb-4">
                                Evaluamos tu caso y tu técnica en consultorio
                            </h3>
                            <p className="text-crema/55 font-manrope text-sm mb-6 max-w-md mx-auto">
                                Escribinos por WhatsApp. Vemos el estado de tus encías, la técnica de cepillado que estás usando y qué mantenimiento necesita tu boca según lo que tengas hecho.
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
                                    {
                                        titulo: "Cómo blanquear los dientes sin dañar el esmalte",
                                        href: "/blog/como-blanquear-los-dientes-sin-danar-el-esmalte",
                                        desc: "Qué funciona, qué da sensibilidad y qué no blanquea nunca.",
                                    },
                                    {
                                        titulo: "¿Cuánto duran las carillas de porcelana?",
                                        href: "/blog/cuanto-duran-las-carillas-de-porcelana",
                                        desc: "Qué las desgasta y cómo el mantenimiento diario extiende su vida útil.",
                                    },
                                ].map((link) => (
                                    <Link key={link.href} href={link.href} className="border border-oro/12 rounded-xl p-5 bg-carbon-soft hover:border-oro/30 transition-colors group">
                                        <h4 className="text-crema font-manrope font-medium text-sm mb-1 group-hover:text-oro transition-colors">{link.titulo}</h4>
                                        <p className="text-crema/45 font-manrope text-xs">{link.desc}</p>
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
