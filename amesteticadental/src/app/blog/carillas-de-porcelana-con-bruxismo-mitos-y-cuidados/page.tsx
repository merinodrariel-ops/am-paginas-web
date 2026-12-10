import MencionLaNacion from "@/components/MencionLaNacion";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import BreadcrumbsSchema from "@/components/seo/BreadcrumbsSchema";
import SeoFaq from "@/components/seo/SeoFaq";

const CANONICAL = "https://www.amesteticadental.com/blog/carillas-de-porcelana-con-bruxismo-mitos-y-cuidados";
const IMG_PORTADA = "https://res.cloudinary.com/drctvgyqd/image/upload/v1796190476/blog/carillas-bruxismo-placa-descarga-am-estetica-dental.png";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "Carillas de Porcelana con Bruxismo: Guía Real | AM",
    description: "Si sufrís de bruxismo y querés mejorar tu sonrisa, conocé cómo las carillas de porcelana devuelven la anatomía perdida y la protección nocturna obligatoria.",
    alternates: {
        canonical: CANONICAL,
    },
    keywords: "carillas de porcelana con bruxismo, se pueden poner carillas si tengo bruxismo, placa de relajacion rigida para carillas, desgaste dental por bruxismo y carillas",
    openGraph: {
        title: "Carillas de porcelana y bruxismo: ¿se pueden colocar si apretás los dientes?",
        description: "Cómo devolver la guía canina y la longitud dental perdida por el bruxismo con cerámica de alta resistencia y placa rígida termocurada.",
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
    headline: "Carillas de porcelana y bruxismo: ¿se pueden colocar si apretás los dientes por la noche?",
    image: IMG_PORTADA,
    description: "Análisis biomecánico sobre el uso de carillas de porcelana en pacientes con bruxismo, por qué la resina falla frente al apretamiento y el rol obligatorio de la placa rígida.",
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
        pregunta: "¿Si me aplico toxina botulínica en el masetero puedo evitar la placa?",
        respuesta: "No. Aunque la toxina botulínica es un coadyuvante útil para bajar la potencia muscular y la hipertrofia del masetero, no reemplaza la protección mecánica nocturna. La placa rígida calibrada es el seguro de vida de tus carillas.",
    },
    {
        pregunta: "¿Se pueden despegar las carillas por la fuerza del bruxismo?",
        respuesta: "Una carilla correctamente grabada y cementada sobre esmalte forma un monobloque muy estable y no se despega con facilidad. Cuando hay sobrecarga extrema sin protección nocturna, el riesgo es un microastillamiento en el borde por fatiga acumulada. Por eso calibramos la oclusión con rigor.",
    },
    {
        pregunta: "¿Qué pasa si una noche me olvido de usar la placa?",
        respuesta: "Olvidarla una noche puntual de viaje no rompe el tratamiento de inmediato. La fatiga cerámica es acumulativa: el problema aparece cuando se duerme semanas o meses sin protección frente al apretamiento.",
    },
    {
        pregunta: "¿Las carillas devuelven juventud al rostro cuando hubo desgaste?",
        respuesta: "Sí. Al reponer los milímetros de estructura dental perdidos, se restablece la altura del tercio inferior de la cara (dimensión vertical), suavizando las comisuras labiales y eliminando el aspecto acortado de la sonrisa.",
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

const WA_LINK = "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Tengo%20bruxismo%20y%20le%C3%AD%20el%20art%C3%ADculo%20sobre%20carillas%20de%20porcelana.%20Quiero%20evaluar%20mi%20caso.";

const PROTOCOLO = [
    {
        n: "01",
        titulo: "Evaluación de la Articulación Temporomandibular (ATM)",
        texto: "Comprobamos estabilidad articular, ausencia de chasquidos agudos y tensión muscular antes de planificar cualquier cambio en los bordes.",
    },
    {
        n: "02",
        titulo: "Mock-up y restablecimiento de la guía canina",
        texto: "Diseñamos el largo y el volumen respetando el espacio libre interoclusal para devolver a los caninos su función de freno lateral protector.",
    },
    {
        n: "03",
        titulo: "Mínima preparación biológica sobre esmalte",
        texto: "Conservamos la máxima cantidad de esmalte sano: ahí es donde la adhesión cerámica logra la mayor resistencia biomecánica.",
    },
    {
        n: "04",
        titulo: "Entrega de placa neuromiorrelajante rígida calibrada",
        texto: "Al finalizar la cementación de las porcelanas, registramos la mordida definitiva y entregamos una placa rígida termocurada con pistas de desoclusión a medida.",
    },
];

export default function ArticuloCarillasBruxismo() {
    return (
        <>
            <BreadcrumbsSchema
                items={[
                    { name: "Inicio", item: "/" },
                    { name: "Blog", item: "/blog" },
                    { name: "Carillas de porcelana con bruxismo", item: "/blog/carillas-de-porcelana-con-bruxismo-mitos-y-cuidados" },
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
                            <span className="inline-block border border-oro/20 rounded-full px-3 py-1 font-manrope text-[9px] uppercase tracking-[0.25em] text-oro/70">Carillas y Bruxismo</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
                            Carillas de porcelana y bruxismo:{" "}
                            <span className="font-cormorant italic text-oro">¿se pueden colocar si apretás los dientes?</span>
                        </h1>
                        <p className="text-crema/65 font-manrope text-lg font-light leading-relaxed mb-8">
                            Por qué el bruxismo no las contraindica sino que muchas veces las vuelve necesarias para recuperar la anatomía perdida, qué cerámica resiste y la regla de oro de la placa rígida nocturna.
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
                                alt="Placa neuromiorrelajante rígida de precisión con estuche personalizado AM Estética Dental en Puerto Madero"
                                fill
                                sizes="(max-width: 768px) 100vw, 768px"
                                className="object-cover"
                                priority
                            />
                        </div>
                        <figcaption className="mt-3 font-manrope text-xs leading-relaxed text-crema/35">
                            La placa miorrelajante rígida calibrada protege el monobloque cerámico durante las descargas nocturnas de apretamiento.
                        </figcaption>
                    </figure>
                </section>

                <article className="px-6 md:px-12 pb-24">
                    <div className="max-w-3xl mx-auto space-y-12">
                        <div className="border-l-2 border-oro/30 pl-6">
                            <p className="text-crema/70 font-manrope text-base leading-relaxed">
                                Muchos pacientes llegan al consultorio con una paradoja clara: el bruxismo les acortó los bordes incisales y les envejeció la sonrisa, pero dudan en rehabilitarla por miedo a romper las carillas con su propia mordida. La respuesta clínica es directa: <strong className="text-crema">sí, podés colocarte carillas de porcelana teniendo bruxismo</strong>, siempre que el caso se planifique con criterio biomecánico y se proteja con una placa rígida nocturna.
                            </p>
                        </div>

                        <section className="space-y-4">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                Cómo el bruxismo acorta <span className="font-cormorant italic text-oro">y desgasta tu sonrisa</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Al rechinar durante el sueño se generan fuerzas excéntricas laterales sin el freno consciente de la masticación despierta. Con los años se pierde la guía canina (los caninos dejan de proteger al sector frontal), los bordes centrales se emparejan en una línea recta envejecida y queda expuesta la dentina interna, más blanda y amarillenta.
                            </p>
                        </section>

                        <section className="border border-oro/20 rounded-2xl p-8 bg-carbon-soft space-y-4">
                            <h2 className="text-2xl font-manrope font-light text-crema">
                                Porcelana de alta resistencia <span className="font-cormorant italic text-oro">vs. resinas directas</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                En pacientes con carga oclusal intensa, la elección del material define la durabilidad del tratamiento:
                            </p>
                            <ul className="space-y-3 text-crema/65 font-manrope text-sm leading-relaxed">
                                <li><strong className="text-crema">Resinas compuestas (composite):</strong> Aunque sirven muy bien para correcciones cosméticas en mordidas estables, su matriz polimérica tiende a descascararse o perder filo incisal en pocos meses bajo fricción nocturna severa.</li>
                                <li><strong className="text-crema">Porcelana de laboratorio (disilicato de litio / feldespática):</strong> Supera los 400 MPa de resistencia a la flexión y, al cementarse sobre esmalte con grabado ácido y silano, actúa como un <strong className="text-crema">monobloque biomecánico</strong> que disipa las cargas como el esmalte natural sano.</li>
                            </ul>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                Placa de descarga rígida: <span className="font-cormorant italic text-oro">nunca férulas blandas</span>
                            </h2>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Las férulas blandas de silicona de farmacia están contraindicadas para el bruxismo: al ceder bajo presión estimulan el reflejo de apretamiento del sistema nervioso central. Para proteger tu inversión necesitás una <Link href="/placas-neuromiorrelajantes-bruxismo" className="text-oro hover:text-oro-light underline underline-offset-2">placa neuromiorrelajante rígida</Link> de acrílico termocurado o fresado digital, con pistas de desoclusión canina calibradas y ajuste pasivo.
                            </p>
                            <p className="text-crema/65 font-manrope text-base leading-relaxed">
                                Durante el día, en cambio, podés comer carne, manzana en trozos y alimentos consistentes con normalidad: tu propio ligamento periodontal regula la fuerza al estar despierto. El cuidado real consiste en evitar usar los dientes como herramienta (abrir envases o morder lapiceras) y dormir cada noche con la placa.
                            </p>
                        </section>

                        <section className="space-y-8">
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                                Nuestro protocolo clínico en <span className="font-cormorant italic text-oro">cuatro pasos</span>
                            </h2>
                            <div className="space-y-6">
                                {PROTOCOLO.map((p) => (
                                    <div key={p.n} className="flex items-start gap-4">
                                        <span className="text-oro/35 font-manrope text-xs font-medium tracking-widest pt-1.5 flex-none w-6">{p.n}</span>
                                        <div>
                                            <h3 className="text-xl font-manrope font-light text-crema mb-2">{p.titulo}</h3>
                                            <p className="text-crema/65 font-manrope text-base leading-relaxed">{p.texto}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">Dudas frecuentes</span>
                            <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema mb-8">
                                Preguntas sobre <span className="font-cormorant italic text-oro">bruxismo y carillas</span>
                            </h2>
                            <SeoFaq items={faqItems} />
                        </section>

                        <section className="border border-oro/20 rounded-2xl p-8 bg-carbon-soft text-center">
                            <span className="text-oro font-manrope uppercase tracking-[0.3em] text-xs block mb-4">Rehabilitación funcional</span>
                            <h3 className="text-crema font-manrope font-light text-xl mb-4">
                                Evaluá tu desgaste oclusal en Puerto Madero
                            </h3>
                            <p className="text-crema/55 font-manrope text-sm mb-6 max-w-md mx-auto">
                                Analizamos tu mordida, devolvemos la anatomía perdida con cerámica de laboratorio propio y protegemos el resultado con placa rígida calibrada.
                            </p>
                            <a
                                href={WA_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-3.5 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
                            >
                                Consultar mi caso por WhatsApp →
                            </a>
                        </section>

                        <section>
                            <span className="text-oro/50 font-manrope uppercase tracking-[0.3em] text-xs block mb-5">Seguir leyendo</span>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    { titulo: "Placas neuromiorrelajantes para bruxismo", href: "/placas-neuromiorrelajantes-bruxismo", desc: "Cómo funcionan las guías de desoclusión canina y el ajuste oclusal." },
                                    { titulo: "Desgaste dental por bruxismo y carillas cerámicas", href: "/bruxismo-desgaste-dental-carillas-ceramicas", desc: "Reconstrucción de bordes fracturados y dimensión vertical." },
                                    { titulo: "Cómo combatir el bruxismo: placa y toxina botulínica", href: "/blog/como-combatir-el-bruxismo-botox-y-placa", desc: "Cuándo conviene combinar la placa nocturna con modulación muscular." },
                                    { titulo: "Precio de carillas dentales en Buenos Aires", href: "/precio-carillas-dentales-buenos-aires", desc: "Valores vigentes y simulador de financiación propia." },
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
