import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import Image from "next/image";
import Contacto from "@/components/Contacto";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIO } from "@/lib/anio";

const CANONICAL = "https://www.amesteticadental.com/ru/dental-implants-cost-buenos-aires";

// Как и в английской версии: URL и <title> говорят "cost", потому что так ищут;
// в тексте речь идёт об ИНВЕСТИЦИИ.
export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: `Стоимость зубных имплантов в Буэнос-Айресе ${ANIO} | AM`,
  description:
    "Имплант от USD 1 500 (Neodent) или USD 2 000 (Straumann), с хирургией и пластикой. С коронкой — от USD 3 000. Рассрочка от клиники.",
  alternates: {
    canonical: CANONICAL,
    languages: hreflangFor("/precio-implantes-dentales-buenos-aires"),
  },
  openGraph: {
    title: `Стоимость зубных имплантов в Буэнос-Айресе (USD ${ANIO}) | AM Estética Dental`,
    description:
      "Прозрачные суммы в USD за зубные импланты в Пуэрто-Мадеро: что входит в каждый этап, какие системы мы используем и как работает рассрочка.",
    url: CANONICAL,
    locale: "ru_RU",
    type: "website",
  },
};

// Два варианта, две цифры: это и есть весь прайс. В имплантах путает не срок,
// а то, что входит в сумму — поэтому третья колонка.
const TABLE = [
  {
    etapa: "Имплант Neodent®",
    precio: "от USD 1 500",
    incluye: "Полная операция: имплант, плюс удаление, костная пластика и мембрана, когда участок в них нуждается.",
  },
  {
    etapa: "Имплант Straumann®",
    precio: "от USD 2 000",
    incluye: "Та же полная операция, с системой, произведённой в Швейцарии.",
  },
  {
    etapa: "Окончательная коронка",
    precio: "USD 1 500",
    incluye: "Одинакова для обеих систем: меняется винт, а не то, что видно. Устанавливается через 2–3 месяца.",
  },
  {
    etapa: "Итого, с коронкой",
    precio: "от USD 3 000",
    incluye: "USD 3 500, если имплант — Straumann®. Именно эту сумму сравнивайте с любым другим предложением.",
  },
  {
    etapa: "Полная реабилитация",
    precio: "USD 24 000 – 30 000",
    incluye: "Обычно включает от одного до четырёх имплантов вместе с керамическими реставрациями и необходимой пластикой.",
  },
];

