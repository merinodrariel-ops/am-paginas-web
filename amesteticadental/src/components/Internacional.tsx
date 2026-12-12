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
    eyebrow: "AM Estética Dental’s international locations",
    title: "From Puerto Madero",
    accent: "to Carrasco.",
    lead: "AM Estética Dental is building its second clinic in Montevideo. It will operate with the same team, the same approach and an in-house laboratory.",
    continents: "continents our patients come from to be treated with the AM approach.",
    lab: "in-house laboratory that helps shorten fabrication time.",
    direct: "intermediaries between diagnosis and the finished restoration. Our technician works at the clinic.",
    follow: "Follow the progress of construction at",
    alt: "Map of the AM Estética Dental locations in Puerto Madero, Buenos Aires, and Carrasco, Montevideo"
  },
  pt: {
    eyebrow: "Sedes internacionais da AM Estética Dental",
    title: "De Puerto Madero",
    accent: "a Carrasco.",
    lead: "A AM Estética Dental está construindo sua segunda clínica em Montevidéu. Ela funcionará com a mesma equipe, o mesmo método e laboratório próprio.",
    continents: "continentes de origem dos pacientes atendidos com o método AM.",
    lab: "laboratório próprio que ajuda a reduzir o tempo de fabricação.",
    direct: "intermediários entre o diagnóstico e a peça final. O protético trabalha na clínica.",
    follow: "Acompanhe a construção em",
    alt: "Mapa das sedes da AM Estética Dental em Puerto Madero, Buenos Aires, e Carrasco, Montevidéu"
  },
  ru: {
    eyebrow: "Клиники AM Estética Dental в двух странах",
    title: "Из Пуэрто-Мадеро",
    accent: "в Карраско.",
    lead: "AM Estética Dental строит вторую клинику в Монтевидео. Там будет работать та же команда по той же методике, с собственной лабораторией.",
    continents: "континента, с которых к нам приезжают пациенты.",
    lab: "собственная лаборатория, которая помогает сократить сроки изготовления реставраций.",
    direct: "посредников между диагностикой и готовой реставрацией. Зубной техник работает в клинике.",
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
