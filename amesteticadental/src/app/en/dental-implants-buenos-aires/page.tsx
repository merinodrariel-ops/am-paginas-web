import type { Metadata } from "next";
import ImplantTreatmentPage from "@/components/ImplantTreatmentPage";
import { hreflangFor } from "@/lib/i18n-routes";

const CANONICAL = "https://www.amesteticadental.com/en/dental-implants-buenos-aires";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: "Dental Implants in Buenos Aires — Cost and Process | AM",
  description:
    "Neodent implants from USD 1,500 and Straumann from USD 2,000, surgery and grafts included. Finished with the crown, from USD 3,000. Dr. Ariel Merino.",
  alternates: { canonical: CANONICAL, languages: hreflangFor("/implantes-dentales-buenos-aires") },
  keywords: "dental implants Buenos Aires, dental implant cost Argentina, implants Puerto Madero, dental tourism implants",
  openGraph: {
    title: "Dental Implants in Buenos Aires | AM Estética Dental",
    description:
      "Neodent implants from USD 1,500 and Straumann from USD 2,000, with the full surgery included. Digital planning in Puerto Madero, Buenos Aires.",
    url: CANONICAL,
    locale: "en_US",
    type: "website",
  },
};

export default function Page() {
    return <ImplantTreatmentPage lang="en" />;
}