const faqItems = [
  {
    pregunta: "Сколько стоит зубной имплант в Буэнос-Айресе?",
    respuesta:
      "Есть два варианта и больше ничего: имплант Neodent® от USD 1 500 и Straumann® от USD 2 000. Эта сумма — полная операция: она уже включает удаление зуба, если он ещё на месте, костную пластику, которая нужна участку, и мембрану для мягких тканей, когда она показана. Окончательная коронка стоит USD 1 500 и одинакова для обеих систем — меняется винт, а не то, что видно. Её устанавливают через 2–3 месяца, когда имплант интегрировался с костью, поэтому итог составляет USD 3 000 с Neodent® или USD 3 500 с Straumann®. Собственная рассрочка доступна под фиксированную годовую ставку 18%.",
  },
  {
    pregunta: "Почему я вижу импланты с рекламной ценой USD 800?",
    respuesta:
      "Потому что эта цифра почти всегда относится только к компоненту — без операции, удаления, костной пластики и мембраны, которые затем добавляются по одной позиции. Если считать так, один имплант легко обходится в USD 5 000–7 000, намного выше суммы, которая привлекла ваше внимание. Наша цена начинается от USD 1 500, и это уже полная операция. Честное сравнение — это сравнение «как с как»: что вы платите, чтобы уйти с выполненной работой.",
  },
  {
    pregunta: "В чём разница между Neodent и Straumann?",
    respuesta:
      "Обе системы премиального класса и принадлежат одной швейцарской группе: Neodent входит в Straumann Group. Straumann производится в Швейцарии и является самым известным брендом имплантов в мире, с самой долгой историей и самой сильной научной базой — это наш эталонный выбор для самых требовательных эстетических зон, он начинается от USD 2 000. Neodent — бразильский бренд, который приобрела Straumann Group и который теперь производится по её стандартам: та же научная база, лучшее соотношение цены и качества в премиум-сегменте, от USD 1 500. Какая система подходит вашему случаю, мы подскажем на первичной консультации.",
  },
  {
    pregunta: "Можно ли поставить имплант за одну поездку?",
    respuesta:
      "Обычно нет, и мы лучше скажем это до того, как вы купите билет. Импланту нужно 2–3 месяца, чтобы интегрироваться с костью, прежде чем на него можно поставить коронку. Пациенты из-за границы обычно планируют две поездки или совмещают операцию с другим лечением и возвращаются за коронкой. Виниры и дизайн улыбки, напротив, обычно завершаются за одну поездку продолжительностью 10–14 дней.",
  },
  {
    pregunta: "Есть ли рассрочка на импланты?",
    respuesta:
      "Да. Мы предлагаем собственную рассрочку с фиксированной годовой ставкой 18% (1,5% в месяц) на остаток к оплате. Вы можете смоделировать план с первоначальным взносом 30% или 50% и увидеть платежи на 3, 6 или 12 месяцев.",
  },
  {
    pregunta: "Как проходит первая консультация по импланту?",
    respuesta:
      "Первый визит — это клиническая оценка. Если у вас есть свежие рентгеновские снимки или исследования, принесите их, но это не обязательное условие. Если окажется, что нужна КЛКТ, её назначают отдельно в центре визуализации — AM её не проводит, и она не входит в стоимость консультации.",
  },
  {
    pregunta: "Суммы в USD оплачиваются в долларах или в песо?",
    respuesta:
      "Суммы в USD оплачиваются в аргентинских песо по официальному курсу Banco Nación на день платежа. Это позволяет планировать лечение без сюрпризов.",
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

const WA =
  "https://api.whatsapp.com/send?phone=5491170219298&text=Здравствуйте!%20Хочу%20узнать%20инвестицию%20в%20зубные%20импланты%20для%20моего%20случая.";

export default function RuDentalImplantsCostPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Navbar />

      <main className="bg-carbon text-crema font-manrope">

        {/* HERO */}
        <section className="relative min-h-[70dvh] flex items-center px-6 md:px-12 pt-32 pb-20">
          <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
          <div className="max-w-4xl mx-auto w-full">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8">
              Прозрачные суммы · Пуэрто-Мадеро
            </span>
            <h1 className="text-5xl md:text-6xl font-manrope font-light text-crema leading-[1.02] mb-7">
              Сколько стоят зубные импланты<br />
              <span className="font-cormorant italic text-oro">в Буэнос-Айресе</span>
            </h1>
            <p className="text-crema/68 font-manrope text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
              Две системы, две цифры. Каждая — полная операция, а не только винт, поэтому указанная ниже сумма не вырастет потом.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
              >
                Узнать инвестицию для моего случая →
              </a>
              <Link
                href="/ru/dental-implants-buenos-aires"
                className="inline-flex items-center gap-2 text-crema/55 font-manrope text-sm hover:text-crema transition-colors pt-3 sm:pt-4"
              >
                ← Подробнее о лечении имплантами
              </Link>
            </div>
          </div>
        </section>

        {/* TABLE */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Ориентировочные суммы</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-12">
              Две системы,{" "}
              <span className="font-cormorant italic text-oro">две цифры</span>
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-oro/20">
                    <th className="py-4 pr-4 font-manrope text-[10px] uppercase tracking-[0.28em] text-oro/70 font-medium">Этап</th>
                    <th className="py-4 px-4 font-manrope text-[10px] uppercase tracking-[0.28em] text-oro/70 font-medium">Инвестиция</th>
                    <th className="py-4 pl-4 font-manrope text-[10px] uppercase tracking-[0.28em] text-oro/70 font-medium">Что входит</th>
                  </tr>
                </thead>
                <tbody>
                  {TABLE.map((row) => (
                    <tr key={row.etapa} className="border-b border-oro/8">
                      <td className="py-5 pr-4 font-manrope text-sm text-crema align-top">{row.etapa}</td>
                      <td className="py-5 px-4 font-manrope text-sm text-oro font-medium whitespace-nowrap align-top">{row.precio}</td>
                      <td className="py-5 pl-4 font-manrope text-sm text-crema/60 leading-relaxed">{row.incluye}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-crema/30 font-manrope text-xs mt-6">
              * Суммы в USD, актуально на {ANIO}. Цифры указаны «от», потому что они включают всё: если случаю нужна дополнительная деталь, это не станет сюрпризом в конце. Суммы в USD оплачиваются в песо по официальному курсу Banco Nación.
            </p>
          </div>
        </section>

        {/* WHAT DEFINES IT */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Что определяет</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
              Четыре фактора меняют{" "}
              <span className="font-cormorant italic text-oro">инвестицию</span>
            </h2>
            <div className="space-y-0">
              {[
                {
                  n: "01",
                  t: "Что на самом деле входит в предложение",
                  d: "Более дешёвое предложение обычно включает только компонент — без операции, удаления и пластики. Если считать по частям, один имплант может достигнуть USD 5 000–7 000. Сравнивайте «как с как», и большая часть разницы исчезнет.",
                },
                {
                  n: "02",
                  t: "Состояние кости",
                  d: "Если зуба нет давно, кость атрофируется, и участку нужна пластика, прежде чем он сможет удержать имплант. Эта пластика уже входит в нашу сумму — она не добавляется потом.",
                },
                {
                  n: "03",
                  t: "Система импланта",
                  d: "Мы работаем с системами Straumann Group. Straumann производится в Швейцарии и начинается от USD 2 000; Neodent — бразильский бренд, приобретённый группой и выполненный по её стандартам, начинается от USD 1 500. Если нужного размера импланта нет в наличии, используется эквивалентный по классу отечественный имплант — но это всегда обсуждается с вами заранее, а не по умолчанию.",
                },
                {
                  n: "04",
                  t: "Сколько зубов задействовано",
                  d: "Замена одного зуба — это не то же самое, что реабилитация всего ряда, где импланты, керамика и пластика планируются вместе как единое лечение.",
                },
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

        {/* TWO TRIPS */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Говорим честно</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
              Имплант редко умещается{" "}
              <span className="font-cormorant italic text-oro">в одну поездку</span>
            </h2>
            <p className="text-crema/65 font-manrope text-base leading-relaxed">
              Имплант нужно 2–3 месяца, чтобы интегрироваться с костью, прежде чем ставят коронку, поэтому пациенты из-за границы обычно планируют две поездки или совмещают операцию с другим лечением. Мы лучше скажем это сейчас, чем после покупки билета. Виниры и дизайн улыбки — другая история: их обычно завершают за один визит продолжительностью 10–14 дней.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-3xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Частые вопросы</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              Всё об{" "}
              <span className="font-cormorant italic text-oro">инвестиции</span>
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
                { nombre: "Зубная имплантация", desc: "Лечение, системы и чего ожидать.", href: "/ru/dental-implants-buenos-aires" },
                { nombre: "Стоматологический туризм", desc: "Как пациенты из-за границы планируют поездку.", href: "/en/dental-tourism-argentina" },
                { nombre: "Стоимость виниров", desc: "Суммы в USD для керамических и композитных виниров.", href: "/ru/veneers-cost-buenos-aires" },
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

        {/* Цена импланта понятна, когда видно, что это три разные детали, а не одна. */}
        <section className="py-16 px-6 md:px-12">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center rounded-2xl border border-oro/15 bg-carbon-soft p-6 md:p-10">
            <div className="flex justify-center">
              <Image
                src="https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/implantes-dentales-am/implante-dental-straumann-despiece-corona-pilar-tornillo-fondo-blanco-am-estetica-dental-buenos-aires"
                alt="Зубной имплант, объёмная развёртка: керамическая коронка, соединительный абатмент и титановый винт — AM Estética Dental, Пуэрто-Мадеро"
                width={400}
                height={400}
                className="w-full max-w-[280px] h-auto"
              />
            </div>
            <div>
              <span className="mb-2 block font-manrope text-[10px] uppercase tracking-[0.34em] text-oro">За что вы платите</span>
              <h2 className="mb-3 font-manrope text-xl font-light text-crema md:text-2xl">Три отдельные части, три отдельные стоимости</h2>
              <p className="mb-5 font-manrope text-sm leading-relaxed text-crema/60">
                Титановый винт, абатмент, который его соединяет, и керамическая коронка сверху. Два предложения могут сильно отличаться просто потому, что одно из них оценивает только винт.
              </p>
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-crema/5">
                <Image
                  src="https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-intraoral-implantes-dentales-24-ceramicas-rehabilitacion-completa-dr-ariel-merino-am-estetica-dental-buenos-aires"
                  alt="До и после полной реабилитации с зубными имплантами и 24 керамическими реставрациями — Dr. Ariel Merino, AM Estética Dental"
                  fill
                  sizes="(max-width: 768px) 92vw, 420px"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 font-manrope text-[11px] text-crema/35">Реальный случай: импланты и 24 керамические реставрации.</p>
            </div>
          </div>
        </section>

        <Contacto lang="ru" />
      </main>
    </>
  );
}
