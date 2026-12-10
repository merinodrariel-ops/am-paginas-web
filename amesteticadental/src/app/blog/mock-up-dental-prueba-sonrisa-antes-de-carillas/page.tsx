import MencionLaNacion from "@/components/MencionLaNacion";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import BreadcrumbsSchema from "@/components/seo/BreadcrumbsSchema";
import SeoFaq from "@/components/seo/SeoFaq";

const CANONICAL = "https://www.amesteticadental.com/blog/mock-up-dental-prueba-sonrisa-antes-de-carillas";
const IMG_PORTADA = "https://res.cloudinary.com/drctvgyqd/image/upload/v1796190475/blog/mock-up-dental-diseno-sonrisa-am-estetica-dental.png";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "Mock-up Dental: Probá Tu Sonrisa Antes de Carillas | AM",
    description: "Descubrí qué es el mock-up dental, cómo funciona el ensayo estético en boca sin tocar el esmalte y por qué es clave para evaluar fonética y armonía facial.",
    alternates: {
        canonical: CANONICAL,
    },
    keywords: "mock up dental que es, prueba de sonrisa antes de carillas, mockup dental en boca buenos aires, ensayo estetico dental carillas",
    openGraph: {
        title: "Mock-up dental: cómo probarte tu nueva sonrisa antes de tocar un diente",
        description: "Prototipo estético en boca que te permite evaluar forma, fonética y soporte labial antes de tomar cualquier decisión irreversible.",
        url: CANONICAL,
        locale: "es_AR",
        type: "article",
        publishedTime: "2026-12-02T00:00:00-03:00",
        modifiedTime: "2026-12-04T00:00:00-03:00",
        images: [{ url: IMG_PORTADA, width: 1200, height: 675 }],
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Mock-up dental: cómo probarte tu nueva sonrisa en boca antes de tocar un solo diente",
    image: IMG_PORTADA,
    description: "Qué es el mock-up dental, cómo se transfiere a la boca sin intervenir el esmalte y por qué supera a cualquier simulación digital en pantalla.",
    author: {
        "@id": "https://www.arielmerino.com/#person",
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
    datePublished: "2026-12-02",
    dateModified: "2026-12-04",
    mainEntityOfPage: CANONICAL,
};

const faqItems = [
    {
        pregunta: "¿Duele o requiere anestesia colocarse el mock-up?",
        respuesta: "No. Es un procedimiento 100% indoloro, no invasivo y no requiere anestesia. No se utiliza torno ni se interviene ninguna estructura dental durante esta fase diagnóstica.",
    },
    {
        pregunta: "¿Puedo irme a mi casa con el mock-up puesto?",
        respuesta: "En la mayoría de los casos, la prueba se realiza durante la consulta clínica para evaluar proporciones, tomar fotografías de alta resolución y consensuar el diseño. En casos complejos de rehabilitación oclusal, podemos fijar temporalmente el ensayo para que lo pruebes unas horas en tu rutina antes de tomar la decisión definitiva.",
    },
    {
        pregunta: "¿Cuánto tiempo dura la sesión de prueba de mock-up?",
        respuesta: "Una sesión completa de registro, confección y evaluación de mock-up toma aproximadamente entre 60 y 90 minutos. Es la sesión más importante de toda la planificación estética.",
    },
    {
        pregunta: "¿El mock-up forma parte del tratamiento?",
        respuesta: "El estudio diagnóstico, el escaneo 3D y el encerado para el mock-up forman parte de la planificación clínica integral. Representan la inversión en previsibilidad que garantiza que el resultado final de tus carillas coincida con lo que aprobaste en el espejo.",
    },
];

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
        "@type": "Question",
        name: f.pregunta,
        acceptedAnswer: { "@type": "Answer", text: f.respuesta },
    })),
};

const WA_LINK = "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Le%C3%AD%20el%20art%C3%ADculo%20sobre%20el%20mock-up%20dental%20y%20quiero%20coordinar%20una%20evaluaci%C3%B3n.";

const ETAPAS = [
    {
        n: "01",
        titulo: "Fotografía de estudio, escaneo 3D y análisis facial",
        texto: "Registramos las proporciones de tu rostro en reposo, en sonrisa dinámica y en carcajada. Analizamos la curvatura del labio inferior, la exposición dental al hablar y la línea media facial.",
    },
    {
        n: "02",
        titulo: "Encerado diagnóstico (analógico o digital)",
        texto: "En nuestro laboratorio propio de alta precisión diseñamos las modificaciones anatómicas requeridas: alargamiento de bordes incisales, cierre de diastemas, corrección de rotaciones o armonización de ejes.",
    },
    {
        n: "03",
        titulo: "Traslado a la boca con matriz y resina bisacrílica",
        texto: "Con una guía flexible confeccionada a medida sobre el diseño, transferimos una resina estética provisoria sobre tus dientes naturales. En dos minutos polimeriza, se retira la guía y ves el resultado real en tu rostro.",
    },
];

