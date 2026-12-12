import type { Metadata } from "next";
import Link from "next/link";
import Contacto from "@/components/Contacto";
import CasosBanda from "@/components/CasosBanda";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIO } from "@/lib/anio";
import PrecioCarillasContenido from "@/components/precio-carillas/PrecioCarillasContenido";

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

export default function RuVeneersCostPage() {
  return (
    <PrecioCarillasContenido lang="ru">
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
              bajada="Реальные случаи из клиники. В каждом указаны использованная керамика и техника — именно в них и кроется разница в инвестиции."
          />
        </div>
      </section>

      <Contacto lang="ru" />
    </PrecioCarillasContenido>
  );
}
