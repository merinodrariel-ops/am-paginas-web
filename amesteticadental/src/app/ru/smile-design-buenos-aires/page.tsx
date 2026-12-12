import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import PrensaTema from "@/components/PrensaTema";
import { hreflangFor } from "@/lib/i18n-routes";

const CDN = "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/portafolio/diseno-de-sonrisa";
const CANONICAL = "https://www.amesteticadental.com/ru/smile-design-buenos-aires";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "Цифровой дизайн улыбки в Буэнос-Айресе | AM Estética Dental",
    description: "Цифровой дизайн улыбки в Пуэрто-Мадеро. Увидьте результат до начала работы. 3D-моделирование, виниры и импланты от Dr. Ariel Merino.",
    alternates: {
        canonical: CANONICAL,
        languages: hreflangFor("/diseno-de-sonrisa"),
    },
    openGraph: {
        title: "Цифровой дизайн улыбки в Буэнос-Айресе | AM Estética Dental",
        description: "Цифровой дизайн улыбки: вы видите результат до начала работы. Полная персонализация, эстетическое суждение и клиническая точность в Пуэрто-Мадеро.",
        url: CANONICAL,
        locale: "ru_RU",
        type: "website",
    },
};

const faqItems = [
    {
        pregunta: "Что такое цифровой дизайн улыбки?",
        respuesta: "Цифровой дизайн улыбки (DSD) — это процесс эстетического планирования, при котором новая улыбка моделируется в цифровом виде до выполнения каких-либо процедур. Опираясь на фотографии и анализ лица, мы предлагаем формы, размеры и цвета, подходящие вашему лицу. Результат показывается на экране и корректируется, пока вы не будете довольны.",
    },
    {
        pregunta: "Когда имеет смысл делать дизайн улыбки?",
        respuesta: "Дизайн улыбки — отправная точка любой эстетической трансформации, затрагивающей несколько зубов. Он особенно полезен, когда мы сочетаем виниры с отбеливанием, имплантами или коррекцией дёсен, потому что позволяет согласовать каждое лечение в сторону гармоничного, спланированного результата.",
    },
    {
        pregunta: "Могу ли я увидеть, как всё будет выглядеть, до начала работы?",
        respuesta: "Да, всегда. В AM Estética Dental цифровой дизайн входит в стандартный процесс. Мы моделируем вашу улыбку на экране, вносим все нужные корректировки и переходим к работе только после вашего одобрения. Мы не начинаем ни одну процедуру, пока вы не убедитесь.",
    },
    {
        pregunta: "Означает ли дизайн улыбки обязательно виниры?",
        respuesta: "Нет. Дизайн определяет эстетическую цель, а лечение для её достижения зависит от случая. В некоторых случаях результат достигается одним отбеливанием. В других мы сочетаем виниры, коррекцию дёсен и ортодонтию. Цифровое моделирование помогает спланировать наиболее эффективное решение для каждой ситуации.",
    },
    {
        pregunta: "Сколько длится процесс?",
        respuesta: "Весь процесс от дизайна до выполнения занимает 2–4 недели в зависимости от плана лечения. Первый сеанс — анализ и дизайн. Последующие — техническое выполнение. Общее время зависит от задействованных процедур.",
    },
    {
        pregunta: "Кому это показано?",
        respuesta: "Дизайн улыбки показан тем, кто хочет спланированную, согласованную трансформацию — от небольших изменений формы или цвета до полных реабилитаций. Возрастных ограничений нет.",
    },
];

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map((f) => ({
        "@type": "Question",
        "name": f.pregunta,
        "acceptedAnswer": { "@type": "Answer", "text": f.respuesta },
    })),
};

const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Цифровой дизайн улыбки",
    "serviceType": "Эстетическая стоматология",
    "description": "Цифровое планирование и моделирование улыбки до начала любого эстетического лечения. Полная персонализация с клиническим и эстетическим суждением.",
    "provider": {
        "@type": "Dentist",
        "name": "AM Estética Dental",
        "url": "https://www.amesteticadental.com",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Camila O'Gorman 412, Office 101",
            "addressLocality": "Puerto Madero",
            "addressRegion": "Buenos Aires",
            "addressCountry": "AR",
        },
    },
    "areaServed": { "@type": "City", "name": "Buenos Aires", "addressCountry": "AR" },
    "priceRange": "$$$$",
};

