import type { Metadata } from "next";
import ImplantTreatmentPage from "@/components/ImplantTreatmentPage";
import { hreflangFor } from "@/lib/i18n-routes";

const CANONICAL = "https://www.amesteticadental.com/pt/implantes-dentarios-buenos-aires";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: "Implantes Dentários em Buenos Aires — Custo e Processo | AM",
  description:
    "Implantes Neodent a partir de USD 1.500 e Straumann a partir de USD 2.000, com cirurgia e enxertos incluídos. Com a coroa, a partir de USD 3.000.",
  alternates: { canonical: CANONICAL, languages: hreflangFor("/implantes-dentales-buenos-aires") },
  keywords: "implantes dentários Buenos Aires, custo de implante dentário Argentina, implantes Puerto Madero, turismo odontológico implantes",
  openGraph: {
    title: "Implantes Dentários em Buenos Aires | AM Estética Dental",
    description:
      "Implantes Neodent a partir de USD 1.500 e Straumann a partir de USD 2.000, com a cirurgia completa incluída. Planejamento digital em Puerto Madero, Buenos Aires.",
    url: CANONICAL,
    locale: "pt_BR",
    type: "website",
  },
};

export default function Page() {
    return <ImplantTreatmentPage lang="pt" />;
}
