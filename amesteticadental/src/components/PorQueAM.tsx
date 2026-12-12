"use client";

import type { SiteLocale } from "@/lib/i18n-routes";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Sección de diferenciación explícita.
// El análisis competitivo reveló que NINGÚN competidor en CABA tiene
// una página de diferenciación. Esta sección captura a quien está comparando.

const diferenciadores = [
    {
        titulo: "Resultados firmados",
        descripcion: "Cada foto que publicamos lleva el watermark @drarielmerino. No son resultados anónimos de una clínica genérica — son casos con nombre, apellido y responsable clínico. Ningún competidor asume esa responsabilidad pública.",
        icono: "✦",
    },
    {
        titulo: "El único simulador financiero del mercado",
        descripcion: "Calculá exactamente cuánto te cuesta tu tratamiento antes de hablar con nadie. Tasa fija 18% anual, pago en USD o ARS al tipo de cambio oficial del Banco Nación. Transparencia total en un mercado que vive de la opacidad de precios.",
        icono: "◆",
    },
    {
        titulo: "Puerto Madero no es un detalle",
        descripcion: "Camila O'Gorman 412, Oficina 101, Puerto Madero. En el metro cuadrado más caro de Argentina. Esto no es marketing — es un estándar de infraestructura, equipamiento y clientela que define todo lo que hacemos adentro.",
        icono: "◈",
    },
    {
        titulo: "Forbes. Miss Universo. Sin más.",
        descripcion: "AM Estética Dental es la única clínica odontológica de Argentina en las páginas de Forbes. La sonrisa de Miss Universo fue diseñada por nuestro equipo. No pedimos confianza — mostramos por qué otros ya la depositan.",
        icono: "◉",
    },
    {
        titulo: "Tecnología 3D antes de tocar un diente",
        descripcion: "Diseñamos tu sonrisa digitalmente y te mostramos el resultado antes de empezar. Aprobás o ajustamos. Recién cuando el diseño es exactamente lo que querés, arrancamos. Eso elimina el mayor miedo de cualquier paciente.",
        icono: "◎",
    },
    {
        titulo: "Sin impresión. Sin moldes. Sin ansiedad.",
        descripcion: "Escáner intraoral digital. Cero pasta en la boca. Cero impresiones tradicionales. Un proceso clínico que respeta que venir al dentista requiere valentía, y nos ocupamos de que valga la pena.",
        icono: "◐",
    },
];

const diferenciadoresEn = [
    {
        titulo: "Signed results",
        descripcion: "Every photo we publish carries the @drarielmerino watermark. These are not anonymous results from a generic clinic — they are cases with a first name, a surname and an accountable clinician. No competitor takes on that public responsibility.",
        icono: "✦",
    },
    {
        titulo: "The only financing simulator on the market",
        descripcion: "Calculate exactly what your treatment investment is before talking to anyone. Fixed annual rate of 18%, payment in USD or ARS at Banco Nación's official exchange rate. Total transparency in a market that lives off opaque pricing.",
        icono: "◆",
    },
    {
        titulo: "Puerto Madero is not a detail",
        descripcion: "Camila O'Gorman 412, Office 101, Puerto Madero — on the most expensive square metre in Argentina. This is not marketing: it is a standard of infrastructure, equipment and clientele that defines everything we do inside.",
        icono: "◈",
    },
    {
        titulo: "Forbes. Miss Universe. That's it.",
        descripcion: "AM Estética Dental is the only dental clinic in Argentina featured in the pages of Forbes. The smile of a Miss Universe was designed by our team. We do not ask for trust — we show why others already place it here.",
        icono: "◉",
    },
    {
        titulo: "3D technology before touching a tooth",
        descripcion: "We design your smile digitally and show you the result before we start. You approve it or we adjust it. Only when the design is exactly what you want do we begin. That removes the biggest fear any patient has.",
        icono: "◎",
    },
    {
        titulo: "No impressions. No moulds. No anxiety.",
        descripcion: "Digital intraoral scanner. Zero paste in your mouth. Zero traditional impressions. A clinical process that respects the fact that coming to the dentist takes courage — and makes sure it is worth it.",
        icono: "◐",
    },
];

