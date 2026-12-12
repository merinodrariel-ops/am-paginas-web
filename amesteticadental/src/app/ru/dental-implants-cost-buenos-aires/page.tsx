import type { Metadata } from "next";
import ImplantInvestmentPage from "@/components/ImplantInvestmentPage";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIO } from "@/lib/anio";

const CANONICAL = "https://www.amesteticadental.com/ru/dental-implants-cost-buenos-aires";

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

export default function Page() {
  return <ImplantInvestmentPage lang="ru" />;
}
