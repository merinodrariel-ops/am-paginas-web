import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import Contacto from "@/components/Contacto";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIOS_TRAYECTORIA } from "@/lib/trayectoria";

const ALINEADORES_CLOUDINARY = "https://res.cloudinary.com/drctvgyqd";
const ALINEADOR_RENDER_POSTER = `${ALINEADORES_CLOUDINARY}/image/upload/q_auto,f_auto/alineadores/alineador-invisible-am-aligners-puerto-madero.jpg`;
const ALINEADOR_LASER_RENDER = `${ALINEADORES_CLOUDINARY}/image/upload/q_auto,f_auto/alineadores/alineadores-invisibles-laser-aceleracion-buenos-aires.webp`;
const ALINEADOR_RENDER_VIDEO = `${ALINEADORES_CLOUDINARY}/video/upload/q_auto,f_auto/alineadores/alineador-invisible-360-am-estetica-dental.mp4`;

const CANONICAL = "https://www.amesteticadental.com/ru/invisible-aligners-buenos-aires";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: "Прозрачные элайнеры с лазером в Буэнос-Айресе | AM",
  description:
    "Прозрачные элайнеры в Пуэрто-Мадеро с низкоуровневой лазерной терапией: цифровое планирование, комфортная смена капп и клинический контроль.",
  alternates: { canonical: CANONICAL, languages: hreflangFor("/alineadores-invisibles") },
  openGraph: {
    title: "Прозрачные элайнеры с лазером в Буэнос-Айресе | AM",
    description:
      "AM Aligners: прозрачные элайнеры в сочетании с фотобиомодуляцией лазером в Пуэрто-Мадеро, Буэнос-Айрес. Короче лечение, легче смена капп.",
    url: CANONICAL,
    locale: "ru_RU",
    type: "website",
  },
};

const faqItems = [
  {
    pregunta: "Зачем вы сочетаете элайнеры с лазером?",
    respuesta:
      "Мы применяем фотобиомодуляцию — низкоуровневый лазер — над зоной на каждом осмотре. Это делает две вещи: стимулирует реакцию окружающей зуб кости, которая задаёт темп, с которым зуб может двигаться, и работает как обезболивающее. В наших случаях это означает план, который занимает на 15–20 % меньше времени, и смену капп, которая гораздо менее дискомфортна. Нам не известна другая клиника в Буэнос-Айресе, которая систематически применяет это при лечении прозрачными элайнерами.",
  },
  {
    pregunta: "Добавляет ли лазер визиты или делает их длиннее?",
    respuesta:
      "Нет. Процедура проводится в рамках того же осмотра, на котором вы получаете следующий комплект капп, и занимает несколько минут. Она не добавляет визитов в план, не требует анестезии, и вы ничего не чувствуете: низкоуровневый лазер не даёт ни тепла, ни дискомфорта.",
  },
  {
    pregunta: "Подходят ли невидимые элайнеры для любого случая?",
    respuesta:
      "Невидимые элайнеры решают большинство ортодонтических случаев: скученность, промежутки, перекрёст, глубокий прикус и умеренно сложные ситуации. На консультации мы оцениваем ваш конкретный случай. Если элайнеры не лучший вариант для вашей ситуации, мы честно вам об этом скажем.",
  },
  {
    pregunta: "Сколько часов в день их нужно носить?",
    respuesta:
      "Стандартный протокол — 22 часа в сутки. Их снимают, чтобы поесть, выпить что-либо, кроме воды, и почистить зубы. Чем дольше вы их носите, тем предсказуемее и быстрее результат. Цифровой мониторинг позволяет корректировать план в реальном времени.",
  },
  {
    pregunta: "Элайнеры болезненны?",
    respuesta:
      "Элайнеры создают контролируемое давление, а не острую боль. Каждая смена капп может давать ощущение давления в течение 24–48 часов, которое проходит само. Это заметно комфортнее металлических брекетов, и большинство пациентов привыкают уже в первые дни.",
  },
  {
    pregunta: "Сколько длится лечение элайнерами?",
    respuesta:
      "Это зависит от случая. Простые случаи можно решить за 3–6 месяцев. Средней сложности — от 9 до 18 месяцев. Цифровое планирование с самого начала определяет количество капп и ориентировочную длительность, так что вы точно знаете, чего ожидать, прежде чем начать.",
  },
  {
    pregunta: "Чем AM Aligners отличаются от других элайнеров?",
    respuesta:
      "Разница — в планировании и наблюдении: каждое движение проектируется и утверждается до изготовления первого элайнера, а собственная лаборатория позволяет быстро реагировать, если план нужно скорректировать. Вас ведёт один и тот же специалист от начала до конца.",
  },
  {
    pregunta: "Можно ли сочетать элайнеры с виниром?",
    respuesta:
      "Да, и это часто лучшая последовательность. Элайнеры сначала ставят зубы в правильное положение, поэтому виниры потом требуют минимальной подготовки. Когда случай требует и того, и другого, мы планируем их как единое комплексное лечение.",
  },
  {
    pregunta: "Могу ли я пройти лечение элайнерами, если живу за границей?",
    respuesta:
      "Элайнеры требуют периодических осмотров, поэтому они подходят пациентам, которые живут в Буэнос-Айресе или регулярно там бывают. Если вы приезжаете на одну поездку, виниры или дизайн улыбки обычно подходят лучше. Мы честно скажем, что подходит вашему случаю, прежде чем вы что-либо спланируете.",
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

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Невидимые элайнеры (AM Aligners)",
  serviceType: "Ортодонтия",
  description:
    "Ортодонтия с прозрачными элайнерами и полным цифровым планированием: без брекетов и дуг, с результатом, который вы видите до начала лечения.",
  provider: {
    "@type": "Dentist",
    name: "AM Estética Dental",
    url: "https://www.amesteticadental.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Camila O'Gorman 412, Office 101",
      addressLocality: "Puerto Madero",
      addressRegion: "Buenos Aires",
      addressCountry: "AR",
    },
  },
  areaServed: { "@type": "City", name: "Buenos Aires", addressCountry: "AR" },
  priceRange: "$$$$",
};