const DIFFERENTIATOR_COPY = {
    pt: [
        { titulo: "Resultados assinados", descripcion: "Cada foto que publicamos leva a marca-d’água @drarielmerino. Não são resultados anônimos de uma clínica genérica — são casos com nome, sobrenome e responsável clínico. Nenhum concorrente assume essa responsabilidade pública." },
        { titulo: "O único simulador financeiro do mercado", descripcion: "Calcule exatamente qual é o investimento no seu tratamento antes de falar com qualquer pessoa. Taxa fixa de 18% ao ano, pagamento em USD ou ARS pelo câmbio oficial do Banco Nación. Transparência total em um mercado que vive da falta de transparência nos valores." },
        { titulo: "Puerto Madero não é um detalhe", descripcion: "Camila O’Gorman 412, sala 101, Puerto Madero. No metro quadrado mais caro da Argentina. Isto não é marketing — é um padrão de infraestrutura, equipamentos e clientela que define tudo o que fazemos lá dentro." },
        { titulo: "Forbes. Miss Universo. Sem mais.", descripcion: "A AM Estética Dental é a única clínica odontológica da Argentina nas páginas da Forbes. O sorriso da Miss Universo foi desenhado pela nossa equipe. Não pedimos confiança — mostramos por que outros já a depositam." },
        { titulo: "Tecnologia 3D antes de tocar em um dente", descripcion: "Desenhamos o seu sorriso digitalmente e mostramos o resultado antes de começar. Você aprova ou ajustamos. Só quando o design é exatamente o que você quer, começamos. Isso elimina o maior medo de qualquer paciente." },
        { titulo: "Sem moldagem. Sem moldes. Sem ansiedade.", descripcion: "Scanner intraoral digital. Zero pasta na boca. Zero moldagens tradicionais. Um processo clínico que respeita que ir ao dentista exige coragem, e nós cuidamos para que valha a pena." },
    ],
    ru: [
        { titulo: "Подписанные результаты", descripcion: "Каждое фото, которое мы публикуем, несёт водяной знак @drarielmerino. Это не анонимные результаты безликой клиники — это случаи с именем, фамилией и ответственным врачом. Ни один конкурент не берёт на себя такую публичную ответственность." },
        { titulo: "Единственный финансовый калькулятор на рынке", descripcion: "Точно рассчитайте, сколько вы вложите в своё лечение, ещё до разговора с кем-либо. Фиксированная ставка 18% годовых, оплата в долларах США или аргентинских песо по официальному курсу Banco Nación. Полная прозрачность на рынке, который живёт за счёт непрозрачных цен." },
        { titulo: "Пуэрто-Мадеро — это не мелочь", descripcion: "Camila O’Gorman 412, офис 101, Пуэрто-Мадеро. На самом дорогом квадратном метре Аргентины. Это не маркетинг — это стандарт инфраструктуры, оснащения и круга клиентов, который определяет всё, что мы делаем внутри." },
        { titulo: "Forbes. Мисс Вселенная. Без лишних слов.", descripcion: "AM Estética Dental — единственная стоматологическая клиника Аргентины на страницах Forbes. Улыбку «Мисс Вселенная» разработала наша команда. Мы не просим доверия — мы показываем, почему другие нам уже доверяют." },
        { titulo: "3D-технологии до прикосновения к зубу", descripcion: "Мы проектируем вашу улыбку в цифровом виде и показываем результат до начала работы. Вы одобряете, или мы вносим поправки. Только когда дизайн в точности такой, как вы хотите, мы приступаем. Это устраняет самый большой страх любого пациента." },
        { titulo: "Без оттисков. Без слепков. Без тревоги.", descripcion: "Цифровой внутриротовой сканер. Никакой пасты во рту. Никаких традиционных слепков. Клинический процесс, который учитывает, что визит к стоматологу требует смелости, и мы заботимся о том, чтобы он того стоил." },
    ],
};

