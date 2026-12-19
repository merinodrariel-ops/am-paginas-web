import MencionLaNacion from "@/components/MencionLaNacion";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import BreadcrumbsSchema from "@/components/seo/BreadcrumbsSchema";
import SeoFaq from "@/components/seo/SeoFaq";

const CANONICAL = "https://www.amesteticadental.com/blog/gingivectomia-estetica-sonrisa-gingival-carillas";
const IMG_PORTADA = "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/rehabilitacion-completa-sonrisa/carillas-coronas-arcada-superior-antes-despues-intraoral-rehabilitacion-dr-ariel-merino-am-estetica-dental-puerto-madero-buenos-aires.png";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "Gingivectomía Estética y Sonrisa Gingival: Guía Clínica | AM",
    description: "Por qué nivelar la encía suele ser el primer paso antes de colocar carillas, cómo se planifica la armonía gingival y los tiempos reales de cicatrización.",
    alternates: {
        canonical: CANONICAL,
    },
    keywords: "gingivectomia estetica buenos aires, sonrisa gingival antes y despues, recorte de encia para carillas, gingivectomia recuperacion y cuidados",
    openGraph: {
        title: "Gingivectomía estética y sonrisa gingival: el paso previo a las carillas",
        description: "Cuando el diente no es corto sino que está cubierto por encía: proporciones reales, contorno de cenit y las 2 a 4 semanas de maduración biológica.",
        url: CANONICAL,
        locale: "es_AR",
        type: "article",
        publishedTime: "2026-12-02T00:00:00-03:00",
        modifiedTime: "2026-12-02T00:00:00-03:00",
        images: [{ url: IMG_PORTADA, width: 1200, height: 800 }],
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Gingivectomía estética y sonrisa gingival: por qué recortar encías suele ser el primer paso antes de las carillas",
    image: IMG_PORTADA,
    description: "Cómo distinguir un diente corto de una erupción pasiva alterada, cómo se realiza la gingivectomía estética y por qué esperar de 2 a 4 semanas antes de cementar carillas.",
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
    dateModified: "2026-12-02",
    mainEntityOfPage: CANONICAL,
};

