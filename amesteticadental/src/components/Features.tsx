"use client";

import { localizedPath, type SiteLocale } from "@/lib/i18n-routes";

import Image from "next/image";
import Link from "next/link";

// Sección de tecnología — reemplaza los widgets del template base
// Diseño editorial limpio con la estética del proyecto Stitch

const tecnologias = [
    {
        numero: "01",
        titulo: "Escáner Intraoral Digital",
        descripcion: "Sin pasta. Sin moldes. Sin ansiedad. Capturamos la geometría de tu boca con precisión de 10 micrones en menos de 3 minutos.",
        detalle: "iTero Element 5D — el mismo escáner que usan las mejores clínicas de Nueva York y Madrid.",
    },
    {
        numero: "02",
        titulo: "Diseño de Sonrisa 3D",
        descripcion: "Tu nueva sonrisa existe en pantalla antes de que toquemos un solo diente. La ves, la aprobás, la ajustamos. Después la ejecutamos.",
        detalle: "Software DSD — Digital Smile Design. El estándar internacional de la odontología estética de autor.",
    },
    {
        numero: "03",
        titulo: "Laboratorio CAD/CAM",
        descripcion: "Las carillas y coronas se diseñan digitalmente y se fabrican con máquinas de fresado de precisión. Cero margen de error humano en la manufactura.",
        detalle: "Materiales e.max y Vita Suprinity — los cerámicos de alta resistencia que usan los mejores laboratorios del mundo.",
    },
    {
        numero: "04",
        titulo: "Protocolo Fotográfico Clínico",
        descripcion: "Cada caso se documenta con fotografía clínica profesional antes, durante y después. Es la base de los resultados firmados @drarielmerino.",
        detalle: "Registros que permiten análisis biomecánico y justifican cada decisión clínica.",
    },
];

const tecnologiasEn = [
    {
        numero: "01",
        titulo: "Digital Intraoral Scanner",
        descripcion: "No paste. No moulds. No anxiety. We capture the geometry of your mouth with 10-micron precision in under 3 minutes.",
        detalle: "iTero Element 5D — the same scanner used by leading clinics in New York and Madrid.",
    },
    {
        numero: "02",
        titulo: "3D Smile Design",
        descripcion: "Your new smile exists on screen before we touch a single tooth. You see it, you approve it, we adjust it. Only then do we execute it.",
        detalle: "DSD software — Digital Smile Design. The international standard of author-led cosmetic dentistry.",
    },
    {
        numero: "03",
        titulo: "In-House CAD/CAM Laboratory",
        descripcion: "Veneers and crowns are designed digitally and milled on precision machines, in our own lab. Zero margin for human error in manufacturing — and no waiting on third parties.",
        detalle: "e.max and Vita Suprinity — the high-strength ceramics used by the best laboratories in the world.",
    },
    {
        numero: "04",
        titulo: "Clinical Photography Protocol",
        descripcion: "Every case is documented with professional clinical photography before, during and after. It is the basis of the results signed @drarielmerino.",
        detalle: "Records that enable biomechanical analysis and justify every clinical decision.",
    },
];

