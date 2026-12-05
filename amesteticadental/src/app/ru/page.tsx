import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import Contacto from "@/components/Contacto";
import BreadcrumbsSchema from "@/components/seo/BreadcrumbsSchema";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIOS_LABEL_RU } from "@/lib/trayectoria";
import { RESENAS } from "@/lib/reviews";

const CANONICAL = "https://www.amesteticadental.com/ru";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: "Виниры и дизайн улыбки в Буэнос-Айресе | AM",
  description:
    "Керамические виниры и цифровой дизайн улыбки в Пуэрто-Мадеро, Буэнос-Айрес. Собственная лаборатория: естественный результат за 10–14 дней. Отмечена Forbes.",
  keywords:
    "виниры Буэнос-Айрес, дизайн улыбки Аргентина, стоматолог-эстетист Буэнос-Айрес, стоматологический туризм Аргентина, Dr. Ariel Merino",
  alternates: {
    canonical: CANONICAL,
    languages: hreflangFor("/"),
  },
  openGraph: {
    title: "Виниры и дизайн улыбки в Буэнос-Айресе | AM",
    description:
      "Клиника эстетической стоматологии в Пуэрто-Мадеро, отмеченная Forbes. Естественный дизайн улыбки с собственной лабораторией, лечение за одну поездку.",
    url: CANONICAL,
    siteName: "AM Estética Dental",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "https://www.amesteticadental.com/og-image.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Виниры и дизайн улыбки в Буэнос-Айресе | AM",
    description:
      "Естественный дизайн улыбки с собственной лабораторией в Пуэрто-Мадеро, Буэнос-Айрес. Dr. Ariel Merino.",
    images: ["https://www.amesteticadental.com/og-image.jpg"],
  },
};

const faqItems = [
  {
    pregunta: "Сколько стоят керамические виниры в Буэнос-Айресе?",
    respuesta:
      "Инвестиция зависит от материала (керамика или композит), количества зубов и исходного состояния зубного ряда. В AM Estética Dental мы работаем в USD и предлагаем собственное рассрочки. Точную сумму для вашего случая определяет первичная консультация. Большинство пациентов ценят скорость: собственная лаборатория позволяет выдать финальный результат за считанные дни.",
  },
  {
    pregunta: "Виниры повреждают или стачивают зубы?",
    respuesta:
      "Мы используем минимально инвазивные методики: в большинстве случаев обточка эмали минимальна, но честно говоря, обычно какая-то подготовка всё же нужна, даже для ультраниров. Объём зависит от вашего случая, и мы подробно объясняем это на первой консультации. Наша цель — убрать как можно меньше структуры зуба.",
  },
  {
    pregunta: "В чём разница между керамическими и композитными виниром?",
    respuesta:
      "Керамические виниры служат дольше (10–20 лет), лучше имитируют натуральную эмаль и не окрашиваются. Композитные виниры стоят дешевле и устанавливаются за один сеанс, но служат 5–7 лет. Выбор зависит от вашего случая, бюджета и эстетической цели.",
  },
  {
    pregunta: "Сколько длится процесс установки виниров?",
    respuesta:
      "Весь процесс завершается за 2–3 сеанса в течение 2–4 недель. На первом сеансе мы цифрово моделируем вашу улыбку и показываем предварительный результат. Только после вашего одобрения переходим к подготовке и установке. Для пациентов из других стран мы сжимаем это в одну поездку продолжительностью 10–14 дней.",
  },
  {
    pregunta: "Что такое ультраниры (виниры без обточки)?",
    respuesta:
      "Ультраниры — это очень тонкие керамические накладки толщиной около 0,3 мм, которые крепятся к зубу с минимальной обточкой эмали. Это самый консервативный вариант, он показан, когда зуб здоров, а вы хотите улучшить только цвет или форму поверхности. Даже при этой методике обычно требуется минимальная подготовка — мы лучше скажем вам это заранее, чем пообещаем обратное.",
  },
  {
    pregunta: "Сколько служат керамические виниры?",
    respuesta:
      "При правильном уходе керамические виниры служат 10–20 лет. Важно не грызть твёрдые предметы, носить капу, если вы скрипите зубами, и поддерживать регулярную гигиену полости рта.",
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

const dentistSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "AM Estética Dental",
  url: CANONICAL,
  image: "https://www.amesteticadental.com/og-image.jpg",
  description:
    "Клиника эстетической стоматологии в Пуэрто-Мадеро, Буэнос-Айрес. Керамические виниры, ультраниры и цифровой дизайн улыбки с собственной зуботехнической лабораторией.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Camila O'Gorman 412, Office 101",
    addressLocality: "Puerto Madero",
    addressRegion: "Buenos Aires",
    postalCode: "C1107DED",
    addressCountry: "AR",
  },
  geo: { "@type": "GeoCoordinates", latitude: -34.620858, longitude: -58.3609047 },
  telephone: "+5491170219298",
  priceRange: "$$$$",
  availableLanguage: ["Russian", "Spanish", "English"],
  founder: { "@type": "Person", name: "Dr. Ariel Merino" },
};

const WA_LINK = "https://api.whatsapp.com/send?phone=5491170219298&text=Здравствуйте!%20Хочу%20узнать%20подробнее%20о%20виниров.";

