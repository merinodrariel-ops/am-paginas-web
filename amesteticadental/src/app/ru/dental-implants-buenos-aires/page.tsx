import type { Metadata } from "next";
import ImplantTreatmentPage from "@/components/ImplantTreatmentPage";
import { hreflangFor } from "@/lib/i18n-routes";

const CANONICAL = "https://www.amesteticadental.com/ru/dental-implants-buenos-aires";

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

export default function Page() {
    return <ImplantTreatmentPage lang="ru" />;
}
