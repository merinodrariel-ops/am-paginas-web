import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import Contacto from "@/components/Contacto";
import { hreflangFor } from "@/lib/i18n-routes";
import ImplantVideoShowcase from "@/components/ImplantVideoShowcase";

const CANONICAL = "https://www.amesteticadental.com/ru/dental-implants-buenos-aires";
const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Здравствуйте!%20Хочу%20узнать%20о%20зубной%20имплантации.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: "Зубная имплантация в Буэнос-Айресе — стоимость и процесс",
  description:
    "Импланты Neodent от USD 1 500 и Straumann от USD 2 000, с хирургией и костной пластикой. С коронкой — от USD 3 000. Dr. Ariel Merino.",
  alternates: { canonical: CANONICAL, languages: hreflangFor("/implantes-dentales-buenos-aires") },
  keywords: "зубная имплантация Буэнос-Айрес, стоимость импланта Аргентина, импланты Пуэрто-Мадеро, стоматологический туризм импланты",
  openGraph: {
    title: "Зубная имплантация в Буэнос-Айресе | AM Estética Dental",
    description:
      "Импланты Neodent от USD 1 500 и Straumann от USD 2 000, с полной хирургией. Цифровое планирование в Пуэрто-Мадеро, Буэнос-Айрес.",
    url: CANONICAL,
    locale: "ru_RU",
    type: "website",
  },
};

const faqItems = [
  {
    pregunta: "Сколько длится процесс зубной имплантации?",
    respuesta:
      "Имплант устанавливается в ходе операции продолжительностью 45–60 минут (Этап 1). Остеоинтеграция занимает 2–3 месяца. После интеграции устанавливается окончательная коронка (Этап 2). Весь процесс длится 3–4 месяца.",
  },
  {
    pregunta: "Больно ли ставить имплант?",
    respuesta:
      "Операция проводится под местной анестезией, поэтому во время процедуры боли нет. Первые 2–3 дня может быть лёгкий дискомфорт, который контролируется обезболивающими. Большинство пациентов возвращаются к обычной деятельности на следующий день.",
  },
  {
    pregunta: "Сколько служит зубной имплант?",
    respuesta:
      "При хорошей гигиене, регулярных осмотрах и здоровых привычках имплант может оставаться стабильным многие годы. Его долгосрочная работа зависит от общего состояния здоровья, кости, мягких тканей и ухода. Коронку со временем может понадобиться заменить.",
  },
  {
    pregunta: "Может ли имплант поставить любой человек?",
    respuesta:
      "Нужен достаточный объём костной ткани челюсти и состояние здоровья, совместимое с имплантацией. Первый приём — клиническая оценка. Если для оценки кости нужна КЛКТ (конусно-лучевая томография), её назначают отдельно в центре визуализации.",
  },
  {
    pregunta: "Нужны ли рентгеновские снимки или КЛКТ на первой консультации?",
    respuesta:
      "Если у вас есть свежие рентгеновские снимки или исследования, принесите их — они могут быть полезны. Для визита на первую консультацию они не обязательны. Если после этого КЛКТ будет клинически показана, её назначают отдельно, и она не входит в стоимость консультации.",
  },
  {
    pregunta: "Какая инвестиция требуется для зубного импланта в Буэнос-Айресе?",
    respuesta:
      "Есть два варианта и больше ничего: имплант Neodent® от USD 1 500 и Straumann® от USD 2 000. Эта сумма — полная операция: она уже включает удаление зуба, костную пластику и мембрану, если они нужны участку. Окончательная коронка стоит USD 1 500 и одинакова для обеих систем — меняется винт, а не то, что видно. Её устанавливают через 2–3 месяца, когда имплант интегрировался, поэтому итог составляет USD 3 000 с Neodent® или USD 3 500 с Straumann®.",
  },
  {
    pregunta: "Входят ли импланты в полную реабилитацию полости рта?",
    respuesta:
      "В комплексных реабилитациях полости рта с общей инвестицией USD 24 000–30 000 обычно в общий план входят от одного до четырёх имплантов вместе с керамическими реставрациями. Костная и мягкотканная пластика также может быть включена, если это клинически показано. Точное количество и объём подтверждаются после клинической оценки и необходимых исследований.",
  },
  {
    pregunta: "Можно ли поставить импланты, если я приезжаю из-за границы?",
    respuesta:
      "Импланты требуют периода заживления 2–3 месяца между операцией и окончательной коронкой, поэтому обычно это две поездки, а не одна. Мы заранее планируем график вместе с вами и координируем всё дистанционно между визитами. Если у вас только одна поездка, мы честно скажем, что можно завершить, а что нет.",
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

const medicalSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  name: "Зубная имплантация в Буэнос-Айресе — AM Estética Dental",
  url: CANONICAL,
  inLanguage: "ru",
  about: { "@type": "MedicalProcedure", name: "Зубной имплант", bodyLocation: "Верхняя и нижняя челюсть" },
  author: {
    "@type": "Person",
    name: "Dr. Ariel Merino",
    jobTitle: "Специалист по эстетической стоматологии и высокосложной реабилитации полости рта",
    alumniOf: "UCALP",
    award: "Приглашённый лектор, University of Pennsylvania",
  },
  provider: {
    "@type": "Dentist",
    name: "AM Estética Dental",
    url: "https://www.amesteticadental.com",
    telephone: "+54 9 11 7021-9298",
    priceRange: "$$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Camila O'Gorman 412, Office 101",
      addressLocality: "Puerto Madero",
      addressRegion: "Ciudad Autónoma de Buenos Aires",
      addressCountry: "AR",
    },
  },
};

