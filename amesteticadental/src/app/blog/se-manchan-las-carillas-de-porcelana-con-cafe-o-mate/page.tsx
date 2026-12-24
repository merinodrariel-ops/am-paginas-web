import MencionLaNacion from "@/components/MencionLaNacion";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import BreadcrumbsSchema from "@/components/seo/BreadcrumbsSchema";
import SeoFaq from "@/components/seo/SeoFaq";

const CANONICAL = "https://www.amesteticadental.com/blog/se-manchan-las-carillas-de-porcelana-con-cafe-o-mate";
const IMG_PORTADA = "https://res.cloudinary.com/drctvgyqd/image/upload/v1796190477/blog/carillas-porcelana-brillo-vitreo-am-estetica-dental.png";

const TITLE = "Carillas de porcelana: ¿se manchan con café o mate? | AM";
const DESCRIPTION = "Las carillas de porcelana suelen conservar bien su color. Conocé qué puede mancharse en los bordes, cuándo consultar y cómo cuidar el brillo.";
const HEADLINE = "¿El café o el mate manchan las carillas de porcelana?";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: TITLE,
    description: DESCRIPTION,
    alternates: {
        canonical: CANONICAL,
    },
    keywords: "se manchan las carillas de porcelana, carillas dentales mate cafe vino, como limpiar carillas de porcelana, manchas en carillas de ceramica",
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: CANONICAL,
        locale: "es_AR",
        type: "article",
        publishedTime: "2026-12-02T00:00:00-03:00",
        modifiedTime: "2026-12-24T00:00:00-03:00",
        images: [{ url: IMG_PORTADA, width: 1200, height: 675 }],
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: HEADLINE,
    image: IMG_PORTADA,
    description: DESCRIPTION,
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
    dateModified: "2026-12-24",
    mainEntityOfPage: CANONICAL,
};

const faqItems = [
    {
        pregunta: "¿Tengo que cepillarme después de cada café o mate?",
        respuesta: "Podés tomar un poco de agua después. Los hábitos más importantes son el cepillado diario con pasta fluorada y la higiene entre los dientes.",
    },
    {
        pregunta: "¿El tabaco puede cambiar el aspecto de mi sonrisa si tengo carillas?",
        respuesta: "El tabaco puede pigmentar los dientes naturales y favorecer depósitos superficiales. Si ves una marca cerca de la encía, conviene revisar en qué parte se produjo el cambio.",
    },
    {
        pregunta: "¿Puedo blanquear los dientes naturales si ya tengo carillas?",
        respuesta: "Un blanqueamiento actúa sobre los dientes naturales y el tono de las carillas se mantiene durante ese tratamiento. El odontólogo puede evaluar si al aclarar los dientes naturales quedaría una diferencia de color visible.",
    },
    {
        pregunta: "¿Se puede recuperar el brillo si la porcelana se ve opaca?",
        respuesta: "Depende de la causa. En el consultorio se revisa si hay depósitos, una superficie que pueda pulirse o un problema en la restauración que requiera otro tratamiento.",
    },
    {
        pregunta: "¿Cuándo conviene revisar una mancha?",
        respuesta: "Consultá si persiste, aumenta o aparece junto con sensibilidad, un borde áspero o una molestia al morder.",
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
                        <h1 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">{HEADLINE}</h1>
                        <p className="text-crema/65 font-manrope text-lg font-light leading-relaxed mb-8">
                            La porcelana dental suele conservar bien el color. Si aparece una marca o una diferencia de tono, conviene revisar la superficie de la carilla, la unión con el diente y el color de los dientes vecinos.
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
                            <span>3 min de lectura</span>
                        </div>
                    </div>
                </section>

                <section className="px-6 md:px-12 pb-14">
                    <figure className="max-w-3xl mx-auto">
                        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-oro/15">
                            <Image
                                src={IMG_PORTADA}
                                alt="Carillas de porcelana con brillo y translucidez en AM Estética Dental"
                                fill
                                sizes="(max-width: 768px) 100vw, 768px"
                                className="object-cover"
                                priority
                            />
                        </div>
                        <figcaption className="mt-3 font-manrope text-xs leading-relaxed text-crema/35">
                            Carillas de porcelana con acabado brillante antes de su colocación.
                        </figcaption>
                    </figure>
                </section>

                <article className="px-6 md:px-12 pb-24">
                    <div className="max-w-3xl mx-auto space-y-12">
                        <section className="space-y-4">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                Cómo responden la porcelana y la resina al café y al vino
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                En estudios de laboratorio, las cerámicas dentales evaluadas tendieron a conservar mejor su color que la resina compuesta. El tipo de cerámica y el acabado de la superficie también influyen. Por eso, la estabilidad del color es una ventaja de la porcelana, y la apariencia de una carilla puede variar con el tiempo.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                Qué revisar si aparece una línea oscura cerca de la encía
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                En la unión entre el diente y la carilla pueden acumularse placa y pigmentos. Si la línea persiste, una revisión clínica permite distinguir una mancha superficial de un cambio en el borde que necesite atención. Mirar la zona de cerca también ayuda a identificar si el color que cambió pertenece al diente vecino.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                Cómo cuidar el brillo de las carillas
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Usá un cepillo suave y una pasta fluorada de baja abrasividad que te recomiende tu odontólogo. Mantené la higiene entre los dientes y consultá si notás un cambio de textura, brillo o color. En el control se puede evaluar si corresponde una limpieza, un pulido u otro tratamiento.
                            </p>
                        </section>

                        <section>
                            <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">Dudas frecuentes</span>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-8">
                                Preguntas frecuentes sobre el color de las carillas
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
                                    { titulo: "¿Cuánto duran las carillas de porcelana?", href: "/blog/cuanto-duran-las-carillas-de-porcelana", desc: "Vida útil y factores que influyen en la duración." },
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