const faqItems = [
    {
        pregunta: "¿La encía puede volver a crecer después de recortarla?",
        respuesta: "Si el procedimiento se planifica respetando el ancho biológico (el espacio natural que la encía necesita entre el hueso y el margen), el resultado es estable y la encía no vuelve a cubrir el diente.",
    },
    {
        pregunta: "¿Se hace siempre antes de colocar carillas?",
        respuesta: "No siempre. Solo está indicada cuando existe sonrisa gingival, márgenes asimétricos o dientes cubiertos por exceso de tejido gingival. Si la arquitectura rosa ya es armónica, se avanza directamente al diseño.",
    },
    {
        pregunta: "¿Se nota algo extraño durante las 2 a 4 semanas de cicatrización?",
        respuesta: "La recuperación inicial es rápida y benigna. La encía recupera su tono rosado pálido en pocos días y, si hace falta, podés llevar provisorios estéticos o un mock-up mientras madura el margen definitivo.",
    },
    {
        pregunta: "¿Duele el procedimiento o el postoperatorio?",
        respuesta: "Se realiza con anestesia local de precisión en una sesión ambulatoria de 45 a 60 minutos sin dolor. En los primeros 1 a 2 días puede sentirse una irritación leve similar a un roce con alimento crujiente, controlada con analgésicos comunes.",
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

const WA_LINK = "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Le%C3%AD%20el%20art%C3%ADculo%20sobre%20gingivectom%C3%ADa%20est%C3%A9tica%20y%20quiero%20evaluar%20mi%20sonrisa.";

export default function ArticuloGingivectomiaEstetica() {
    return (
        <>
            <BreadcrumbsSchema
                items={[
                    { name: "Inicio", item: "/" },
                    { name: "Blog", item: "/blog" },
                    { name: "Gingivectomía estética y sonrisa gingival", item: "/blog/gingivectomia-estetica-sonrisa-gingival-carillas" },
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
                            <span className="inline-block border border-oro/20 rounded-full px-3 py-1 font-manrope text-[9px] uppercase tracking-[0.25em] text-oro/70">Diseño de Sonrisa</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
                            Gingivectomía estética y sonrisa gingival:{" "}
                            <span className="font-cormorant italic text-oro">el primer paso antes de las carillas</span>
                        </h1>
                        <p className="text-crema/65 font-manrope text-lg font-light leading-relaxed mb-8">
                            Muchas veces el diente no es corto: está cubierto por encía. Cómo se evalúa la proporción dental, cómo se nivela el margen gingival y por qué respetar las 2 a 4 semanas de cicatrización.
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
                            <span>5 min de lectura</span>
                        </div>
                    </div>
                </section>

                <section className="px-6 md:px-12 pb-14">
                    <figure className="max-w-3xl mx-auto">
                        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-oro/15">
                            <Image
                                src={IMG_PORTADA}
                                alt="Armonización de arquitectura gingival y carillas cerámicas en AM Estética Dental Puerto Madero"
                                fill
                                sizes="(max-width: 768px) 100vw, 768px"
                                className="object-cover"
                                priority
                            />
                        </div>
                        <figcaption className="mt-3 font-manrope text-xs leading-relaxed text-crema/35">
                            Caso clínico real: nivelación del marco gingival y rehabilitación superior para devolver proporciones naturales.
                        </figcaption>
                    </figure>
                </section>

                <article className="px-6 md:px-12 pb-24">
                    <div className="max-w-3xl mx-auto space-y-12">
                        <div className="border-l-2 border-oro/30 pl-6">
                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                Muchos pacientes consultan pidiendo alargar sus dientes con carillas porque los ven pequeños y cuadrados. Al medirlos en el consultorio descubrimos a menudo que <strong className="text-crema">el diente no es corto: está parcialmente tapado por la encía</strong>. Alargar hacia abajo un diente ya cubierto por arriba empeora la proporción y choca con la mordida; la solución biológica empieza nivelando el marco gingival.
                            </p>
                        </div>

                        <section className="space-y-4">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                El marco del cuadro: <span className="font-cormorant italic text-oro">proporción y cenit gingival</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Un incisivo central armónico respeta una relación ancho/alto cercana al 75–80%. Cuando se muestran más de 3 o 4 milímetros de encía al sonreír o los dientes parecen cortos, suele existir una <strong className="text-crema">erupción pasiva alterada</strong> (esmalte sano oculto bajo la encía) o una asimetría entre ambos lados. Si se colocan carillas sin corregir esa línea primero, la asimetría queda copiada en la porcelana.
                            </p>
                        </section>

                        <section className="border border-oro/20 rounded-2xl p-8 bg-carbon-soft space-y-4">
                            <h2 className="text-2xl font-manrope font-light text-crema">
                                Tiempos biológicos reales: <span className="font-cormorant italic text-oro">2 a 4 semanas de maduración</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Prometer recortar encías el lunes y cementar carillas de porcelana el miércoles es un error clínico serio. La encía es tejido vivo con una secuencia biológica estricta:
                            </p>
                            <ul className="space-y-3 text-crema/65 font-manrope text-sm leading-relaxed">
                                <li><strong className="text-crema">Días 3 a 5:</strong> Desinflamación inicial y recuperación superficial del tejido.</li>
                                <li><strong className="text-crema">Semanas 2 a 4:</strong> El epitelio sella y el margen gingival madura en su posición definitiva. Recién entonces escaneamos en 3D y pasamos a laboratorio para evitar retracciones futuras que expongan el borde de la carilla.</li>
                            </ul>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                Cómo es la sesión y <span className="font-cormorant italic text-oro">su recuperación</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Con fotografía digital y escaneo previo definimos cuántos milímetros sobran en cada pieza. Bajo anestesia local, en una sesión ambulatoria de 45 a 60 minutos, remodelamos el contorno gingival (y regularizamos el reborde óseo si el espacio biológico lo exige) sin puntos visibles. El postoperatorio requiere cepillo ultrasuave, enjuague indicado sin alcohol y evitar comidas muy calientes o ácidas las primeras 48 horas. Podés ver un resultado documentado en nuestro <Link href="/casos/carillas-resina-diseno-sonrisa-gingivectomia-laser" className="text-oro hover:text-oro-light underline underline-offset-2">caso clínico de gingivectomía y diseño de sonrisa</Link>.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                ¿En qué casos se puede remodelar la encía con láser?
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Si al sonreír se ve mucha encía o algunos dientes parecen cortos, el primer paso es entender de dónde viene esa proporción. A veces el tejido cubre parte del diente. También pueden influir la posición de los dientes, el movimiento del labio o la forma del maxilar. La evaluación permite distinguir esas causas y saber si remodelar la encía tiene sentido.
                            </p>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Cuando el cambio puede limitarse al tejido de la encía, el láser de diodo es una de las herramientas que podemos usar para ajustar su contorno. Antes de elegir la técnica revisamos la salud de la encía y su relación con el hueso. Si también hay carillas en el plan, primero controlamos cómo se estabiliza el margen de la encía. En AM solemos prever entre dos y cuatro semanas antes del escaneo definitivo o el cementado, según lo que veamos en el control.
                            </p>
                        </section>

                        <figure style={{ width: "100%", maxWidth: 340, margin: "24px auto" }}>
                          <video
                            src="https://res.cloudinary.com/drctvgyqd/video/upload/w_720,c_limit,q_auto:good,vc_h264,ac_aac/v1797715328/editorial/gingivectomia-laser-ariel-merino-voz.mp4"
                            poster="https://res.cloudinary.com/drctvgyqd/video/upload/so_1,w_680,c_limit/v1797715328/editorial/gingivectomia-laser-ariel-merino-voz.jpg"
                            aria-label="El Dr. Ariel Merino explica cuándo se usa el láser de diodo en la encía"
                            controls
                            playsInline
                            preload="none"
                            style={{ display: "block", width: "100%", height: "auto", aspectRatio: "9 / 16", border: 0, borderRadius: 8, background: "#141414" }}
                          />
                          <figcaption style={{ fontSize: 14, marginTop: 8 }}>
                            Video de 26 segundos sobre cuándo puede indicarse el láser.{" "}
                            <a href="https://www.youtube.com/shorts/PWPWq2ZsY44" style={{ textDecoration: "underline" }}>
                              Ver en YouTube
                            </a>
                          </figcaption>
                        </figure>

                        <section>
                            <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">Dudas frecuentes</span>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-8">
                                Preguntas sobre <span className="font-cormorant italic text-oro">gingivectomía estética</span>
                            </h2>
                            <SeoFaq items={faqItems} />
                        </section>

                        <section className="border border-oro/20 rounded-2xl p-8 bg-carbon-soft text-center">
                            <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">Arquitectura rosa y blanca</span>
                            <h3 className="text-crema font-manrope font-light text-xl mb-4">
                                Evaluemos la proporción real de tu sonrisa
                            </h3>
                            <p className="text-crema/55 font-manrope text-sm mb-6 max-w-md mx-auto">
                                En una valoración clínica medimos tus márgenes gingivales y definimos si con un contorno periodontal ya recuperás la armonía o si conviene combinarlo con carillas.
                            </p>
                            <a
                                href={WA_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-3.5 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
                            >
                                Agendar evaluación por WhatsApp →
                            </a>
                        </section>

                        <section>
                            <span className="text-oro/50 font-manrope uppercase tracking-[0.3em] text-xs block mb-5">Seguir leyendo</span>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    { titulo: "Caso real: carillas de resina y gingivectomía láser", href: "/casos/carillas-resina-diseno-sonrisa-gingivectomia-laser", desc: "Resultado clínico documentado nivelando encía y proporciones dentales." },
                                    { titulo: "Periodoncia y estética gingival en Buenos Aires", href: "/periodoncia-precio-buenos-aires", desc: "Abordaje periodontal previo y criterios de inversión." },
                                    { titulo: "Mock-up dental: prueba en boca antes de carillas", href: "/blog/mock-up-dental-prueba-sonrisa-antes-de-carillas", desc: "Cómo validamos el diseño final tras la cicatrización gingival." },
                                    { titulo: "Carillas dentales en Puerto Madero", href: "/carillas-dentales", desc: "Mínima preparación, porcelana de laboratorio propio y casos reales." },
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
