import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { hreflangFor } from "@/lib/i18n-routes";

const CANONICAL = "https://www.amesteticadental.com/pt";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: "Facetas de Porcelana e Design de Sorriso em Buenos Aires",
  description:
    "Facetas de porcelana e design digital do sorriso em Puerto Madero, Buenos Aires. Laboratório próprio: resultados naturais em 10 a 14 dias. Destaque da Forbes.",
  keywords:
    "facetas de porcelana Buenos Aires, design de sorriso Argentina, dentista estético Buenos Aires, turismo odontológico Argentina, Dr. Ariel Merino",
  alternates: {
    canonical: CANONICAL,
    languages: hreflangFor("/"),
  },
  openGraph: {
    title: "Facetas de Porcelana e Design de Sorriso em Buenos Aires | AM",
    description:
      "A clínica de odontologia estética em Puerto Madero destacada pela Forbes. Design natural do sorriso com laboratório próprio, concluído em uma única viagem.",
    url: CANONICAL,
    siteName: "AM Estética Dental",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "https://www.amesteticadental.com/og-image.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Facetas de Porcelana e Design de Sorriso em Buenos Aires | AM",
    description:
      "Design natural do sorriso com laboratório próprio em Puerto Madero, Buenos Aires. Dr. Ariel Merino.",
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
    "Clínica de odontologia estética em Puerto Madero, Buenos Aires. Facetas de porcelana, lentes ultrafinas e design digital do sorriso com laboratório dental próprio.",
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
  availableLanguage: ["Portuguese", "Spanish", "English"],
  founder: { "@type": "Person", name: "Dr. Ariel Merino" },
};

export default function PortugueseHome() {
  return <HomePage lang="pt" dentistSchema={dentistSchema} />;
}
