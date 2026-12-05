import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import Contacto from "@/components/Contacto";
import CasosBanda from "@/components/CasosBanda";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIO } from "@/lib/anio";

const CANONICAL = "https://www.amesteticadental.com/ru/veneers-cost-buenos-aires";

// Примечание: URL и <title> используют "cost/price", потому что так ищут люди.
// В тексте говорим об ИНВЕСТИЦИИ, а не о "цене".
export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: `Стоимость виниров в Буэнос-Айресе — цены в USD ${ANIO} | AM`,
  description:
    "Сколько стоят виниры в Буэнос-Айресе: суммы в USD за единицу, что меняет инвестицию и что входит в стоимость.",
  alternates: {
    canonical: CANONICAL,
    languages: hreflangFor("/precio-carillas-dentales-buenos-aires"),
  },
  openGraph: {
    title: `Стоимость виниров в Буэнос-Айресе (USD ${ANIO}) | AM Estética Dental`,
    description:
      "Прозрачные суммы в USD для керамических и композитных виниров в Пуэрто-Мадеро, с собственной рассрочкой и собственной лабораторией.",
    url: CANONICAL,
    locale: "ru_RU",
    type: "website",
  },
};

const TABLE = [
  { tratamiento: "Керамические (фарфоровые) виниры", precio: "USD 1 000 – 1 500", duracion: "10 – 20 лет", sesiones: "2 – 3" },
  { tratamiento: "Композитные виниры", precio: "USD 500", duracion: "5 – 7 лет", sesiones: "1 – 2" },
  { tratamiento: "Ультраниры (виниры без обточки)", precio: "USD 1 000 – 1 500", duracion: "10 – 15 лет", sesiones: "2 – 3" },
  { tratamiento: "Полный цифровой дизайн улыбки", precio: "Оценивается индивидуально", duracion: "Постоянно", sesiones: "3 – 4" },
];

