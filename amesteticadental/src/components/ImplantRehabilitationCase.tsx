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
    alt: "Before and after a full-mouth rehabilitation with implants and 24 ceramic restorations at AM Estética Dental in Puerto Madero",
    badge: "Clinical case · full-mouth rehabilitation",
    eyebrow: "Full-mouth rehabilitation",
    rangeNote: "covers",
    accent: "the full treatment plan.",
    introAccent: "This is the investment for the full plan.",
    intro: "Full-mouth rehabilitation typically rebuilds 24 to 28 teeth with crowns or veneers. It restores the bite and designs the smile as part of the same treatment plan.",
    description: "When indicated, one to four implants are often included in that plan, along with necessary bone or tissue grafts. In this case, implants replaced congenitally missing teeth alongside 24 ceramic restorations and multidisciplinary planning.",
    veneers: "crowns or veneers",
    implants: "implants included*",
    complete: "Full plan",
    function: "function and aesthetics",
    link: "See the full clinical case →",
    note: "*The number is confirmed after a clinical assessment and any indicated tests.",
  },
  pt: {
    numberLocale: "pt-BR",
    alt: "Antes e depois de uma reabilitação oral completa com implantes e 24 restaurações cerâmicas na AM Estética Dental, Puerto Madero",
    badge: "Caso clínico · reabilitação completa",
    eyebrow: "Reabilitação oral completa",
    rangeNote: "correspondem a",
    accent: "todo o plano de tratamento.",
    introAccent: "O valor se refere ao plano completo.",
    intro: "A reabilitação completa costuma reconstruir de 24 a 28 dentes com coroas ou facetas, recuperar a mordida e planejar o sorriso como parte do mesmo tratamento.",
    description: "Quando indicados, de um a quatro implantes costumam integrar o plano, assim como os enxertos de osso ou tecido necessários. Neste caso, o tratamento multidisciplinar combinou implantes em regiões onde faltavam dentes desde o nascimento e 24 restaurações cerâmicas.",
    veneers: "coroas ou facetas",
    implants: "implantes incluídos*",
    complete: "Plano integral",
    function: "função e estética",
    link: "Ver o caso completo (em espanhol) →",
    note: "*A quantidade é confirmada na avaliação clínica e nos exames indicados.",
  },
  ru: {
    numberLocale: "ru-RU",
    alt: "До и после комплексного восстановления зубов с имплантами и 24 керамическими реставрациями в AM Estética Dental, Пуэрто-Мадеро",
    badge: "Клинический случай · полное восстановление",
    eyebrow: "Комплексное восстановление зубов",
    rangeNote: "— стоимость",
    accent: "всего курса лечения.",
    introAccent: "Эта сумма относится ко всему плану лечения.",
    intro: "При комплексной реабилитации обычно восстанавливают от 24 до 28 зубов с помощью коронок или виниров. Врач восстанавливает прикус и моделирует улыбку в рамках единого плана.",
    description: "По показаниям в комплексный план часто включают от одного до четырёх имплантов, а также необходимую пластику костной ткани или десны. В этом клиническом случае команда установила импланты в области врождённо отсутствующих зубов и выполнила 24 керамические реставрации.",
    veneers: "коронки или виниры",
    implants: "импланты в плане*",
    complete: "Полный план",
    function: "функция и эстетика",
    link: "Смотреть клинический случай (на испанском) →",
    note: "*Количество уточняется после осмотра и необходимых исследований.",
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
