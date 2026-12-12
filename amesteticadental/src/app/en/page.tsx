import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { hreflangFor } from "@/lib/i18n-routes";

const CANONICAL = "https://www.amesteticadental.com/en";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: "Porcelain Veneers & Smile Design in Buenos Aires | AM",
  description:
    "Porcelain veneers and digital smile design in Puerto Madero, Buenos Aires. In-house lab: natural results in 10 to 14 days. Featured by Forbes.",
  keywords:
    "porcelain veneers Buenos Aires, smile design Argentina, cosmetic dentist Buenos Aires, dental tourism Argentina, Dr. Ariel Merino",
  alternates: {
    canonical: CANONICAL,
    languages: hreflangFor("/"),
  },
  openGraph: {
    title: "Porcelain Veneers & Smile Design in Buenos Aires | AM",
    description:
      "The cosmetic dentistry clinic in Puerto Madero featured by Forbes. Natural smile design with our own in-house laboratory — completed in a single trip.",
    url: CANONICAL,
    siteName: "AM Estética Dental",
    locale: "en_US",
    type: "website",
    images: [{ url: "https://www.amesteticadental.com/og-image.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Porcelain Veneers & Smile Design in Buenos Aires | AM",
    description:
      "Natural smile design with an in-house laboratory in Puerto Madero, Buenos Aires. Dr. Ariel Merino.",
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
    "Premium cosmetic dentistry clinic in Puerto Madero, Buenos Aires. Porcelain veneers, ultra-thin veneers and digital smile design with an in-house dental laboratory.",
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
  availableLanguage: ["English", "Spanish"],
  founder: { "@type": "Person", name: "Dr. Ariel Merino" },
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "Spain" },
    { "@type": "Country", name: "Mexico" },
    { "@type": "Country", name: "Argentina" },
  ],
};

export default function EnglishHome() {
  return <HomePage lang="en" dentistSchema={dentistSchema} />;
}
