import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { hreflangFor } from "@/lib/i18n-routes";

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

export default function RussianHome() {
  return <HomePage lang="ru" dentistSchema={dentistSchema} />;
}
