import Image from "next/image";
import Link from "next/link";
import { getCasoBySlug } from "@/data/casos";
import { REHABILITACION_INTEGRAL } from "@/lib/precios-implantes";

const CASE_SLUG = "agenesia-dental-rehabilitacion-completa-implantes-24-ceramicas";
const CASE_IMAGE =
  "https://res.cloudinary.com/drctvgyqd/image/upload/q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-rostro-portada-mega-transformacion-rehabilitacion-oral-dr-ariel-merino-am-estetica-dental";

const COPY = {
  es: {
    numberLocale: "es-AR",
    alt: "Antes y después de una rehabilitación oral completa con implantes y 24 cerámicas — caso real de AM Estética Dental, Puerto Madero",
    badge: "Caso real · transformación completa",
    eyebrow: "Rehabilitación oral integral",
    rangeNote: "corresponde a",
    accent: "toda la transformación.",
    introAccent: "No es la inversión de un implante aislado.",
    intro: "Es una rehabilitación completa en la que se reconstruyen habitualmente entre 24 y 28 piezas con coronas o carillas, se recupera la mordida y se diseña la sonrisa como un único sistema.",
    description: "Cuando el caso lo requiere, entre uno y cuatro implantes suelen quedar incluidos dentro de ese plan integral, junto con los injertos de hueso o tejido indicados. En este caso real se combinaron implantes en las zonas de agenesia con 24 restauraciones cerámicas y una planificación multidisciplinaria.",
    veneers: "coronas o carillas",
    implants: "implantes incluidos*",
    complete: "Integral",
    function: "función + estética",
    link: "Ver la transformación completa →",
    note: "*La cantidad se confirma con la evaluación clínica y los estudios indicados.",
  },
  en: {
    numberLocale: "en-US",
    alt: "Before and after a full-mouth rehabilitation with implants and 24 ceramic restorations — real case from AM Estética Dental, Puerto Madero",
    badge: "Real case · complete transformation",
    eyebrow: "Full-mouth rehabilitation",
    rangeNote: "covers",
    accent: "the whole transformation.",
    introAccent: "It is not the investment for a single implant.",
    intro: "It is a complete rehabilitation in which 24 to 28 teeth are usually rebuilt with crowns or veneers, the bite is recovered and the smile is designed as a single system.",
    description: "When the case requires it, one to four implants are usually included in that complete plan, together with the indicated bone or tissue grafts. In this real case, implants in the areas of agenesis (teeth that never developed) were combined with 24 ceramic restorations and multidisciplinary planning.",
    veneers: "crowns or veneers",
    implants: "implants included*",
    complete: "Full plan",
    function: "function and aesthetics",
    link: "See the complete transformation →",
    note: "*The number is confirmed with the clinical assessment and the indicated studies.",
  },
  pt: {
    numberLocale: "pt-BR",
    alt: "Antes e depois de uma reabilitação oral completa com implantes e 24 cerâmicas — caso real da AM Estética Dental, Puerto Madero",
    badge: "Caso real · transformação completa",
    eyebrow: "Reabilitação oral completa",
    rangeNote: "correspondem a",
    accent: "toda a transformação.",
    introAccent: "Não é o investimento de um implante isolado.",
    intro: "É uma reabilitação completa na qual habitualmente se reconstroem de 24 a 28 dentes com coroas ou facetas, recupera-se a mordida e desenha-se o sorriso como um único sistema.",
    description: "Quando o caso exige, de um a quatro implantes costumam estar incluídos nesse plano integral, junto com os enxertos de osso ou tecido indicados. Neste caso real, combinaram-se implantes nas regiões de agenesia (dentes que nunca se formaram) com 24 restaurações cerâmicas e um planejamento multidisciplinar.",
    veneers: "coroas ou facetas",
    implants: "implantes incluídos*",
    complete: "Plano integral",
    function: "função e estética",
    link: "Ver a transformação completa (em espanhol) →",
    note: "*A quantidade é confirmada com a avaliação clínica e os exames indicados.",
  },
  ru: {
    numberLocale: "ru-RU",
    alt: "До и после комплексного восстановления зубов с имплантами и 24 керамическими реставрациями — реальный случай AM Estética Dental, Пуэрто-Мадеро",
    badge: "Реальный случай · полное преображение",
    eyebrow: "Комплексное восстановление зубов",
    rangeNote: "— инвестиция для",
    accent: "всего преображения.",
    introAccent: "Это не инвестиция в один отдельный имплант.",
    intro: "Это комплексная реабилитация, при которой обычно восстанавливают от 24 до 28 зубов коронками или винирами, возвращают прикус и проектируют улыбку как единую систему.",
    description: "Когда этого требует случай, в комплексный план обычно входят от одного до четырёх имплантов вместе с показанной пластикой кости или тканей. В этом реальном случае импланты в зонах адентии (где зубы не сформировались) сочетались с 24 керамическими реставрациями и междисциплинарным планированием.",
    veneers: "коронки или виниры",
    implants: "импланты в плане*",
    complete: "Полный план",
    function: "функция и эстетика",
    link: "Смотреть всё преображение (на испанском) →",
    note: "*Количество подтверждается после клинической оценки и необходимых исследований.",
  },
};