const WA_LINK = "https://api.whatsapp.com/send?phone=5491170219298&text=Здравствуйте!%20Меня%20интересует%20цифровой%20дизайн%20улыбки.";

export default function RuSmileDesignPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

            <Navbar />

            <main className="bg-carbon text-crema font-manrope">

                {/* ── HERO ── */}
                <section className="relative min-h-[90dvh] flex items-center px-6 md:px-12 pt-32 pb-24">
                    <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
                    <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8">
                                AM Estética Dental · Пуэрто-Мадеро
                            </span>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-light text-crema leading-[1.0] mb-7">
                                Дизайн улыбки<br />
                                <span className="font-cormorant italic text-oro">в Буэнос-Айресе</span>
                            </h1>
                            <p className="text-crema/68 font-manrope text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
                                Прежде чем трогать хотя бы один зуб, мы моделируем вашу улыбку в 3D и показываем её на экране. Вы меняете всё, что хотите, одобряете результат — и только потом начинаем. Никаких сюрпризов.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 items-start">
                                <a
                                    href={WA_LINK}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
                                >
                                    Узнать о дизайне улыбки →
                                </a>
                                <Link
                                    href="/turismo-dental"
                                    className="inline-flex items-center gap-2 text-crema/55 font-manrope text-sm hover:text-crema transition-colors pt-3 sm:pt-4"
                                >
                                    Приехали из другой страны? →
                                </Link>
                            </div>
                            <div className="flex flex-wrap items-center gap-6 mt-14 pt-8 border-t border-oro/10">
                                {[
                                    { v: "4.9★", l: "в Google" },
                                    { v: "Forbes", l: "Аргентина" },
                                    { v: "3D-дизайн", l: "до начала работы" },
                                ].map((s) => (
                                    <div key={s.l}>
                                        <div className="text-oro font-manrope font-semibold text-lg">{s.v}</div>
                                        <div className="text-crema-muted font-manrope text-xs">{s.l}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-oro/15">
                            <Image
                                src={`${CDN}/diseno-de-sonrisa-analisis-facial-estetica-dental-am`}
                                alt="Анализ лица для цифрового дизайна улыбки — AM Estética Dental, Пуэрто-Мадеро, Буэнос-Айрес"
                                fill priority sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                            />
                            <div className="absolute bottom-4 left-4">
                                <span className="inline-flex items-center gap-1.5 border border-oro/30 bg-carbon/80 backdrop-blur-sm rounded-full px-3 py-1.5 text-[9px] uppercase tracking-[0.3em] text-oro">
                                    Анализ лица · Цифровой дизайн
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── ЧТО ВХОДИТ ── */}
                <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
                    <div className="max-w-4xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Что входит</span>
                        <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
                            Это не только эстетика.{" "}
                            <span className="font-cormorant italic text-oro">Это полное планирование.</span>
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                { t: "Анализ лица и зубов", d: "Оцениваем пропорции лица, линию улыбки, цвет эмали и состояние тканей, чтобы определить основу дизайна." },
                                { t: "3D-симуляция результата", d: "Моделируем ожидаемый результат в цифровом виде. Вы видите его на экране, запрашиваете изменения и одобряете до начала любой процедуры." },
                                { t: "Координация лечения", d: "Дизайн объединяет все необходимые процедуры: виниры, отбеливание, коррекцию дёсен, элайнеры. Всё спланировано для единого результата." },
                                { t: "Физический мок-ап, когда это уместно", d: "Во многих случаях мы можем показать временную физическую примерку до окончательных единиц, чтобы подтвердить результат во рту." },
                            ].map((item) => (
                                <div key={item.t} className="border border-oro/15 rounded-2xl p-7 bg-carbon hover:border-oro/30 transition-colors">
                                    <h3 className="text-crema font-manrope font-medium text-base mb-3">{item.t}</h3>
                                    <p className="text-crema/65 font-manrope text-sm leading-relaxed">{item.d}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── ПРОЦЕСС ── */}
                <section className="py-24 px-6 md:px-12">
                    <div className="max-w-4xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Как это работает</span>
                        <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
                            От консультации{" "}
                            <span className="font-cormorant italic text-oro">до финального результата</span>
                        </h2>
                        <div className="space-y-0">
                            {[
                                { n: "01", t: "Консультация и анализ", d: "Мы слушаем, анализируем ваш случай и рассказываем о вариантах. Без обязательств." },
                                { n: "02", t: "Фотографии и лицевое картирование", d: "Делаем референсные фотографии, чтобы работать с реальными пропорциями вашего лица." },
                                { n: "03", t: "Цифровой дизайн вашей улыбки", d: "Создаём дизайн в специализированном программном обеспечении и показываем его на экране. Корректируем, пока вы не будете довольны." },
                                { n: "04", t: "Одобрение и план лечения", d: "Вы одобряете дизайн, и вместе мы определяем план: какие процедуры, в каком порядке и в какие сроки." },
                                { n: "05", t: "Клиническое выполнение", d: "Выполняем план с вниманием к деталям. Виниры, отбеливание, коррекция дёсен или другие процедуры по плану." },
                                { n: "06", t: "Проверенный результат", d: "Сравниваем результат с исходным цифровым дизайном. Каждая финальная корректировка делается в том же сеансе." },
                            ].map((step, i, arr) => (
                                <div key={step.n} className={`flex gap-8 py-8 ${i < arr.length - 1 ? "border-b border-oro/10" : ""}`}>
                                    <span className="text-oro/35 font-manrope font-light text-3xl flex-none w-12 pt-1">{step.n}</span>
                                    <div>
                                        <div className="text-crema font-manrope font-medium text-base mb-2">{step.t}</div>
                                        <div className="text-crema-muted font-manrope text-sm leading-relaxed">{step.d}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── ГАЛЕРЕЯ КЛИНИЧЕСКОГО АНАЛИЗА ── */}
                <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
                    <div className="max-w-4xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Клинический анализ</span>
                        <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
                            Так выглядит процесс{" "}
                            <span className="font-cormorant italic text-oro">изнутри</span>
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {[
                                { src: "diseno-de-sonrisa-proporcion-aurea-dientes-frontales-am", alt: "Золотое сечение, применённое к передним зубам — цифровой дизайн улыбки AM Estética Dental" },
                                { src: "diseno-de-sonrisa-sonrisa-natural-analisis-dental-am", alt: "Анализ естественной улыбки с зубной сеткой — AM Estética Dental Буэнос-Айрес" },
                                { src: "diseno-de-sonrisa-fibonacci-close-up-incisivos-am-estetica", alt: "Спираль Фибоначчи в анализе резцов — цифровой дизайн улыбки" },
                                { src: "diseno-de-sonrisa-vista-frontal-incisivos-estetica-dental-am", alt: "Вид спереди на резцы с цифровым анализом — AM Estética Dental, Пуэрто-Мадеро" },
                                { src: "diseno-de-sonrisa-curva-incisal-analisis-dental-am", alt: "Анализ режущего края и зубных пропорций — AM Estética Dental" },
                                { src: "diseno-de-sonrisa-carillas-ceramica-render-3d-am-estetica", alt: "3D-рендер керамических виниров с анализом десны — AM Estética Dental" },
                            ].map((img, i) => (
                                <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-oro/10 group">
                                    <Image
                                        src={`${CDN}/${img.src}`}
                                        alt={img.alt}
                                        fill
                                        sizes="(max-width: 640px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                                    />
                                </div>
                            ))}
                        </div>
                        <p className="text-crema/25 font-manrope text-xs text-center mt-4">
                            Цифровой анализ зубных пропорций · AM Estética Dental · Пуэрто-Мадеро, Буэнос-Айрес
                        </p>
                    </div>
                </section>

                {/* ── СРЕДНИЙ CTA ── */}
                <section className="py-16 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
                    <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                        <div>
                            <p className="text-crema font-manrope font-medium text-lg">Хотите увидеть, как может выглядеть ваша улыбка?</p>
                        </div>
                        <a
                            href={WA_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-none inline-flex items-center gap-3 bg-oro text-carbon px-7 py-3.5 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
                        >
                            Записаться на консультацию →
                        </a>
                    </div>
                </section>

                {/* ── ПРЕССА ── */}
                <section className="px-6 md:px-12 pb-16">
                    <div className="mx-auto max-w-4xl">
                        <PrensaTema
                            tema="diseno-de-sonrisa"
                            lang="ru"
                            titulo="Что написали СМИ об этой работе"
                            bajada="Forbes Argentina рассказал о внедрении искусственного интеллекта в дизайн улыбки; Ámbito опубликовал колонку доктора Мерино о том, почему страна стала направлением для стоматологического лечения."
                            limite={2}
                        />
                    </div>
                </section>

                {/* ── FAQ ── */}
                <section className="py-24 px-6 md:px-12">
                    <div className="max-w-3xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Частые вопросы</span>
                        <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
                            Всё о{" "}
                            <span className="font-cormorant italic text-oro">цифровом дизайне улыбки</span>
                        </h2>
                        <SeoFaq items={faqItems} />
                    </div>
                </section>

                {/* ── СВЯЗАННЫЕ ЛЕЧЕНИЯ ── */}
                <section className="py-16 px-6 md:px-12 bg-carbon-soft border-t border-oro/10">
                    <div className="max-w-4xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8">Связанные лечения</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { label: "Керамические виниры", href: "/ru/porcelain-veneers-buenos-aires", desc: "Керамические, композитные и ультраниры." },
                                { label: "Прозрачные элайнеры", href: "/ru/invisible-aligners-buenos-aires", desc: "Ортодонтия без видимых брекетов." },
                                { label: "Стоматологический туризм в Аргентине", href: "/turismo-dental", desc: "Лечение за одну поездку в Буэнос-Айрес." },
                                { label: "Мок-ап во рту", href: "/blog/mock-up-dental-prueba-sonrisa-antes-de-carillas", desc: "Как проверить дизайн до работы с зубом." },
                                { label: "Эстетическая гингивэктомия", href: "/blog/gingivectomia-estetica-sonrisa-gingival-carillas", desc: "Выравнивание дёсен и реальные сроки заживления." },
                                { label: "Почему идеальная улыбка — ошибка", href: "/blog/la-sonrisa-perfecta-es-un-error", desc: "Клиническая позиция о естественности и контролируемой асимметрии." },
                            ].map((t) => (
                                <a
                                    key={t.href}
                                    href={t.href}
                                    className="border border-oro/15 rounded-xl px-6 py-5 bg-carbon hover:border-oro/35 transition-colors flex items-center justify-between"
                                >
                                    <div>
                                        <div className="text-crema font-manrope font-medium text-sm">{t.label}</div>
                                        <div className="text-crema/50 font-manrope text-xs mt-0.5">{t.desc}</div>
                                    </div>
                                    <span className="text-oro/50">→</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── ФИНАЛЬНЫЙ CTA ── */}
                <section className="py-28 px-6 md:px-12 text-center relative overflow-hidden">
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-oro/5 blur-[120px] pointer-events-none" />
                    <div className="relative max-w-2xl mx-auto">
                        <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Первый шаг</span>
                        <h2 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
                            Начните с того, чтобы{" "}
                            <span className="font-cormorant italic text-oro">увидеть свою новую улыбку</span>
                        </h2>
                        <p className="text-crema/60 font-manrope text-base mb-10">
                            На первой консультации мы создаём цифровой результат. Показываем его, корректируем и чётко определяем, подходит ли лечение для вашего случая.
                        </p>
                        <a
                            href={WA_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-manrope font-semibold text-base hover:bg-oro-light transition-colors"
                        >
                            Написать в WhatsApp →
                        </a>
                        <p className="text-crema/30 font-manrope text-xs mt-6">
                            Camila O&apos;Gorman 412, Office 101, Пуэрто-Мадеро · Пн–Пт 10:00–18:00
                        </p>
                    </div>
                </section>

            </main>
        </>
    );
}