const UI = {
    es: {
        eyebrow: "Por qué AM Estética Dental",
        h2a: "Hay muchas clínicas en Buenos Aires.",
        h2b: "Solo una en Puerto Madero con este nivel.",
        lead: "No compete por precio. No compite por volumen. AM Estética Dental compite por resultado — y en ese terreno, la conversación es diferente.",
        cta: "Agendá tu consulta inicial",
        wa: "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Quiero%20conocer%20m%C3%A1s%20sobre%20AM%20Est%C3%A9tica%20Dental.",
    },
    en: {
        eyebrow: "Why AM Estética Dental",
        h2a: "There are many clinics in Buenos Aires.",
        h2b: "Only one in Puerto Madero at this level.",
        lead: "We do not compete on price. We do not compete on volume. AM Estética Dental competes on results — and on that ground, the conversation is different.",
        cta: "Book your initial assessment",
        wa: "https://api.whatsapp.com/send?phone=5491170219298&text=Hi!%20I'd%20like%20to%20know%20more%20about%20AM%20Est%C3%A9tica%20Dental.",
    },
    pt: {
        eyebrow: "Por que a AM Estética Dental",
        h2a: "Buenos Aires tem muitas clínicas.",
        h2b: "Só uma em Puerto Madero com este nível.",
        lead: "Não compete em preço. Não compete em volume. A AM Estética Dental compete em resultado — e nesse terreno, a conversa é diferente.",
        cta: "Agende sua consulta inicial",
        wa: "https://api.whatsapp.com/send?phone=5491170219298&text=Ol%C3%A1%21%20Gostaria%20de%20conhecer%20melhor%20a%20AM%20Est%C3%A9tica%20Dental.",
    },
    ru: {
        eyebrow: "Почему AM Estética Dental",
        h2a: "В Буэнос-Айресе много клиник.",
        h2b: "Но такого уровня в Пуэрто-Мадеро — только одна.",
        lead: "Она не конкурирует ценой. Не конкурирует объёмом. AM Estética Dental конкурирует результатом — и на этом поле разговор совсем другой.",
        cta: "Записаться на первичную консультацию",
        wa: "https://api.whatsapp.com/send?phone=5491170219298&text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%21%20%D0%A5%D0%BE%D1%87%D1%83%20%D1%83%D0%B7%D0%BD%D0%B0%D1%82%D1%8C%20%D0%B1%D0%BE%D0%BB%D1%8C%D1%88%D0%B5%20%D0%BE%D0%B1%20AM%20Est%C3%A9tica%20Dental.",
    },
} as const;

export default function PorQueAM({ lang = "es" }: { lang?: SiteLocale }) {
    const ui = UI[lang];
    const items = lang === "es" ? diferenciadores : lang === "en" ? diferenciadoresEn
        : diferenciadores.map((item, index) => ({ ...item, ...DIFFERENTIATOR_COPY[lang][index] }));
    const sectionRef = useRef<HTMLElement>(null);
    const headingRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            // Heading fade-up
            gsap.from(headingRef.current, {
                y: 40,
                opacity: 0,
                duration: 0.9,
                ease: "power2.out",
                immediateRender: false,
                scrollTrigger: {
                    trigger: headingRef.current,
                    start: "top 82%",
                    once: true,
                },
            });

            // Cards stagger in
            const cards = gridRef.current?.querySelectorAll(".diferenciador-card");
            if (cards) {
                gsap.from(cards, {
                    y: 50,
                    opacity: 0,
                    duration: 0.7,
                    stagger: 0.1,
                    ease: "power2.out",
                    immediateRender: false,
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: "top 80%",
                        once: true,
                    },
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-32 px-4 bg-carbon-soft relative z-10">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div ref={headingRef} className="mb-20">
                    <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">
                        {ui.eyebrow}
                    </span>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
                        <h2 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight">
                            {ui.h2a}{" "}
                            <span className="font-cormorant italic text-oro">{ui.h2b}</span>
                        </h2>
                        <p className="text-crema-muted font-manrope text-lg font-light leading-relaxed">
                            {ui.lead}
                        </p>
                    </div>
                </div>

                {/* Grilla de diferenciadores */}
                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-oro/10">
                    {items.map((d) => (
                        <div
                            key={d.titulo}
                            className="diferenciador-card bg-carbon p-8 hover:bg-carbon-soft transition-colors group"
                        >
                            <div className="text-oro text-xl mb-6 group-hover:scale-110 transition-transform inline-block">
                                {d.icono}
                            </div>
                            <h3 className="text-crema font-manrope font-medium text-base mb-4 leading-snug">
                                {d.titulo}
                            </h3>
                            <p className="text-crema-muted font-manrope text-sm leading-relaxed">
                                {d.descripcion}
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA base */}
                <div className="mt-16 text-center">
                    <a
                        href={ui.wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-manrope font-semibold text-base hover:bg-oro-light transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]"
                    >
                        {ui.cta}
                        <span>→</span>
                    </a>
                </div>

            </div>
        </section>
    );
}
