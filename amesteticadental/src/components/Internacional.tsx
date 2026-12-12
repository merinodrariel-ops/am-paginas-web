import type { SiteLocale } from "@/lib/i18n-routes";
import Link from "next/link";
import MapaSedes from "@/components/MapaSedes";

const COPY = {
  es: {
    eyebrow: "La única clínica argentina con sede internacional",
    title: "De Puerto Madero",
    accent: "a Carrasco.",
    lead: "AM Estética Dental está construyendo su segunda sede en Montevideo. No es una franquicia ni una representación: es la misma clínica, con el mismo equipo, el mismo método y laboratorio propio. Ninguna otra clínica de estética dental argentina opera así.",
    continents: "continentes de origen entre los pacientes que ya se tratan con el método AM.",
    lab: "laboratorio propio: la pieza que permite resolver en días lo que normalmente lleva meses.",
    direct: "intermediarios entre el diagnóstico y la pieza terminada. El técnico está en la clínica.",
    follow: "Seguí los avances de la obra en",
    alt: "Mapa de las sedes internacionales de AM Estética Dental: Puerto Madero en Buenos Aires, Argentina, y zona Carrasco en Montevideo, Uruguay"
  },
  en: {
    eyebrow: "The only Argentine clinic with an international location",
    title: "From Puerto Madero",
    accent: "to Carrasco.",
    lead: "AM Estética Dental is building its second clinic in Montevideo. It is not a franchise or a representative office: it is the same clinic, with the same team, the same method and its own laboratory. No other Argentine cosmetic dentistry clinic operates like this.",
    continents: "continents of origin among the patients already being treated with the AM method.",
    lab: "in-house laboratory: the piece that makes it possible to solve in days what normally takes months.",
    direct: "intermediaries between diagnosis and the finished restoration. The technician is at the clinic.",
    follow: "Follow the progress of construction at",
    alt: "Map of the AM Estética Dental locations in Puerto Madero, Buenos Aires, and Carrasco, Montevideo"
  },
  pt: {
    eyebrow: "A única clínica argentina com sede internacional",
    title: "De Puerto Madero",
    accent: "a Carrasco.",
    lead: "A AM Estética Dental está construindo sua segunda sede em Montevidéu. Não é uma franquia nem uma representação: é a mesma clínica, com a mesma equipe, o mesmo método e laboratório próprio. Nenhuma outra clínica de estética dental argentina opera assim.",
    continents: "continentes de origem entre os pacientes que já se tratam com o método AM.",
    lab: "laboratório próprio: a peça que permite resolver em dias o que normalmente leva meses.",
    direct: "intermediários entre o diagnóstico e a peça final. O protético está na clínica.",
    follow: "Acompanhe o avanço da obra em",
    alt: "Mapa das sedes da AM Estética Dental em Puerto Madero, Buenos Aires, e Carrasco, Montevidéu"
  },
  ru: {
    eyebrow: "Единственная аргентинская клиника с филиалом за рубежом",
    title: "Из Пуэрто-Мадеро",
    accent: "в Карраско.",
    lead: "AM Estética Dental строит свою вторую клинику в Монтевидео. Это не франшиза и не представительство: это та же самая клиника, с той же командой, тем же методом и собственной лабораторией. Ни одна другая аргентинская клиника эстетической стоматологии так не работает.",
    continents: "континента происхождения среди пациентов, которые уже лечатся по методу AM.",
    lab: "собственная лаборатория: звено, которое позволяет за дни решать то, на что обычно уходят месяцы.",
    direct: "посредников между диагностикой и готовой реставрацией. Зубной техник находится в клинике.",
    follow: "Следите за ходом строительства на сайте",
    alt: "Карта клиник AM Estética Dental в Пуэрто-Мадеро, Буэнос-Айрес, и Карраско, Монтевидео"
  }
};

export default function Internacional({ lang = "es" }: { lang?: SiteLocale }) {
  const t = COPY[lang];
  return (
    <section className="py-24 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-12">
          <p className="text-oro font-manrope text-[11px] tracking-[0.28em] uppercase mb-5">
            {t.eyebrow}
          </p>
          <h2 className="text-3xl md:text-5xl font-cormorant font-light text-crema leading-[1.05] mb-6">
            {t.title} <span className="text-oro italic">{t.accent}</span>
          </h2>
          <p className="text-crema/60 font-manrope text-base md:text-[17px] leading-[1.8]">
            {t.lead}
          </p>
        </div>

        <MapaSedes destacar="buenos-aires" alt={t.alt} />

        <div className="grid md:grid-cols-3 gap-0 mt-12 border-t border-oro/10">
          <article className="flex items-baseline gap-5 py-7 md:pr-8 border-b md:border-b-0 md:border-r border-oro/10">
            <strong className="font-cormorant font-light text-oro text-5xl leading-none">3</strong>
            <p className="text-crema/55 font-manrope text-sm leading-relaxed m-0">
              {t.continents}
            </p>
          </article>
          <article className="flex items-baseline gap-5 py-7 md:px-8 border-b md:border-b-0 md:border-r border-oro/10">
            <strong className="font-cormorant font-light text-oro text-5xl leading-none">1</strong>
            <p className="text-crema/55 font-manrope text-sm leading-relaxed m-0">
              {t.lab}
            </p>
          </article>
          <article className="flex items-baseline gap-5 py-7 md:pl-8">
            <strong className="font-cormorant font-light text-oro text-5xl leading-none">0</strong>
            <p className="text-crema/55 font-manrope text-sm leading-relaxed m-0">
              {t.direct}
            </p>
          </article>
        </div>

        <p className="text-crema/45 font-manrope text-[13px] leading-relaxed mt-8">
          {t.follow}{" "}
          <Link
            href="https://www.amesteticadental.uy/clinica-dental-carrasco"
            className="text-oro underline underline-offset-4 hover:text-crema transition-colors"
            target="_blank"
            rel="noopener"
            data-track="ar_to_uy_internacional_click"
          >
            AM Estética Dental Uruguay
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
