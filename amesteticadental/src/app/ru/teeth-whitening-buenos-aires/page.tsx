import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SeoFaq from "@/components/seo/SeoFaq";
import Contacto from "@/components/Contacto";
import CasosBanda from "@/components/CasosBanda";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIO } from "@/lib/anio";

const CANONICAL = "https://www.amesteticadental.com/ru/teeth-whitening-buenos-aires";
const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Здравствуйте!%20Хочу%20узнать%20об%20отбеливании%20зубов.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: `Домашнее отбеливание зубов в Буэнос-Айресе (${ANIO})`,
  description:
    "Домашнее отбеливание зубов в Пуэрто-Мадеро: индивидуальные капы и гель низкой концентрации за 7–10 дней. Меньше риск чувствительности.",
  alternates: { canonical: CANONICAL, languages: hreflangFor("/blanqueamiento-dental-precio-buenos-aires") },
  openGraph: {
    title: "Домашнее отбеливание зубов в Буэнос-Айресе | AM Estética Dental",
    description: "Индивидуальные капы, гель низкой концентрации, 7–10 дней. Пуэрто-Мадеро, Буэнос-Айрес.",
    url: CANONICAL,
    locale: "ru_RU",
    type: "website",
  },
};

const faqItems = [
  {
    pregunta: "Почему домашнее отбеливание, а не в клинике?",
    respuesta:
      "Потому что это безопаснее, а результат такой же хороший. Отбеливание в кресле использует гель высокой концентрации, чтобы получить заметное изменение за один сеанс, что повышает риск чувствительности, раздражения дёсен и повреждения эмали. Домашнее отбеливание использует низкую концентрацию (карбамид пероксид 10–16%) в течение 7–10 дней: тот же результат с гораздо меньшим риском.",
  },
  {
    pregunta: "Больно ли при домашнем отбеливании?",
    respuesta:
      "Риск чувствительности гораздо ниже, чем при отбеливании в клинике, именно потому что концентрация геля низкая. Если она всё же возникает, обычно она лёгкая и временная. Помогает слегка подсушить зубы перед тем, как установить капу с гелем.",
  },
  {
    pregunta: "Нужно ли соблюдать диету из светлых продуктов?",
    respuesta:
      "Нет. В отличие от старых рекомендаций, при этом методе вы продолжаете питаться обычно в течение 7–10 дней. Не нужно отказываться от кофе, вина или каких-либо конкретных продуктов.",
  },
  {
    pregunta: "Сколько часов в день нужно носить капу?",
    respuesta:
      "Два–три часа, если вы используете её днём. На практике почти все пациенты (99,9%) предпочитают просто спать в капе: так проще и не нарушается привычный распорядок.",
  },
  {
    pregunta: "Сколько длится результат отбеливания?",
    respuesta:
      "От 1 до 3 лет в зависимости от привычек. Кофе, вино, чай и табак ускоряют повторное потемнение. С поддерживающими шприцами и теми же капами подправить результат несложно.",
  },
  {
    pregunta: "Можно ли отбелить виниры или коронки?",
    respuesta:
      "Нет. Отбеливание работает только на натуральной эмали. Керамика, композиты и коронки не меняют цвет. Если у вас есть существующие реставрации, мы оцениваем это на первичной консультации, чтобы правильно согласовать лечение.",
  },
  {
    pregunta: "Работает ли отбеливание при флюорозе или пятнах от тетрациклина?",
    respuesta:
      "Такие пятна хуже поддаются обычному отбеливанию. В этих случаях керамические виниры или контактные линзы обычно лучший вариант, чтобы получить желаемый результат.",
  },
  {
    pregunta: "Сколько стоит домашнее отбеливание зубов в Буэнос-Айресе?",
    respuesta:
      "Инвестиция включает сканирование, две индивидуальные капы и набор шприцов с гелем на 7–10 дней лечения. Точная инвестиция определяется на первичной консультации, по результатам диагностики.",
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

const BLANQ_CDN = "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/blanqueamiento-ambulatorio";
const IMG = {
  cubeta: `${BLANQ_CDN}/cubeta-blanqueamiento-dental-ambulatoria-a-medida-editorial-dr-ariel-merino-am-estetica-dental-buenos-aires`,
  jeringas: `${BLANQ_CDN}/jeringas-gel-blanqueamiento-dental-ambulatorio-editorial-dr-ariel-merino-am-estetica-dental-buenos-aires`,
};
const VIDEO_CUBETA = {
  mp4: "https://res.cloudinary.com/drctvgyqd/video/upload/q_auto/blanqueamiento-ambulatorio/cubeta-blanqueamiento-giro-360-dr-ariel-merino-am-estetica-dental-buenos-aires.mp4",
  poster: IMG.cubeta,
};
const VIDEO_JERINGAS = {
  mp4: "https://res.cloudinary.com/drctvgyqd/video/upload/q_auto/blanqueamiento-ambulatorio/jeringas-blanqueamiento-giro-360-dr-ariel-merino-am-estetica-dental-buenos-aires.mp4",
  poster: IMG.jeringas,
};

const TIPOS = [
  {
    titulo: "Сканирование и индивидуальные капы",
    desc: "Сканируем вашу челюсть и изготавливаем две капы — верхнюю и нижнюю — по мерке, как костюм. Никаких готовых слепков из аптеки.",
    ideal: "Первый шаг всегда. Без хорошо подогнанных кап отбеливание будет неравномерным.",
  },
  {
    titulo: "Шприцы с гелем, дома",
    desc: "Даём шприцы с гелем на основе карбамид пероксида 10–16% — низкой концентрации. Наносите гель сами в капы.",
    ideal: "Большинство пациентов используют его во сне; можно также 2–3 часа в день.",
  },
  {
    titulo: "7–10 дней использования",
    desc: "Процесс накопительный: каждую ночь гель продолжает работать. Диета из светлых продуктов и ограничения в еде не нужны.",
    ideal: "Пациенты, которым нужен ровный и долгий результат с минимальным риском чувствительности.",
  },
];

const CASOS = [
  { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carilla-unitaria-incisivo-central-oscurecido/carilla-unitaria-incisivo-central-comparativa-labios-sonrisa-resinas-blanqueamiento-am-estetica-dental", alt: "Сравнение губ и улыбки после отбеливания и композитных реставраций — AM Estética Dental, Буэнос-Айрес" },
  { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/carilla-unitaria-incisivo-central-oscurecido/carilla-unitaria-incisivo-central-ceramica-resultado-natural-dr-ariel-merino-am-estetica-dental", alt: "Natural result after whitening and a single ceramic veneer — Dr. Ariel Merino, AM Estética Dental" },
  { src: "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/galeria/caso-carillas-ceramicas-antes-despues-01-am-estetica-dental", alt: "До и после — керамические виниры и отбеливание — AM Estética Dental, Буэнос-Айрес" },
];

export default function RuTeethWhiteningPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      <main className="bg-carbon text-crema font-manrope">

        <section className="relative min-h-[70dvh] flex items-center px-6 md:px-12 pt-36 pb-20 overflow-hidden">
          <div className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-oro/6 blur-[130px] pointer-events-none" />
          <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
            <div>
            <span className="text-oro uppercase tracking-[0.4em] text-xs block mb-8">Буэнос-Айрес · Пуэрто-Мадеро</span>
            <h1 className="text-5xl md:text-6xl font-light text-crema leading-[1.02] mb-7">
              Домашнее отбеливание<br />
              <span className="font-cormorant italic text-oro">в вашем ритме</span>
            </h1>
            <p className="text-crema/68 text-lg md:text-xl font-light leading-relaxed mb-4 max-w-2xl">
              Без ламп и без спешки в кресле. Индивидуальные капы для верхней и нижней челюсти, гель низкой концентрации, 7–10 дней дома — под наблюдением Dr. Ariel Merino в Пуэрто-Мадеро, Буэнос-Айрес.
            </p>
            <div className="flex items-center gap-4 mb-8 p-4 border border-oro/20 rounded-xl">
              <div>
                <p className="text-oro font-semibold text-2xl font-cormorant italic">7–10 дней</p>
                <p className="text-crema/50 text-sm">применения · постепенный результат</p>
              </div>
              <div className="w-px h-12 bg-oro/20" />
              <div>
                <p className="text-oro font-semibold text-2xl font-cormorant italic">Без «белой диеты»</p>
                <p className="text-crema/50 text-sm">вы едите как обычно</p>
              </div>
            </div>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-semibold text-base hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">
              Узнать стоимость для моего случая →
            </a>
            </div>
            <figure className="relative aspect-square overflow-hidden rounded-2xl border border-oro/15 bg-carbon/50">
              <Image
                src={IMG.cubeta}
                alt="Индивидуальная капа для домашнего отбеливания под наблюдением врача AM Estética Dental, Пуэрто-Мадеро"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full border border-oro/30 bg-carbon/80 px-3 py-1.5 text-xs text-oro">
                Индивидуальная капа · AM Estética Dental
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">Как это работает</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-6">
              Как работает <span className="font-cormorant italic text-oro">домашнее отбеливание</span>
            </h2>
            <p className="text-crema/60 text-sm leading-relaxed mb-12 max-w-2xl">
              Мы не предлагаем отбеливание в кресле (LED или лазер, за одну сессию) — и не рекомендуем его: высокая концентрация геля повышает риск чувствительности, повреждения эмали и раздражения дёсен. Мы используем домашний метод: это как если бы кто-то убирал ваш дом 24 часа в сутки в течение 7–10 дней, вместо 20-минутной уборки.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {TIPOS.map((t) => (
                <div key={t.titulo} className="border border-oro/15 rounded-2xl p-6 bg-carbon">
                  <h3 className="font-semibold text-crema text-sm mb-3">{t.titulo}</h3>
                  <p className="text-crema/60 text-xs leading-relaxed mb-4">{t.desc}</p>
                  <p className="text-oro/60 text-[10px] uppercase tracking-widest">{t.ideal}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-oro/15 bg-carbon-soft">
                <video
                  src={VIDEO_CUBETA.mp4}
                  poster={VIDEO_CUBETA.poster}
                  autoPlay muted loop playsInline preload="metadata"
                  aria-label="Индивидуальная капа для домашнего отбеливания, вращается"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-oro/15 bg-carbon-soft">
                <video
                  src={VIDEO_JERINGAS.mp4}
                  poster={VIDEO_JERINGAS.poster}
                  autoPlay muted loop playsInline preload="metadata"
                  aria-label="Шприцы с гелем для домашнего отбеливания, вращаются"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
            <p className="text-crema/30 text-xs mb-8">Капа и шприцы с гелем на основе карбамид пероксида 10–16%. Иллюстрация.</p>
            <h2 className="text-2xl font-light text-crema mb-4">
              Сколько стоит <span className="font-cormorant italic text-oro">домашнее отбеливание зубов?</span>
            </h2>
            <p className="text-crema/55 text-sm mb-10 max-w-xl">В стоимость входят сканирование, две индивидуальные капы (для верхней и нижней челюсти) и шприцы с гелем на 7–10 дней лечения. Точная стоимость определяется на консультации, по результатам диагностики.</p>
            <div className="border border-oro/15 rounded-2xl p-8 max-w-md bg-carbon">
              <p className="text-oro text-[9px] uppercase tracking-widest mb-2">Домашнее отбеливание</p>
              <p className="text-crema/70 text-sm leading-relaxed mb-4">Сканирование + индивидуальные капы для верхней и нижней челюсти + набор шприцов с гелем на 7–10 дней · контрольный осмотр включён.</p>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-oro hover:text-oro-light font-semibold text-sm transition-colors">
                Узнать точную стоимость →
              </a>
            </div>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12">
          <div className="max-w-3xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6 text-center">Частые вопросы</span>
            <h2 className="text-3xl md:text-4xl font-manrope font-light text-crema leading-tight mb-14 text-center">
              Всё об{" "}
              <span className="font-cormorant italic text-oro">отбеливании зубов</span>
            </h2>
            <SeoFaq items={faqItems} />
          </div>
        </section>

        <section className="py-24 px-6 md:px-12 bg-carbon-soft border-t border-oro/10">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10 text-center">
              <span className="text-oro font-manrope uppercase tracking-[0.4em] text-[10px] block mb-3">Реальные случаи</span>
              <h2 className="text-2xl md:text-3xl font-manrope font-light text-crema">
                Реальные результаты <span className="font-cormorant italic text-oro">в AM Estética Dental.</span>
              </h2>
              <p className="text-crema/45 text-sm mt-3 max-w-xl mx-auto">Отбеливание зубов в сочетании с эстетическими процедурами. Результаты без фильтров.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {CASOS.map((foto) => (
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

        <section className="px-6 py-16 text-center border-t border-oro/10">
          <h2 className="font-light text-3xl text-crema mb-4">Индивидуальные капы. Вы сами выбираете, когда их носить.</h2>
          <p className="text-crema/50 text-base mb-8 max-w-sm mx-auto">Напишите нам в WhatsApp, и мы назначим вам визит в Пуэрто-Мадеро для сканирования.</p>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-oro text-carbon px-10 py-5 rounded-full font-semibold text-lg hover:bg-oro/90 transition-[color,background-color,border-color,opacity,box-shadow,transform,filter]">
            Записаться на домашнее отбеливание →
          </a>
          <p className="text-crema/25 text-xs mt-4">Camila O&apos;Gorman 412, Puerto Madero · Buenos Aires</p>
        </section>

        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-t border-oro/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-8 text-center">Вас может заинтересовать</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { nombre: "Керамические виниры", desc: "Когда одного отбеливания недостаточно для нужной вам перемены.", href: "/ru/porcelain-veneers-buenos-aires" },
                { nombre: "Дизайн улыбки", desc: "Планирование полного результата до начала работы.", href: "/ru/smile-design-buenos-aires" },
                { nombre: "Стоматологический туризм", desc: "Как спланировать поездку на лечение (на испанском).", href: "/turismo-dental" },
              ].map((t) => (
                <Link key={t.nombre} href={t.href} className="border border-oro/15 rounded-2xl p-6 bg-carbon hover:border-oro/35 transition-colors group">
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
              tratamientos={["Single Veneer", "Ceramic Veneers"]}
              cantidad={3}
              eyebrow="Когда отбеливания недостаточно"
              titulo="Случаи, которые отбеливание не решает"
              bajada="Внутренние пятна, зубы, потемневшие после эндодонтического лечения, эрозия эмали: в этих случаях цвет не исправить одним отбеливанием."
            />
          </div>
        </section>

        <Contacto lang="ru" />
      </main>
    </>
  );
}