export default function ImplantRehabilitationCase({ lang = "es" }: { lang?: keyof typeof COPY }) {
  const copy = COPY[lang];
  const hasEnglish = getCasoBySlug(CASE_SLUG)?.en;
  const casePath = lang === "en" && hasEnglish ? `/en/cases/${CASE_SLUG}` : `/casos/${CASE_SLUG}`;
  const { min, max } = REHABILITACION_INTEGRAL;
  const range = `USD ${min.toLocaleString(copy.numberLocale)}–${max.toLocaleString(copy.numberLocale)}`;

  return (
    <section className="border-y border-oro/10 bg-carbon-soft px-6 py-20 md:px-12">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Link
          href={casePath}
          className="group relative aspect-[4/5] w-full max-w-[520px] justify-self-center overflow-hidden rounded-[28px] border border-oro/15 bg-carbon"
        >
          <Image
            src={CASE_IMAGE}
            alt={copy.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon/80 via-transparent to-transparent" />
          <span className="absolute bottom-5 left-5 rounded-full border border-oro/30 bg-carbon/80 px-3 py-1.5 text-[9px] uppercase tracking-[0.28em] text-oro backdrop-blur-sm">
            {copy.badge}
          </span>
        </Link>

        <div>
          <span className="mb-5 block text-[10px] uppercase tracking-[0.4em] text-oro">
            {copy.eyebrow}
          </span>
          <h2 className="mb-6 text-3xl font-light leading-tight text-crema md:text-5xl">
            {range} {copy.rangeNote}{" "}
            <span className="font-cormorant italic text-oro">{copy.accent}</span>
          </h2>
          <p className="mb-4 text-base leading-relaxed text-crema/68">
            <strong className="font-medium text-crema">{copy.introAccent}</strong>{" "}
            {copy.intro}
          </p>
          <p className="mb-8 text-sm leading-relaxed text-crema/55">
            {copy.description}
          </p>

          <div className={`mb-8 grid gap-3 ${lang === "es" ? "grid-cols-3" : "grid-cols-1 sm:grid-cols-3"}`}>
            {[
              ["24–28", copy.veneers],
              ["1–4", copy.implants],
              [copy.complete, copy.function],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-oro/15 bg-carbon p-4">
                <p className="mb-1 text-xl font-semibold text-oro md:text-2xl">{value}</p>
                <p className="text-[9px] uppercase leading-relaxed tracking-[0.15em] text-crema/40">{label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Link href={casePath} className="inline-flex items-center gap-2 text-sm font-semibold text-oro hover:text-oro-light">
              {copy.link}
            </Link>
            <span className="text-[10px] leading-relaxed text-crema/30">
              {copy.note}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