const faqItems = [
  {
    pregunta: "Какая инвестиция требуется для виниров в Буэнос-Айресе?",
    respuesta:
      "Керамические виниры — примерно от USD 1 000 до 1 500 за единицу, композитные — около USD 500 за единицу. Итоговая сумма зависит от количества единиц, сложности случая и объёма лабораторной работы. Первичная консультация определяет её точно.",
  },
  {
    pregunta: "Что сильнее всего меняет инвестицию: керамика или композит?",
    respuesta:
      "Материал — самый весомый отдельный фактор. Керамика требует лабораторной работы, более дорогих материалов и большего числа сеансов, и служит 10–20 лет. Композит ставится за креслом в меньшем числе сеансов и служит 5–7 лет. Правильный выбор зависит от вашего случая, а не только от суммы.",
  },
  {
    pregunta: "Доступна ли рассрочка?",
    respuesta:
      "Да. Мы предлагаем собственную рассрочку с фиксированной годовой ставкой 18%, первоначальный взнос 30–50% и платежи на 3, 6 или 12 месяцев. Суммы в USD оплачиваются в песо по официальному курсу Banco Nación на день платежа.",
  },
  {
    pregunta: "Почему AM — не самый дешёвый вариант?",
    respuesta:
      "Потому что мы не конкурируем ценой. Мы конкурируем результатом и временем: собственная лаборатория, материалы высокого класса, цифровое планирование и врач, который лично отвечает за каждый случай. Если приоритет — самое низкое предложение, мы честно скажем, что не подходим.",
  },
  {
    pregunta: "Что входит в инвестицию?",
    respuesta:
      "Полный цифровой дизайн улыбки, диагностическое обследование, керамические работы из нашей собственной лаборатории, сеансы установки, финальная подгонка и клиническое наблюдение. Никаких скрытых доплат в конце.",
  },
  {
    pregunta: "Стоит ли ехать из-за границы ради этой инвестиции?",
    respuesta:
      "Большинство наших пациентов из-за границы приезжают не ради экономии денег, а ради экономии времени. Собственная лаборатория позволяет завершить полную трансформацию улыбки за одну поездку продолжительностью 10–14 дней, вместо месяцев, которые сопоставимое лечение обычно занимает в других местах.",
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

const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Здравствуйте!%20Хочу%20узнать%20инвестицию%20для%20моего%20случая.";

export default function RuVeneersCostPage() {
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
              Стоимость виниров<br />
              <span className="font-cormorant italic text-oro">в Буэнос-Айресе</span>
            </h1>
            <p className="text-crema/68 font-manrope text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
              Реальные суммы в USD, без скрытых доплат. Ниже — что определяет инвестицию в каждом случае, что входит в неё и как работает рассрочка.
            </p>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
            >
              Узнать инвестицию для моего случая →
            </a>
          </div>
        </section>

        {/* TABLE */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Ориентировочные суммы</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-12">
              Инвестиция для{" "}
              <span className="font-cormorant italic text-oro">каждого вида лечения</span>
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-oro/20">
                    <th className="py-4 pr-4 font-manrope text-[10px] uppercase tracking-[0.28em] text-oro/70 font-medium">Лечение</th>
                    <th className="py-4 px-4 font-manrope text-[10px] uppercase tracking-[0.28em] text-oro/70 font-medium">Инвестиция / единица</th>
                    <th className="py-4 px-4 font-manrope text-[10px] uppercase tracking-[0.28em] text-oro/70 font-medium">Срок службы</th>
                    <th className="py-4 pl-4 font-manrope text-[10px] uppercase tracking-[0.28em] text-oro/70 font-medium">Сеансы</th>
                  </tr>
                </thead>
                <tbody>
                  {TABLE.map((row) => (
                    <tr key={row.tratamiento} className="border-b border-oro/8">
                      <td className="py-5 pr-4 font-manrope text-sm text-crema">{row.tratamiento}</td>
                      <td className="py-5 px-4 font-manrope text-sm text-oro font-medium">{row.precio}</td>
                      <td className="py-5 px-4 font-manrope text-sm text-crema/60">{row.duracion}</td>
                      <td className="py-5 pl-4 font-manrope text-sm text-crema/60">{row.sesiones}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-crema/30 font-manrope text-xs mt-6">
              * Ориентировочные суммы в USD за единицу, актуально на {ANIO}. Итоговая инвестиция определяется на первичной консультации, исходя из количества единиц и сложности случая. Суммы в USD оплачиваются в песо по официальному курсу Banco Nación.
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
                { n: "01", t: "Материал", d: "Керамика требует лабораторной работы и более дорогих материалов и служит 10–20 лет. Композит ставится за креслом и служит 5–7 лет." },
                { n: "02", t: "Количество единиц", d: "Одна изолированная накладка — это не то же самое, что полный дизайн улыбки из 8–10 единиц. Чем больше единиц, тем обычно выгоднее итоговая стоимость за единицу." },
                { n: "03", t: "Исходная точка", d: "Если есть стирание, прежние реставрации, работа с дёснами или проблемы прикуса, которые нужно решить раньше, план — и инвестиция — меняются." },
                { n: "04", t: "Сложность дизайна", d: "Тонкая коррекция — это не то же самое, что восстановление пропорций, режущего края и гармонии лица с нуля." },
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

        {/* NOT THE CHEAPEST */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Говорим честно</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
              AM — не{" "}
              <span className="font-cormorant italic text-oro">самый дешёвый вариант</span>
            </h2>
            <p className="text-crema/65 font-manrope text-base leading-relaxed">
              И не старается им быть. Мы не конкурируем ценой — мы конкурируем результатом и временем. Собственная лаборатория, материалы высокого класса, полностью цифровое планирование и врач, который лично отвечает за каждый случай. Если самое низкое предложение — ваш приоритет, мы лучше скажем сразу, что не подходим.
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
                { nombre: "Керамические виниры", desc: "Виды, процесс и чего ожидать от лечения.", href: "/ru/porcelain-veneers-buenos-aires" },
                { nombre: "Лечение за одну поездку", desc: "Как пациенты из-за границы делают это за одну поездку.", href: "/en/dental-tourism-argentina" },
                { nombre: "До и после", desc: "Реальные документированные случаи со сроками.", href: "/casos-antes-y-despues" },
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

        <section className="py-16 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <CasosBanda
              lang="ru"
              tratamientos={["Veneers"]}
              cantidad={6}
              titulo="Что на самом деле даёт эта сумма"
              bajada="Реальные случаи из клиники. В каждом указаны использованная керамика и техника — именно в них и кроется разница в стоимости."
            />
          </div>
        </section>

        <Contacto lang="ru" />
      </main>
    </>
  );
}