export default function ArticuloMockUpDental() {
    return (
        <>
            <BreadcrumbsSchema
                items={[
                    { name: "Inicio", item: "/" },
                    { name: "Blog", item: "/blog" },
                    { name: "Mock-up dental antes de carillas", item: "/blog/mock-up-dental-prueba-sonrisa-antes-de-carillas" },
                ]}
            />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <Navbar />

            <main className="bg-carbon text-crema font-manrope min-h-screen">
                {/* ── HERO ── */}
                <section className="relative pt-40 pb-16 px-6 md:px-12">
                    <div className="absolute right-0 top-[20%] w-[500px] h-[400px] rounded-full bg-oro/4 blur-[130px] pointer-events-none" />
                    <div className="max-w-3xl mx-auto">
                        <div className="flex items-center gap-3 mb-8">
                            <Link href="/blog" className="text-crema/40 font-manrope text-xs hover:text-crema transition-colors">← Blog</Link>
                            <span className="text-crema/20 text-xs">/</span>
                            <span className="inline-block border border-oro/20 rounded-full px-3 py-1 font-manrope text-[9px] uppercase tracking-[0.25em] text-oro/70">Diagnóstico y Diseño</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
                            Mock-up dental: cómo probarte tu nueva sonrisa{" "}
                            <span className="font-cormorant italic text-oro">antes de tocar un diente</span>
                        </h1>
                        <p className="text-crema/65 font-manrope text-lg font-light leading-relaxed mb-8">
                            Qué es el ensayo estético directo en boca, por qué ninguna pantalla lo reemplaza y cómo te permite validar forma, volumen y fonética sin comprometer tu esmalte natural.
                        </p>
                        <div className="flex items-center gap-6 text-crema/35 font-manrope text-xs">
                            <span className="flex flex-col gap-1">
                                <span>Dr. Ariel Merino</span>
                                <MencionLaNacion />
                            </span>
                            <span>·</span>
                            <span>AM Estética Dental, Puerto Madero</span>
                            <span>·</span>
                            <time dateTime="2026-12-02">2 dic 2026</time>
                            <span>·</span>
                            <span>6 min de lectura</span>
                        </div>
                    </div>
                </section>

                {/* ── FOTO DE APERTURA ── */}
                <section className="px-6 md:px-12 pb-14">
                    <figure className="max-w-3xl mx-auto">
                        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-oro/15">
                            <Image
                                src={IMG_PORTADA}
                                alt="Planificación digital de diseño de sonrisa y evaluación estética 3D en AM Estética Dental Puerto Madero"
                                fill
                                sizes="(max-width: 768px) 100vw, 768px"
                                className="object-cover"
                                priority
                            />
                        </div>
                        <figcaption className="mt-3 font-manrope text-xs leading-relaxed text-crema/35">
                            Del escaneo 3D a la prueba física en boca: el diseño se aprueba en tu propio rostro antes de cualquier intervención.
                        </figcaption>
                    </figure>
                </section>

                {/* ── CONTENIDO ── */}
                <article className="px-6 md:px-12 pb-24">
                    <div className="max-w-3xl mx-auto space-y-12">
                        <div className="border-l-2 border-oro/30 pl-6">
                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                El mayor temor de quien evalúa un tratamiento estético no es la técnica ni la inversión. Es la incertidumbre del resultado: &ldquo;¿me voy a ver natural o con dientes desproporcionados?&rdquo;. En odontología de alta gama no se empieza a trabajar esperando ver cómo queda al final: la nueva arquitectura se valida en boca antes de tomar cualquier decisión irreversible.
                            </p>
                        </div>

                        <section className="space-y-8">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                Qué es un mock-up dental y <span className="font-cormorant italic text-oro">cómo se construye</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                El término viene del diseño industrial: es un prototipo a escala real. En el consultorio, consiste en una maqueta de resina bisacrílica de alta precisión que se apoya temporalmente sobre tus dientes actuales sin anestesia, sin adhesivo definitivo y sin tocar el esmalte.
                            </p>
                            <div className="space-y-6">
                                {ETAPAS.map((e) => (
                                    <div key={e.n} className="flex items-start gap-4">
                                        <span className="text-oro/35 font-manrope text-xs font-medium tracking-widest pt-1.5 flex-none w-6">{e.n}</span>
                                        <div>
                                            <h3 className="text-xl font-manrope font-light text-crema mb-2">{e.titulo}</h3>
                                            <p className="text-crema/65 font-manrope text-base leading-relaxed">{e.texto}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="border border-oro/20 rounded-2xl p-8 bg-carbon-soft space-y-4">
                            <h2 className="text-2xl font-manrope font-light text-crema">
                                Por qué una pantalla digital <span className="font-cormorant italic text-oro">no alcanza</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Una simulación 2D sobre una foto fija sirve como plano de trabajo para el profesional y el ceramista, pero la sonrisa humana es movimiento, tensión muscular y pronunciación. El mock-up en boca resuelve tres variables imposibles de validar en pantalla:
                            </p>
                            <ul className="space-y-3 text-crema/65 font-manrope text-sm leading-relaxed">
                                <li><strong className="text-crema">Soporte labial:</strong> Al sonreír y al relajar la boca, los bordes superiores deben sostener el labio en su medida justa; un milímetro de más abulta el perfil y un milímetro de menos envejece el tercio inferior del rostro.</li>
                                <li><strong className="text-crema">Fonética en tiempo real:</strong> Te pedimos contar del 50 al 70 y pronunciar sonidos con &ldquo;F&rdquo;, &ldquo;V&rdquo; y &ldquo;S&rdquo; para corroborar que el borde incisal contacte suavemente la línea húmeda del labio inferior sin silbidos.</li>
                                <li><strong className="text-crema">Evaluación gestual con luz real:</strong> Te mirás al espejo hablando y gesticulando, comprobando cómo acompaña el diseño a la línea de tus ojos y a tus facciones.</li>
                            </ul>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                Cero intervención previa: <span className="font-cormorant italic text-oro">respeto estricto al esmalte</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Al no aplicarse grabado ácido ni adhesivo permanente, el mock-up se sostiene únicamente por adaptación mecánica durante la consulta. Si querés suavizar un ángulo o acortar medio milímetro un borde, se ajusta en el acto sobre la resina. Una vez aprobado, ese prototipo se escanea y se transforma en la guía matemática obligatoria para nuestro laboratorio.
                            </p>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Cuando pasamos a <Link href="/carillas-dentales" className="text-oro hover:text-oro-light underline underline-offset-2">carillas de porcelana</Link>, trabajamos en <strong className="text-crema">dos visitas presenciales</strong> separadas por 7 a 10 días de laboratorio: en la primera se valida el mock-up, se realiza la mínima preparación guiada sobre esa misma maqueta para preservar el máximo de esmalte y te vas con provisorios estéticos; en la segunda se prueban y cementan las cerámicas definitivas.
                            </p>
                        </section>

                        {/* FAQ */}
                        <section>
                            <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">Dudas frecuentes</span>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-8">
                                Preguntas sobre el <span className="font-cormorant italic text-oro">mock-up dental</span>
                            </h2>
                            <SeoFaq items={faqItems} />
                        </section>

                        {/* CTA */}
                        <section className="border border-oro/20 rounded-2xl p-8 bg-carbon-soft text-center">
                            <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">Planificación predecible</span>
                            <h3 className="text-crema font-manrope font-light text-xl mb-4">
                                Probá tu diseño en boca antes de decidir
                            </h3>
                            <p className="text-crema/55 font-manrope text-sm mb-6 max-w-md mx-auto">
                                Evaluamos tu sonrisa en Puerto Madero con escaneo 3D y mock-up diagnóstico para que tomes cada decisión con certeza visual y clínica.
                            </p>
                            <a
                                href={WA_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-3.5 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
                            >
                                Coordinar evaluación por WhatsApp →
                            </a>
                        </section>

                        {/* Links internos */}
                        <section>
                            <span className="text-oro/50 font-manrope uppercase tracking-[0.3em] text-xs block mb-5">Seguir leyendo</span>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    { titulo: "Diseño de sonrisa en Buenos Aires", href: "/diseno-de-sonrisa", desc: "Cómo planificamos proporciones faciales y armonía dental paso a paso." },
                                    { titulo: "Carillas dentales de porcelana", href: "/carillas-dentales", desc: "Indicaciones clínicas, mínima preparación y resultados naturales." },
                                    { titulo: "Diseño de sonrisa digital: cómo funciona", href: "/blog/diseno-de-sonrisa-digital-como-funciona", desc: "El recorrido completo desde la primera foto hasta la prueba clínica." },
                                    { titulo: "Precio de carillas dentales en Buenos Aires", href: "/precio-carillas-dentales-buenos-aires", desc: "Valores de referencia en porcelana y resina con simulador de cuotas." },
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
