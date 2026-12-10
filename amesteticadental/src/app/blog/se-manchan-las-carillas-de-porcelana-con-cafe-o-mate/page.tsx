import MencionLaNacion from "@/components/MencionLaNacion";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import BreadcrumbsSchema from "@/components/seo/BreadcrumbsSchema";
import SeoFaq from "@/components/seo/SeoFaq";

const CANONICAL = "https://www.amesteticadental.com/blog/se-manchan-las-carillas-de-porcelana-con-cafe-o-mate";
const IMG_PORTADA = "https://res.cloudinary.com/drctvgyqd/image/upload/v1796190477/blog/carillas-porcelana-brillo-vitreo-am-estetica-dental.png";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "¿Se Manchan las Carillas de Porcelana con Café o Mate? | AM",
    description: "Por qué las carillas de porcelana no se tiñen con café, té ni mate gracias a su estructura vítrea, y cómo cuidar los márgenes para mantener el brillo.",
    alternates: {
        canonical: CANONICAL,
    },
    keywords: "se manchan las carillas de porcelana, carillas dentales mate cafe vino, como limpiar carillas de porcelana, manchas en carillas de ceramica",
    openGraph: {
        title: "¿Se manchan las carillas de porcelana con el mate, café o vino tinto?",
        description: "La diferencia física entre la cerámica vitrificada al horno y la resina compuesta, y qué pastas dentales evitar para no opacar el glaseado.",
        url: CANONICAL,
        locale: "es_AR",
        type: "article",
        publishedTime: "2026-12-02T00:00:00-03:00",
        modifiedTime: "2026-12-02T00:00:00-03:00",
        images: [{ url: IMG_PORTADA, width: 1200, height: 675 }],
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "¿Se manchan las carillas de porcelana con el mate, café o vino tinto? La física de la cerámica",
    image: IMG_PORTADA,
    description: "Por qué la porcelana glaseada es impermeable a los pigmentos de mate, café y vino, qué pasa en la línea de cementación y por qué las pastas abrasivas dañan el brillo.",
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
        pregunta: "¿Tengo que lavarme los dientes inmediatamente después de tomar mate o café?",
        respuesta: "No hace falta correr al baño tras cada mate. Un hábito simple y efectivo es tomar un sorbo de agua fresca para enjuagar la cavidad bucal y arrastrar el exceso de taninos. El cepillado regular dos a tres veces al día es suficiente.",
    },
    {
        pregunta: "¿Si fumo tabaco o habanos se manchan las carillas?",
        respuesta: "La porcelana no se tiñe internamente con la nicotina ni el alquitrán. Sin embargo, el humo sí pigmenta los dientes naturales vecinos o inferiores y puede teñir placa acumulada en el borde gingival, además de perjudicar la salud de las encías.",
    },
    {
        pregunta: "¿Qué pasa si mis dientes naturales de abajo se manchan y las carillas no?",
        respuesta: "Es frecuente tener carillas de porcelana en el arco superior y dientes naturales abajo. Con los años, los inferiores pueden oscurecerse por mate o café; se resuelve con un blanqueamiento ambulatorio supervisado en la arcada inferior para mantener la armonía cromática.",
    },
    {
        pregunta: "¿Se puede recuperar el brillo si se opacó por usar una pasta abrasiva?",
        respuesta: "Si el desgaste del glaseado es leve, en el consultorio se realiza un pulido mecánico progresivo con copas y pastas diamantadas específicas para devolver la reflexión natural de la luz.",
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

const WA_LINK = "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Le%C3%AD%20el%20art%C3%ADculo%20sobre%20manchas%20y%20cuidados%20de%20carillas%20de%20porcelana%20y%20quiero%20consultar%20por%20mi%20caso.";

export default function ArticuloManchasCarillas() {
    return (
        <>
            <BreadcrumbsSchema
                items={[
                    { name: "Inicio", item: "/" },
                    { name: "Blog", item: "/blog" },
                    { name: "¿Se manchan las carillas de porcelana?", item: "/blog/se-manchan-las-carillas-de-porcelana-con-cafe-o-mate" },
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
                            <span className="inline-block border border-oro/20 rounded-full px-3 py-1 font-manrope text-[9px] uppercase tracking-[0.25em] text-oro/70">Cuidados y Mantenimiento</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
                            ¿Se manchan las carillas de porcelana{" "}
                            <span className="font-cormorant italic text-oro">con mate, café o vino?</span>
                        </h1>
                        <p className="text-crema/65 font-manrope text-lg font-light leading-relaxed mb-8">
                            Qué ocurre a nivel molecular en una cerámica glaseada al horno, por qué suele confundirse con la resina compuesta y qué cuidados simples preservan el margen gingival impecable.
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

                <section className="px-6 md:px-12 pb-14">
                    <figure className="max-w-3xl mx-auto">
                        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-oro/15">
                            <Image
                                src={IMG_PORTADA}
                                alt="Set de carillas de porcelana de alta translucidez y brillo vítreo inalterable en AM Estética Dental"
                                fill
                                sizes="(max-width: 768px) 100vw, 768px"
                                className="object-cover"
                                priority
                            />
                        </div>
                        <figcaption className="mt-3 font-manrope text-xs leading-relaxed text-crema/35">
                            El glaseado cerámico sella la porcelana en horno a más de 800 °C, logrando una superficie impermeable sin poros.
                        </figcaption>
                    </figure>
                </section>

                <article className="px-6 md:px-12 pb-24">
                    <div className="max-w-3xl mx-auto space-y-12">
                        <div className="border-l-2 border-oro/30 pl-6">
                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                En Argentina y Uruguay es una de las primeras dudas en la consulta: tomar mate a diario, café espresso o vino tinto el fin de semana, ¿tiñe las carillas? La respuesta clínica es directa: <strong className="text-crema">las carillas de porcelana no se manchan ni cambian de color</strong>. Mantienen su tono, brillo y translucidez intactos desde el primer día.
                            </p>
                        </div>

                        <section className="border border-oro/20 rounded-2xl p-8 bg-carbon-soft space-y-5">
                            <h2 className="text-2xl font-manrope font-light text-crema">
                                Porcelana vs. resina: <span className="font-cormorant italic text-oro">vidrio impermeable frente a polímero</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Cuando alguien cuenta que &ldquo;a un conocido se le pusieron amarillas las carillas con el café&rdquo;, casi siempre se refiere a <Link href="/carillas-de-porcelana-vs-resina" className="text-oro hover:text-oro-light underline underline-offset-2">carillas de resina compuesta</Link>, no de porcelana.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="border border-oro/15 rounded-xl p-5 bg-carbon">
                                    <h3 className="text-crema font-medium text-sm mb-2">Porcelana dental glaseada</h3>
                                    <p className="text-crema/60 text-xs leading-relaxed">Cocida a más de 800 °C, forma una capa vítrea continua sin poros. Los taninos del mate o del vino resbalan sobre la superficie sin penetrar.</p>
                                </div>
                                <div className="border border-oro/15 rounded-xl p-5 bg-carbon">
                                    <h3 className="text-crema font-medium text-sm mb-2">Resina compuesta (composite)</h3>
                                    <p className="text-crema/60 text-xs leading-relaxed">Es un polímero orgánico con sorción acuosa y microporosidad: con el paso de 2 o 3 años absorbe pigmentos oscuros si no se repule periódicamente.</p>
                                </div>
                            </div>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                Dónde sí puede aparecer sombra: <span className="font-cormorant italic text-oro">el margen de cementación</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Aunque el cuerpo cerámico sea inalterable, existe una unión microscópica de pocas micras entre el diente y la carilla. Si el ajuste marginal es impreciso o se descuida el hilo dental diario, en esa línea puede acumularse placa pigmentada. En AM Estética Dental controlamos el sellado bajo magnificación óptica para evitar escalones que retengan pigmentos.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                El enemigo real del brillo: <span className="font-cormorant italic text-oro">las pastas &ldquo;blanqueadoras&rdquo;</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Muchas personas intentan reforzar el blanco usando pastas blanqueadoras comerciales, bicarbonato o carbón activado. Esas fórmulas actúan por abrasión mecánica y <strong className="text-crema">rayan el glaseado vítreo</strong>, dejando la cerámica opaca y más propensa a retener placa. La indicación correcta es usar pastas tradicionales de baja abrasividad (RDA menor a 70), cepillo suave y profilaxis profesional semestral con pulido específico para cerámica.
                            </p>
                        </section>

                        <section>
                            <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">Dudas frecuentes</span>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-8">
                                Preguntas sobre <span className="font-cormorant italic text-oro">cuidados cotidianos</span>
                            </h2>
                            <SeoFaq items={faqItems} />
                        </section>

                        <section className="border border-oro/20 rounded-2xl p-8 bg-carbon-soft text-center">
                            <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">Estabilidad cromática real</span>
                            <h3 className="text-crema font-manrope font-light text-xl mb-4">
                                ¿Querés evaluar qué material se adapta mejor a tus hábitos?
                            </h3>
                            <p className="text-crema/55 font-manrope text-sm mb-6 max-w-md mx-auto">
                                Te asesoramos en Puerto Madero sobre porcelana feldespática, disilicato de litio o micro-diseño según tu caso clínico y expectativas de mantenimiento.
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
                                    { titulo: "Carillas de porcelana vs resina", href: "/carillas-de-porcelana-vs-resina", desc: "Comparativa de color, desgaste superficial, vida útil e inversión." },
                                    { titulo: "¿Cuánto duran las carillas de porcelana?", href: "/blog/cuanto-duran-las-carillas-de-porcelana", desc: "Por qué superan los 15 años cuando se cuida la adhesión y la oclusión." },
                                    { titulo: "Cómo blanquear los dientes sin dañar el esmalte", href: "/blog/como-blanquear-los-dientes-sin-danar-el-esmalte", desc: "Blanqueamiento ambulatorio seguro para dientes naturales vecinos." },
                                    { titulo: "Precio de carillas dentales en Buenos Aires", href: "/precio-carillas-dentales-buenos-aires", desc: "Tabla de valores y calculadora de financiación en cuotas." },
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
