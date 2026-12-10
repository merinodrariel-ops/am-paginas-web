import MencionLaNacion from "@/components/MencionLaNacion";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import BreadcrumbsSchema from "@/components/seo/BreadcrumbsSchema";
import SeoFaq from "@/components/seo/SeoFaq";

const CANONICAL = "https://www.amesteticadental.com/blog/implante-dental-sector-anterior-estetica-y-perfil-de-emergencia";
const IMG_PORTADA = "https://res.cloudinary.com/drctvgyqd/image/upload/v1796190478/blog/implante-dental-sector-anterior-am-estetica-dental.png";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "Implante Dental Sector Anterior: Estética | AM",
    description: "Perder un diente frontal exige mucho más que un tornillo: conocé cómo el manejo biológico de la encía y los pilares de zirconio logran naturalidad absoluta.",
    alternates: {
        canonical: CANONICAL,
    },
    keywords: "implante dental sector anterior, implante dental diente de adelante, estetica rosa implante dental, perfil de emergencia corona implante",
    openGraph: {
        title: "Implante dental en el sector anterior: el desafío de la encía y la estética rosa",
        description: "Cómo preservamos la tabla ósea, modelamos la encía con provisorio inmediato y usamos pilares libres de metal para que el diente frontal parezca propio.",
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
    headline: "Implante dental en el sector anterior: el desafío de la encía y la estética rosa en los dientes visibles",
    image: IMG_PORTADA,
    description: "Protocolo estético para implantes en dientes frontales: preservación alveolar, modelado del perfil de emergencia con provisorio inmediato y pilares de zirconio.",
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
        pregunta: "¿Me voy a quedar sin diente durante el tratamiento?",
        respuesta: "No. En el sector anterior planificamos una solución provisoria estética fija desde el primer día quirúrgico (siempre que la estabilidad primaria lo permita) o una alternativa fija adhesiva, para que continúes tu vida social y laboral con normalidad.",
    },
    {
        pregunta: "¿Se nota la diferencia entre el implante y mi diente natural vecino?",
        respuesta: "Con una planificación correcta del perfil de emergencia rosa, pilares libres de metal y coronas de cerámica estratificada en laboratorio propio, la integración óptica hace indistinguible cuál es el diente natural y cuál es el implante.",
    },
    {
        pregunta: "¿Se puede morder una manzana o pan duro con un implante frontal?",
        respuesta: "Durante la osteointegración inicial con el provisorio, esa pieza debe quedar libre de carga oclusal fuerte (se cortan los alimentos con cubiertos). Una vez instalada la corona definitiva y calibrada la mordida, podés masticar con normalidad y firmeza.",
    },
    {
        pregunta: "¿Qué pasa si perdí el diente hace años y el hueso se achicó?",
        respuesta: "Es habitual que exista reabsorción de la tabla ósea vestibular. En esos casos realizamos un injerto óseo o regeneración tisular guiada previa o simultánea para recuperar el volumen natural y evitar que la corona quede más larga o hundida.",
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

const WA_LINK = "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Le%C3%AD%20el%20art%C3%ADculo%20sobre%20implante%20en%20sector%20anterior%20y%20quiero%20coordinar%20una%20evaluaci%C3%B3n.";

const TIEMPOS = [
    {
        n: "01",
        titulo: "Diagnóstico clínico y Tomografía Cone Beam 3D",
        texto: "La evaluación clínica inicia en el consultorio; si el caso requiere una tomografía 3D para medir con precisión submilimétrica la tabla ósea vestibular, se indica por separado en un centro de diagnóstico.",
    },
    {
        n: "02",
        titulo: "Cirugía guiada y provisorio estético inmediato",
        texto: "Colocamos el implante con estabilidad primaria y, cuando está indicado, un provisorio sin carga oclusal que actúa como conformador tisular para esculpir la encía desde el día uno.",
    },
    {
        n: "03",
        titulo: "Período biológico de maduración (8 a 12 semanas)",
        texto: "Respetamos el tiempo real de oseointegración del titanio y consolidación de las papilas gingivales antes de tomar el registro definitivo.",
    },
    {
        n: "04",
        titulo: "Escaneo 3D del perfil de emergencia y corona cerámica definitiva",
        texto: "Copiamos digitalmente el contorno gingival maduro para que el ceramista confeccione el pilar de zirconio y la corona de porcelana pura con integración cromática exacta.",
    },
];

export default function ArticuloImplanteSectorAnterior() {
    return (
        <>
            <BreadcrumbsSchema
                items={[
                    { name: "Inicio", item: "/" },
                    { name: "Blog", item: "/blog" },
                    { name: "Implante dental en el sector anterior", item: "/blog/implante-dental-sector-anterior-estetica-y-perfil-de-emergencia" },
                ]}
            />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <Navbar />

            <main className="bg-carbon text-crema font-manrope min-h-screen">
                <section className="relative pt-40 pb-16 px-6 md:px-12">
                    <div className="absolute right-0 top-[20%] w-[500px] h-[400px] rounded-full bg-oro/4 blur-[130px] pointer-events-none" />
                    <div className="max-w-3xl mx-auto">
                        <div className="flex items-center gap-3 mb-8">
                            <Link href="/blog" className="text-crema/40 font-manrope text-xs hover:text-crema transition-colors">← Blog</Link>
                            <span className="text-crema/20 text-xs">/</span>
                            <span className="inline-block border border-oro/20 rounded-full px-3 py-1 font-manrope text-[9px] uppercase tracking-[0.25em] text-oro/70">Implantes</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
                            Implante dental en el sector anterior:{" "}
                            <span className="font-cormorant italic text-oro">el desafío de la estética rosa</span>
                        </h1>
                        <p className="text-crema/65 font-manrope text-lg font-light leading-relaxed mb-8">
                            En los dientes visibles al sonreír, colocar un implante no es solo atornillar una corona. Qué define la naturalidad de la encía, el perfil de emergencia y por qué evitar pilares metálicos.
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
                            <span>7 min de lectura</span>
                        </div>
                    </div>
                </section>

                <section className="px-6 md:px-12 pb-14">
                    <figure className="max-w-3xl mx-auto">
                        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-oro/15">
                            <Image
                                src={IMG_PORTADA}
                                alt="Componentes de implante dental de alta precisión, pilar estético y corona de porcelana en AM Estética Dental"
                                fill
                                sizes="(max-width: 768px) 100vw, 768px"
                                className="object-cover"
                                priority
                            />
                        </div>
                        <figcaption className="mt-3 font-manrope text-xs leading-relaxed text-crema/35">
                            Tornillo de titanio, pilar estético personalizado y corona cerámica: cada componente define el contorno de la encía.
                        </figcaption>
                    </figure>
                </section>

                <article className="px-6 md:px-12 pb-24">
                    <div className="max-w-3xl mx-auto space-y-12">
                        <div className="border-l-2 border-oro/30 pl-6">
                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                Perder un molar posterior es un problema funcional, pero perder un incisivo frontal afecta de inmediato la sonrisa y la seguridad al hablar. En la zona visible, el verdadero éxito clínico no se mide solo en fuerza masticatoria sino en <strong className="text-crema">estética rosa</strong>: que la encía festoneada, las papilas interdentales y el perfil de emergencia hagan que la corona parezca nacer naturalmente del tejido.
                            </p>
                        </div>

                        <section className="space-y-4">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                Por qué la zona estética es <span className="font-cormorant italic text-oro">biológicamente distinta</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                En el sector anterior superior, la tabla ósea vestibular (el hueso que mira hacia el labio) suele medir menos de un milímetro de espesor. Sin preservación alveolar ni manejo de tejido blando, ese hueso delgado colapsa tras la extracción: la encía se retrae, aparecen triángulos negros entre dientes y puede traslucirse el cuello metálico. Por eso en AM Estética Dental contemplamos los rellenos de hueso y membranas indicadas desde la primera fase quirúrgica, tal como detallamos en nuestra <Link href="/precio-implantes-dentales-buenos-aires" className="text-oro hover:text-oro-light underline underline-offset-2">guía de inversión en implantes</Link>.
                            </p>
                        </section>

                        <section className="border border-oro/20 rounded-2xl p-8 bg-carbon-soft space-y-4">
                            <h2 className="text-2xl font-manrope font-light text-crema">
                                Perfil de emergencia y <span className="font-cormorant italic text-oro">materiales libres de metal</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Un incisivo natural tiene una sección triangular en su cuello, no redonda como un tapón de cicatrización estándar. Por eso guiamos la encía durante la maduración con un provisorio anatómico personalizado y luego terminamos la restauración con componentes ópticamente naturales:
                            </p>
                            <ul className="space-y-3 text-crema/65 font-manrope text-sm leading-relaxed">
                                <li><strong className="text-crema">Pilares personalizados de zirconio o híbridos:</strong> Evitan la sombra grisácea que el titanio proyecta a través de encías finas de 1,5 a 2 mm.</li>
                                <li><strong className="text-crema">Coronas de disilicato de litio o porcelana feldespática:</strong> Cerámicas vítreas puras que replican la opalescencia y la gradación cromática de los dientes vecinos.</li>
                            </ul>
                        </section>

                        <section className="space-y-8">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                Tiempos reales y <span className="font-cormorant italic text-oro">etapas clínicas</span>
                            </h2>
                            <div className="space-y-6">
                                {TIEMPOS.map((t) => (
                                    <div key={t.n} className="flex items-start gap-4">
                                        <span className="text-oro/35 font-manrope text-xs font-medium tracking-widest pt-1.5 flex-none w-6">{t.n}</span>
                                        <div>
                                            <h3 className="text-xl font-manrope font-light text-crema mb-2">{t.titulo}</h3>
                                            <p className="text-crema/65 font-manrope text-base leading-relaxed">{t.texto}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">Dudas frecuentes</span>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-8">
                                Preguntas sobre <span className="font-cormorant italic text-oro">implantes frontales</span>
                            </h2>
                            <SeoFaq items={faqItems} />
                        </section>

                        <section className="border border-oro/20 rounded-2xl p-8 bg-carbon-soft text-center">
                            <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">Planificación quirúrgica y estética</span>
                            <h3 className="text-crema font-manrope font-light text-xl mb-4">
                                Evaluá tu implante en el sector visible
                            </h3>
                            <p className="text-crema/55 font-manrope text-sm mb-6 max-w-md mx-auto">
                                Trabajamos con sistemas Straumann® y Neodent® del Grupo Straumann en Puerto Madero, integrando cirugía de precisión con estética rosa y laboratorio propio.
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
                                    { titulo: "Implantes dentales en Buenos Aires", href: "/implantes-dentales-buenos-aires", desc: "Sistemas Straumann y Neodent, flujo digital y rehabilitación biomimética." },
                                    { titulo: "Precio de implantes dentales en Buenos Aires", href: "/precio-implantes-dentales-buenos-aires", desc: "Tabla de inversión con cirugía incluida y calculadora de financiación." },
                                    { titulo: "¿Cuánto cuesta un implante dental en Argentina?", href: "/blog/cuanto-cuesta-un-implante-dental-en-argentina", desc: "Cómo leer presupuestos y diferenciar tornillo, pilar y corona." },
                                    { titulo: "Rehabilitación oral integral", href: "/rehabilitacion-oral", desc: "Cuando la sonrisa requiere combinar implantes, encía y cerámica." },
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