const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Здравствуйте!%20Хочу%20узнать%20больше%20о%20невидимых%20элайнерах.";

const WHY = [
  { t: "Без брекетов и дуг", d: "Съёмные для еды и чистки. Без ограничений в питании. Без раздражения дёсен и щёк." },
  { t: "По-настоящему незаметны", d: "Материал прозрачный и малозаметный. Большинство людей не заметят, что вы их носите." },
  { t: "Полное цифровое планирование", d: "До начала вы видите каждое движение и конечный результат на экране. Вы утверждаете план до изготовления первого элайнера." },
  { t: "Постоянное наблюдение", d: "Периодические осмотры подтверждают, что лечение идёт по цифровому плану. При необходимости мы корректируем в реальном времени." },
];

const STEPS = [
  { n: "01", t: "Первичная консультация", d: "Клинический анализ и рентгеновские снимки. Мы определяем, являются ли элайнеры лучшим вариантом для вашего случая." },
  { n: "02", t: "3D-сканирование", d: "Делаем цифровой скан зубов. Никаких гипсовых слепков, никакого дискомфорта." },
  { n: "03", t: "Цифровой план", d: "Мы проектируем каждое движение и показываем ожидаемый результат. Вы утверждаете его до начала изготовления." },
  { n: "04", t: "Изготовление", d: "После вашего одобрения изготавливают все элайнеры по плану. Первый набор вы получаете на следующем приёме." },
  { n: "05", t: "Наблюдение", d: "Периодические осмотры, чтобы проверить прогресс и выдать следующие наборы. Всё по цифровому плану." },
  { n: "06", t: "Финальный результат", d: "По завершении плана мы оцениваем результат и определяем ретенцию, чтобы сохранить его со временем." },
];