const SERVICIOS = [
  { nombre: "Керамические виниры", desc: "Керамика, композит и ультраниры для изменения цвета и формы.", href: "/ru/porcelain-veneers-buenos-aires" },
  { nombre: "Инвестиция в виниры", desc: "Ориентировочные цены в USD, рассрочка от клиники.", href: "/ru/veneers-cost-buenos-aires" },
  { nombre: "Дизайн улыбки", desc: "Цифровое моделирование улыбки до того, как мы начнём лечение.", href: "/ru/smile-design-buenos-aires" },
  { nombre: "Зубные импланты", desc: "Стабильное долгосрочное решение при отсутствии зубов.", href: "/ru/dental-implants-buenos-aires" },
  { nombre: "Стоимость имплантов", desc: "Прозрачные цифры в USD по каждому этапу лечения.", href: "/ru/dental-implants-cost-buenos-aires" },
  { nombre: "Отбеливание зубов", desc: "Домашнее отбеливание с индивидуальными капами и гелем низкой концентрации.", href: "/ru/teeth-whitening-buenos-aires" },
  { nombre: "Элайнеры", desc: "Прозрачные элайнеры с цифровым планированием.", href: "/ru/invisible-aligners-buenos-aires" },
];

export default function RuHomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dentistSchema).replace(/</g, "\\u003c") }}
      />
      <BreadcrumbsSchema items={[{ name: "Главная", item: "/ru" }]} />
      <Navbar />

      {/* 1. HERO */}
      <section className="relative min-h-[80dvh] flex items-center px-6 md:px-12 pt-32 pb-24 bg-carbon text-crema font-manrope">
        <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
        <div className="max-w-4xl mx-auto w-full">
          <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8">
            AM Estética Dental · Пуэрто-Мадеро · Буэнос-Айрес
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-light text-crema leading-[1.0] mb-7">
            Виниры и дизайн улыбки{" "}
            <span className="font-cormorant italic text-oro">в Буэнос-Айресе</span>
          </h1>
          <p className="text-crema/68 font-manrope text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
            Прежде чем трогать хотя бы один зуб, мы моделируем вашу улыбку в 3D и показываем результат на экране. Собственная лаборатория, естественный результат за 10–14 дней.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-oro text-carbon px-7 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro-light transition-colors"
            >
              Написать в WhatsApp →
            </a>
            <Link
              href="/en/dental-tourism-argentina"
              className="inline-flex items-center gap-2 text-crema/55 font-manrope text-sm hover:text-crema transition-colors pt-3 sm:pt-4"
            >
              Приехали из другой страны? →
            </Link>
          </div>
        </div>
      </section>

      {/* 2. УСЛУГИ */}
      <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10 text-crema font-manrope">
        <div className="max-w-5xl mx-auto">
          <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Лечение</span>
          <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14">
            Всё, что можно решить{" "}
            <span className="font-cormorant italic text-oro">в одном месте</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICIOS.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="border border-oro/15 rounded-2xl p-6 bg-carbon hover:border-oro/35 transition-colors group"
              >
                <h3 className="text-crema font-manrope font-medium text-sm mb-2 group-hover:text-oro transition-colors">{s.nombre}</h3>
                <p className="text-crema/55 font-manrope text-xs leading-relaxed">{s.desc}</p>
                <span className="text-oro/40 group-hover:text-oro transition-colors text-sm mt-3 block">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ДОВЕРИЕ */}
      <section className="py-24 px-6 md:px-12 text-crema font-manrope">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Почему AM</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
              Собственная лаборатория,{" "}
              <span className="font-cormorant italic text-oro">результат за дни</span>
            </h2>
            <p className="text-crema/70 font-manrope text-base leading-relaxed mb-6">
              Мы контролируем каждый этап изготовления в собственной лаборатории. Поэтому мы можем завершить полную трансформацию улыбки за одну поездку продолжительностью 10–14 дней. Dr. Ariel Merino ведёт ваш случай от начала до конца.
            </p>
            <p className="text-crema/70 font-manrope text-base leading-relaxed">
              Мы работаем с инвестицией в USD и предлагаем собственную рассрочку. Первичная консультация определяет план и точную сумму для вашего случая, без скрытых доплат.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {[
              { v: RESENAS.estrellas, l: RESENAS.ruLinea },
              { v: "Forbes", l: "Отмечена в Аргентине" },
              { v: ANIOS_LABEL_RU, l: "в эстетической стоматологии" },
              { v: "Пуэрто-Мадеро", l: "Буэнос-Айрес, Аргентина" },
            ].map((s) => (
              <div key={s.l} className="border border-oro/15 rounded-xl px-5 py-4 bg-carbon">
                <div className="text-oro font-manrope font-semibold text-base">{s.v}</div>
                <div className="text-crema-muted font-manrope text-xs mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQ */}
      <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10 text-crema font-manrope">
        <div className="max-w-3xl mx-auto">
          <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Частые вопросы</span>
          <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
            Всё о{" "}
            <span className="font-cormorant italic text-oro">эстетической стоматологии в Буэнос-Айресе</span>
          </h2>
          <SeoFaq items={faqItems} />
        </div>
      </section>

      {/* 5. КОНТАКТ */}
      <Contacto lang="ru" />
    </main>
  );
}