const OPTIONS = [
  { tipo: "Имплант Neodent®", precio: "от USD 1 500", nota: "Полная операция: удаление + костная пластика + мембрана при необходимости" },
  { tipo: "Имплант Straumann®", precio: "от USD 2 000", nota: "Полная операция: удаление + костная пластика + мембрана при необходимости" },
  { tipo: "Окончательная коронка", precio: "USD 1 500", nota: "Одинакова для обеих систем. Устанавливается через 2–3 месяца, когда имплант интегрировался" },
  { tipo: "Итого, с коронкой", precio: "от USD 3 000", nota: "USD 3 500, если имплант — Straumann®" },
  { tipo: "Полная реабилитация", precio: "USD 24 000 – 30 000", nota: "Обычно включают от одного до четырёх имплантов" },
];

export default function RuDentalImplantsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema) }} />

      <Navbar />

      <main className="bg-carbon text-crema font-manrope">

        {/* HERO */}
        <section className="relative min-h-[75dvh] flex items-center px-6 md:px-12 pt-32 pb-20">
          <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
          <div className="max-w-4xl mx-auto w-full">
            <span className="text-oro uppercase tracking-[0.4em] text-xs block mb-8">Буэнос-Айрес · Пуэрто-Мадеро</span>
            <h1 className="text-5xl md:text-6xl font-light text-crema leading-[1.02] mb-7">
              Зубная имплантация<br />
              <span className="font-cormorant italic text-oro">в Буэнос-Айресе</span>
            </h1>
            <p className="text-crema/68 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-2xl">
              Стабильное долгосрочное решение при отсутствии зубов. Импланты Straumann и Neodent швейцарской группы Straumann. Компьютерно-управляемое цифровое планирование. Остеоинтеграция за 2–3 месяца.
            </p>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-semibold text-base hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]"
            >
              Узнайте, нужен ли вам имплант →
            </a>
          </div>
        </section>

        <section className="py-20 px-6 md:px-12 bg-carbon border-y border-oro/10">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
            <div>
              <span className="text-oro uppercase tracking-[0.4em] text-[10px] block mb-4">Комплексная реабилитация полости рта</span>
              <h2 className="text-3xl md:text-4xl font-light text-crema leading-tight mb-5">
                Обычно в план входят от одного до четырёх имплантов, <span className="font-cormorant italic text-oro">включённых в общий план.</span>
              </h2>
              <p className="text-crema/60 text-sm md:text-base leading-relaxed">
                При полной реабилитации улыбки импланты не планируются как отдельные позиции. В комплексных планах с общей инвестицией <strong className="text-crema font-medium">USD 24 000–30 000</strong> обычно включают от одного до четырёх имплантов вместе с керамическими реставрациями.
              </p>
            </div>
            <div className="border border-oro/20 rounded-2xl p-6 md:p-8 bg-carbon-soft">
              <p className="text-oro text-xs uppercase tracking-[0.25em] mb-5">При клинической необходимости план может включать</p>
              <ul className="space-y-3 text-crema/65 text-sm">
                <li className="flex gap-3"><span className="text-oro">◆</span> От одного до четырёх имплантов Straumann® или Neodent®</li>
                <li className="flex gap-3"><span className="text-oro">◆</span> Наращивание или пластику кости</li>
                <li className="flex gap-3"><span className="text-oro">◆</span> Пластику мягких тканей для эстетической поддержки</li>
                <li className="flex gap-3"><span className="text-oro">◆</span> Коронки и керамические реставрации, спланированные как единая система</li>
              </ul>
              <p className="text-crema/35 text-xs leading-relaxed mt-5 pt-5 border-t border-oro/10">Точный объём зависит от диагностики, расположения имплантов и биологической сложности. Если КЛКТ клинически показана, её назначают отдельно.</p>
            </div>
          </div>
        </section>

        <ImplantVideoShowcase lang="ru" />

        {/* ИНВЕСТИЦИЯ */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Ориентировочные суммы</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-12">
              Какова инвестиция в имплант{" "}
              <span className="font-cormorant italic text-oro">в Буэнос-Айресе?</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {OPTIONS.map((o) => (
                <div key={o.tipo} className="border border-oro/15 rounded-2xl p-6 bg-carbon">
                  <p className="text-oro text-[9px] uppercase tracking-widest mb-2">{o.tipo}</p>
                  <p className="text-oro font-semibold text-xl mb-1">{o.precio}</p>
                  <p className="text-crema/40 text-xs">{o.nota}</p>
                </div>
              ))}
            </div>
            <p className="text-crema/30 text-xs">
              Инвестиция определяется после клинической оценки и необходимых исследований. Снимки назначаются отдельно.
            </p>
          </div>
        </section>

        {/* ПРОЦЕСС */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Процесс</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
              От диагностики{" "}
              <span className="font-cormorant italic text-oro">до окончательной коронки</span>
            </h2>
            <div className="space-y-0">
              {[
                { n: "01", t: "Клиническая оценка", d: "Мы оцениваем состояние полости рта и смотрим свежие рентгеновские снимки, если они у вас есть. Для первого приёма эти снимки не обязательны." },
                { n: "02", t: "Визуализация при показаниях", d: "Если для измерения объёма кости нужна КЛКТ, мы назначаем её отдельно в центре визуализации до хирургического планирования." },
                { n: "03", t: "Направленное цифровое планирование", d: "Мы моделируем установку на компьютере, чтобы операция была максимально точной и предсказуемой." },
                { n: "04", t: "Операция установки", d: "Процедура продолжительностью 45–60 минут под местной анестезией. Большинство пациентов возвращаются к обычной деятельности на следующий день." },
                { n: "05", t: "Остеоинтеграция", d: "Имплант срастается с костью за 2–3 месяца. В этот период мы координируем контрольные осмотры." },
                { n: "06", t: "Окончательная коронка", d: "После интеграции устанавливаем финальную керамическую или циркониевую коронку, изготовленную в нашей собственной лаборатории." },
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

        {/* FAQ */}
        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-3xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Частые вопросы</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              Всё о{" "}
              <span className="font-cormorant italic text-oro">зубной имплантации</span>
            </h2>
            <SeoFaq items={faqItems} />
          </div>
        </section>

        {/* ГРУППА STRAUMANN */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="relative aspect-square max-w-sm mx-auto">
              <Image
                src="https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/implantes-dentales-am/implante-dental-neodent-grupo-straumann-despiece-corona-pilar-tornillo-fondo-negro-am-estetica-dental-puerto-madero"
                alt="Зубной имплант Neodent из группы Straumann, объёмная развёртка: коронка, абатмент и титановый винт — AM Estética Dental, Пуэрто-Мадеро, Буэнос-Айрес"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
            <div>
              <span className="text-oro uppercase tracking-[0.4em] text-xs block mb-4">Группа Straumann · Швейцария</span>
              <h2 className="text-2xl font-light text-crema mb-4">Швейцарские импланты <span className="font-cormorant italic text-oro">первого уровня.</span></h2>
              <p className="text-crema/60 text-sm leading-relaxed mb-4">Мы работаем исключительно с имплантами группы Straumann: Neodent (премиум-класс) и Straumann (высший класс, мировой лидер). Оба — швейцарские титановые импланты, подкреплённые самой сильной научной доказательной базой в этой области.</p>
              <p className="text-crema/60 text-sm leading-relaxed mb-6">Каждая коронка создаётся так, чтобы повторять цвет и прозрачность ваших натуральных зубов. Наш подход всегда биомиметический: никто не должен замечать, что у вас имплант.</p>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-oro text-sm hover:text-oro/80 transition-colors">Узнать инвестицию для моего случая →</a>
            </div>
          </div>
        </section>

        {/* РЕАЛЬНЫЕ СЛУЧАИ */}
        <section className="py-16 px-6 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10">
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-[10px] block mb-3">Реальные случаи</span>
              <h2 className="text-2xl font-light text-crema">
                Реальные реабилитации <span className="font-cormorant italic text-oro">в AM Estética Dental.</span>
              </h2>
              <p className="text-crema/45 text-sm mt-3 max-w-xl">
                Адентия (врождённое отсутствие зубов): импланты + 24 керамические реставрации. Одна из самых сложных реабилитаций, выполненных Dr. Ariel Merino.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {[
                { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-rostro-portada-mega-transformacion-rehabilitacion-oral-dr-ariel-merino-am-estetica-dental", alt: "Адентия до и после — полная реабилитация с имплантами и керамикой — Dr. Ariel Merino AM Estética Dental" },
                { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-intraoral-implantes-dentales-24-ceramicas-rehabilitacion-completa-dr-ariel-merino-am-estetica-dental-buenos-aires", alt: "Внутриротовой вид до и после — зубные импланты и 24 керамические реставрации — AM Estética Dental Буэнос-Айрес" },
                { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-labios-sonrisa-portada-carillas-ceramicas-alineadores-invisibles-dr-ariel-merino-am-estetica-dental", alt: "Губы и улыбка до и после — адентия, леченная имплантами и керамическими виниров — Dr. Ariel Merino AM Estética Dental" },
              ].map((foto) => (
                <div key={foto.src} className="relative aspect-square rounded-2xl overflow-hidden border border-oro/10 group">
                  <Image src={foto.src} alt={foto.alt} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/casos-antes-y-despues" className="inline-flex items-center gap-2 text-oro/70 hover:text-oro font-manrope text-sm transition-colors">
                Все клинические случаи →
              </Link>
            </div>
          </div>
        </section>

        <Contacto lang="ru" />
      </main>
    </>
  );
}