export default function RuInvisibleAlignersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <Navbar />

      <main className="bg-carbon text-crema font-manrope">

        {/* HERO */}
        <section className="relative min-h-[80dvh] flex items-center px-6 md:px-12 pt-32 pb-24">
          <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
          <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.66fr)] gap-14 lg:gap-16 items-center">
            <div>
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8">
                AM Estética Dental · Пуэрто-Мадеро · Буэнос-Айрес
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-light text-crema leading-[1.0] mb-7">
                Невидимые элайнеры<br />
                <span className="font-cormorant italic text-oro">в Буэнос-Айресе</span>
              </h1>
              <p className="text-crema/68 font-manrope text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
                Ортодонтия без брекетов и дуг, с AM Aligners и полным цифровым планированием. Результат вы видите до начала лечения.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
                >
                  Узнать об элайнерах →
                </a>
                <Link
                  href="/ru/smile-design-buenos-aires"
                  className="inline-flex items-center gap-2 text-crema/55 font-manrope text-sm hover:text-crema transition-colors pt-3 sm:pt-4"
                >
                  Смотреть дизайн улыбки →
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-6 mt-14 pt-8 border-t border-oro/10">
                {[
                  { v: "4.9★", l: "в Google" },
                  { v: "Forbes", l: "Аргентина" },
                  { v: "22 ч/сутки", l: "стандартный протокол" },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="text-oro font-manrope font-semibold text-lg">{s.v}</div>
                    <div className="text-crema-muted font-manrope text-xs">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Собственный рендер, не клинический случай. */}
            <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
              <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-oro/15 bg-carbon-soft">
                <video
                  className="h-full w-full object-cover"
                  aria-hidden="true"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={ALINEADOR_RENDER_POSTER}
                >
                  <source src={ALINEADOR_RENDER_VIDEO} type="video/mp4" />
                </video>
                <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-t from-carbon/50 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-5 font-manrope text-[10px] uppercase tracking-[0.3em] text-crema/45">
                  AM Aligners · рендер
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Банда: новая технология (пока ES-маршрут как запасной) */}
        <section className="px-6 md:px-12 py-5 border-y border-oro/15 bg-oro/5">
          <Link href="/alineadores-invisibles-impresos-3d" className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center group">
            <span className="text-[10px] uppercase tracking-widest bg-oro text-carbon rounded-full px-2.5 py-0.5 font-semibold">Новинка</span>
            <span className="text-crema/85 text-sm">Элайнеры, напечатанные на 3D-принтере, практически без аттачей</span>
            <span className="text-oro text-sm group-hover:translate-x-1 transition-transform">Посмотреть →</span>
          </Link>
        </section>

        {/* ── ЛАЗЕР: того, чего нет у конкурентов ── */}
        <section className="relative py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10 overflow-hidden">
          <div className="absolute left-[-10%] top-[10%] h-[420px] w-[420px] rounded-full bg-oro/5 blur-[130px] pointer-events-none" />
          <div className="relative max-w-5xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Только в AM</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-8 max-w-3xl">
              Прозрачные элайнеры{" "}
              <span className="font-cormorant italic text-oro">с лазером</span>
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center mb-14">
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-oro/15">
                <Image
                  src={ALINEADOR_LASER_RENDER}
                  alt="Низкоуровневый лазерный луч проходит через прозрачный элайнер — фотобиомодуляция, как она применяется в протоколе AM Estética Dental"
                  fill
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-crema/72 font-manrope text-base leading-relaxed mb-5">
                  Почти никто не сочетает прозрачные элайнеры с лазером. Мы делаем это в каждом случае, где это допустимо, и это не дополнение «для красоты»: <strong className="text-crema">фотобиомодуляция</strong> — низкоуровневый лазер, применяемый над зоной на каждом осмотре — имеет опубликованные данные в ортодонтии и эффект, который мы видим случай за случаем в клинике.
                </p>
                <p className="text-crema/60 font-manrope text-sm leading-relaxed">
                  Нам не известна другая клиника в Буэнос-Айресе, которая систематически применяет его в лечении элайнерами. Поэтому план здесь часто завершается раньше и проходит менее болезненно, чем тот же план в других местах.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { v: "15–20 %", t: "Короче", d: "Кость вокруг зуба задаёт темп, с которым он может двигаться. Лазер стимулирует эту реакцию, и в наших случаях полный план занимает на 15–20 % меньше времени." },
                { v: "Анальгезия", t: "Каждая смена — легче", d: "Это первое, что замечают пациенты. Два-три дня давления после новой капы становятся короче и ощущаются заметно мягче." },
                { v: "0", t: "Дополнительных визитов", d: "Процедура проводится в рамках того же осмотра, где вы получаете следующие капы, и занимает несколько минут. Без анестезии и без тепла: вы ничего не чувствуете." },
              ].map((l) => (
                <div key={l.t} className="border border-oro/15 rounded-2xl p-7 bg-carbon">
                  <div className="text-oro font-manrope font-semibold text-2xl mb-1">{l.v}</div>
                  <h3 className="text-crema font-manrope font-medium text-sm mb-3">{l.t}</h3>
                  <p className="text-crema/60 font-manrope text-sm leading-relaxed">{l.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Почему элайнеры</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
              Незаметная ортодонтия{" "}
              <span className="font-cormorant italic text-oro">без компромиссов</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {WHY.map((w) => (
                <div key={w.t} className="border border-oro/15 rounded-2xl p-7 bg-carbon hover:border-oro/30 transition-colors">
                  <h3 className="text-crema font-manrope font-medium text-base mb-3">{w.t}</h3>
                  <p className="text-crema/65 font-manrope text-sm leading-relaxed">{w.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Как это работает</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
              От первого скана{" "}
              <span className="font-cormorant italic text-oro">до финального результата</span>
            </h2>
            <div className="space-y-0">
              {STEPS.map((step, i, arr) => (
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

        {/* HONEST CTA */}
        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-crema font-manrope font-medium text-lg mb-1">Подходят ли вам элайнеры?</p>
              <p className="text-crema/55 font-manrope text-sm">На первичной консультации мы анализируем ваш случай и говорим, являются ли они лучшим вариантом. Без обязательств.</p>
            </div>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-none inline-flex items-center gap-3 bg-oro text-carbon px-7 py-3.5 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
            >
              Спросить сейчас →
            </a>
          </div>
        </section>

        {/* ── ВРАЧ ── */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
            <div className="md:col-span-2">
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Врач</span>
              <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
                Dr. Ariel Merino
              </h2>
              <p className="text-crema/70 font-manrope text-base leading-relaxed mb-5">
                Каждый случай с элайнерами планирует и ведёт лично доктор Мерино. Мы ничего не делегируем. Резидентов нет. Цифровой план проверяется на каждом приёме, чтобы результат совпадал с тем, что мы согласовали в начале.
              </p>
              <p className="text-crema/70 font-manrope text-base leading-relaxed">
                Отмечен Forbes Argentina. Выбран для создания улыбки Miss Universe. {ANIOS_TRAYECTORIA} лет, посвящённых почти исключительно эстетической стоматологии в Puerto Madero.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: "4.9★", l: "Google" },
                { v: "Forbes", l: "Аргентина" },
                { v: "Miss Universe", l: "Пациентка" },
                { v: String(ANIOS_TRAYECTORIA), l: "лет в эстетической стоматологии" },
              ].map((s) => (
                <div key={s.l} className="border border-oro/15 rounded-xl px-4 py-5 text-center bg-carbon-soft">
                  <div className="text-oro font-manrope font-semibold text-base">{s.v}</div>
                  <div className="text-crema-muted font-manrope text-xs mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-3xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Частые вопросы</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              Всё о{" "}
              <span className="font-cormorant italic text-oro">невидимых элайнерах</span>
            </h2>
            <SeoFaq items={faqItems} />
          </div>
        </section>

        {/* RELATED */}
        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-t border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8 text-center">Вас может заинтересовать</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { nombre: "AM Aligners", desc: "Наша система прозрачных элайнеров с клиническим подходом и наблюдением на месте.", href: "/ru/invisible-aligners-buenos-aires" },
                { nombre: "3D-элайнеры с памятью формы", desc: "Как прямая 3D-печать обеспечивает постоянное усилие и уменьшает число аттачей (на испанском).", href: "/blog/alineadores-con-memoria-de-forma" },
                { nombre: "Керамические виниры", desc: "Когда задача — изменить форму и цвет, а не положение.", href: "/ru/porcelain-veneers-buenos-aires" },
                { nombre: "Дизайн улыбки", desc: "Как мы планируем весь результат до начала.", href: "/ru/smile-design-buenos-aires" },
                { nombre: "До и после", desc: "Реальные задокументированные случаи, включая комбинированное лечение.", href: "/casos-antes-y-despues" },
              ].map((t) => (
                <Link
                  key={t.nombre}
                  href={t.href}
                  className="border border-oro/15 rounded-2xl p-6 bg-carbon hover:border-oro/35 transition-colors group"
                >
                  <h3 className="text-crema font-manrope font-medium text-sm mb-2 group-hover:text-oro transition-colors">{t.nombre}</h3>
                  <p className="text-crema/55 font-manrope text-xs leading-relaxed">{t.desc}</p>
                  <span className="text-oro/40 group-hover:text-oro transition-colors text-sm mt-3 block">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Contacto lang="ru" />
      </main>
    </>
  );
}