const TECHNOLOGY_COPY = {
    pt: [
        { titulo: "Scanner intraoral digital", descripcion: "Sem pasta. Sem moldes. Sem ansiedade. Capturamos a geometria da sua boca com precisão de 10 micrômetros em menos de 3 minutos.", detalle: "iTero Element 5D — o mesmo scanner usado pelas melhores clínicas de Nova York e Madri." },
        { titulo: "Design de sorriso em 3D", descripcion: "Seu novo sorriso existe na tela antes de tocarmos em um único dente. Você vê, aprova, nós ajustamos. Depois executamos.", detalle: "Software DSD — Digital Smile Design. O padrão internacional da odontologia estética autoral." },
        { titulo: "Laboratório CAD/CAM", descripcion: "As facetas e coroas são projetadas digitalmente e fabricadas em máquinas de fresagem de precisão. Zero margem de erro humano na fabricação.", detalle: "Materiais e.max e Vita Suprinity — as cerâmicas de alta resistência usadas pelos melhores laboratórios do mundo." },
        { titulo: "Protocolo fotográfico clínico", descripcion: "Cada caso é documentado com fotografia clínica profissional antes, durante e depois. É a base dos resultados assinados @drarielmerino.", detalle: "Registros que permitem análise biomecânica e justificam cada decisão clínica." },
    ],
    ru: [
        { titulo: "Цифровой внутриротовой сканер", descripcion: "Без пасты. Без слепков. Без тревоги. Мы фиксируем геометрию вашего рта с точностью 10 микрон менее чем за 3 минуты.", detalle: "iTero Element 5D — тот же сканер, которым пользуются лучшие клиники Нью-Йорка и Мадрида." },
        { titulo: "3D-дизайн улыбки", descripcion: "Ваша новая улыбка существует на экране до того, как мы прикоснёмся хотя бы к одному зубу. Вы её видите, одобряете, мы корректируем. Затем воплощаем.", detalle: "Программа DSD — Digital Smile Design. Международный стандарт авторской эстетической стоматологии." },
        { titulo: "Лаборатория CAD/CAM", descripcion: "Виниры и коронки проектируются в цифровом виде и изготавливаются на прецизионных фрезерных станках. Нулевая вероятность человеческой ошибки при изготовлении.", detalle: "Материалы e.max и Vita Suprinity — высокопрочная керамика, которую используют лучшие лаборатории мира." },
        { titulo: "Протокол клинической фотографии", descripcion: "Каждый случай документируется профессиональной клинической фотосъёмкой до, во время и после лечения. Это основа подписанных результатов @drarielmerino.", detalle: "Снимки позволяют проводить биомеханический анализ и обосновывают каждое клиническое решение." },
    ],
};

const UI = {
    es: {
        eyebrow: "Tecnología clínica",
        h2a: "El proceso que hace",
        h2b: "posible el resultado",
        lead: "No alcanza con el talento clínico. Detrás de cada caso hay una cadena de tecnología que elimina el error y garantiza el resultado.",
        cta: "Consultar por WhatsApp",
        wa: "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Quiero%20conocer%20m%C3%A1s%20sobre%20la%20tecnolog%C3%ADa%20de%20AM%20Est%C3%A9tica%20Dental.",
        secondary: "Ver Clínica y Tecnología",
        visualCaption: "Diseñando tu sonrisa en 3D",
        visualAlt: "Diseño de sonrisa digital en 3D con escaneo de precisión — AM Estética Dental, Puerto Madero, Buenos Aires",
    },
    en: {
        eyebrow: "Clinical technology",
        h2a: "The process that makes",
        h2b: "the result possible",
        lead: "Clinical talent alone is not enough. Behind every case there is a chain of technology — including our own laboratory — that removes error and guarantees the result.",
        cta: "Ask on WhatsApp",
        wa: "https://api.whatsapp.com/send?phone=5491170219298&text=Hi!%20I'd%20like%20to%20know%20more%20about%20the%20technology%20at%20AM%20Est%C3%A9tica%20Dental.",
        secondary: "See the Clinic & Technology",
        visualCaption: "Designing your smile in 3D",
        visualAlt: "Digital 3D smile design with precision scanning — AM Estética Dental, Puerto Madero, Buenos Aires",
    },
    pt: {
        eyebrow: "Tecnologia clínica",
        h2a: "O processo que torna",
        h2b: "o resultado possível",
        lead: "O talento clínico não basta. Por trás de cada caso há uma cadeia de tecnologia para aumentar a precisão em cada etapa.",
        cta: "Consultar pelo WhatsApp",
        wa: "https://api.whatsapp.com/send?phone=5491170219298&text=Ol%C3%A1%21%20Gostaria%20de%20conhecer%20a%20tecnologia%20da%20AM%20Est%C3%A9tica%20Dental.",
        secondary: "Conhecer a clínica e a tecnologia",
        visualCaption: "Desenhando o seu sorriso em 3D",
        visualAlt: "Design digital do sorriso em 3D com escaneamento de precisão na AM Estética Dental, Puerto Madero",
    },
    ru: {
        eyebrow: "Технологии клиники",
        h2a: "Как мы работаем",
        h2b: "над результатом",
        lead: "Одного клинического таланта недостаточно. За каждым случаем стоит цепочка технологий, которые помогают повысить точность на каждом этапе лечения.",
        cta: "Написать в WhatsApp",
        wa: "https://api.whatsapp.com/send?phone=5491170219298&text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%21%20%D0%A5%D0%BE%D1%87%D1%83%20%D1%83%D0%B7%D0%BD%D0%B0%D1%82%D1%8C%20%D0%B1%D0%BE%D0%BB%D1%8C%D1%88%D0%B5%20%D0%BE%20%D1%82%D0%B5%D1%85%D0%BD%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D1%8F%D1%85%20AM%20Est%C3%A9tica%20Dental.",
        secondary: "Клиника и технологии",
        visualCaption: "Проектируем вашу улыбку в 3D",
        visualAlt: "Цифровой дизайн улыбки и точное 3D-сканирование в AM Estética Dental, Пуэрто-Мадеро",
    },
} as const;

export default function Features({ lang = "es" }: { lang?: SiteLocale }) {
    const ui = UI[lang];
    const items = lang === "es" ? tecnologias : lang === "en" ? tecnologiasEn
        : tecnologias.map((item, index) => ({ ...item, ...TECHNOLOGY_COPY[lang][index] }));
    return (
        <section id="tecnologia" className="py-32 px-4 bg-carbon relative z-10">

            {/* Glow sutil */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[600px] h-[600px] rounded-full bg-oro/3 blur-[140px]" />
            </div>

            <div className="max-w-6xl mx-auto relative">

                {/* Header */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-20">
                    <div>
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">
                            {ui.eyebrow}
                        </span>
                        <h2 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight">
                            {ui.h2a}{" "}
                            <span className="font-cormorant italic text-oro">{ui.h2b}</span>
                        </h2>
                    </div>
                    <p className="text-crema-muted font-manrope text-lg font-light leading-relaxed">
                        {ui.lead}
                    </p>
                </div>

                {/* Visual + lista de tecnologías */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">

                    {/* Visual — el escaneo 3D "diseñándose" en vivo */}
                    <div className="lg:col-span-2 lg:sticky lg:top-28">
                        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-oro/15">
                            <Image
                                src="https://res.cloudinary.com/drctvgyqd/image/upload/v1790182047/tecnologia/diseno-de-sonrisa-3d-escaneo-digital-am-estetica-dental-puerto-madero.png"
                                alt={ui.visualAlt}
                                fill
                                sizes="(max-width: 1024px) 100vw, 40vw"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-carbon/70 via-transparent to-transparent" />
                            {/* Línea de escaneo animada */}
                            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-transparent via-oro/30 to-transparent scan-sweep pointer-events-none" />
                            <div className="absolute inset-x-0 bottom-0 p-5">
                                <span className="inline-flex items-center gap-2 rounded-full border border-oro/25 bg-carbon/70 backdrop-blur-sm px-4 py-2 text-[10px] font-manrope uppercase tracking-[0.25em] text-oro">
                                    <span className="w-1.5 h-1.5 rounded-full bg-oro animate-pulse" />
                                    {ui.visualCaption}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Lista de tecnologías */}
                    <div className="lg:col-span-3 border border-oro/10 rounded-2xl overflow-hidden divide-y divide-oro/10">
                        {items.map((t) => (
                            <div
                                key={t.numero}
                                className="bg-carbon p-8 hover:bg-carbon-soft transition-colors group"
                            >
                                <div className="flex items-start gap-6">
                                    <span className="text-oro/30 font-manrope font-light text-3xl leading-none flex-none group-hover:text-oro/50 transition-colors">
                                        {t.numero}
                                    </span>
                                    <div>
                                        <h3 className="text-crema font-manrope font-medium text-lg mb-3 leading-snug">
                                            {t.titulo}
                                        </h3>
                                        <p className="text-crema/70 font-manrope text-sm leading-relaxed mb-4">
                                            {t.descripcion}
                                        </p>
                                        <p className="text-oro/60 font-manrope text-xs leading-relaxed italic border-l border-oro/20 pl-3">
                                            {t.detalle}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        href={ui.wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro/90 transition-colors shadow-lg hover:shadow-oro/10"
                    >
                        {ui.cta}
                        <span>→</span>
                    </a>
                    <Link
                        href={localizedPath("/clinica", lang)}
                        className="inline-flex items-center justify-center gap-2 border border-crema/25 text-crema px-8 py-4 rounded-full font-manrope font-medium text-sm hover:bg-crema/5 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]"
                    >
                        {ui.secondary}
                    </Link>
                </div>

            </div>
        </section>
    );
}
