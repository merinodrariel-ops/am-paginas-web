import type { Metadata } from "next";
import ImplantInvestmentPage from "@/components/ImplantInvestmentPage";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIO } from "@/lib/anio";

const CANONICAL = "https://www.amesteticadental.com/en/dental-implants-cost-buenos-aires";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  title: `Dental Implants Cost in Buenos Aires ${ANIO} | AM`,
  description:
    "The implant from USD 1,500 (Neodent) or USD 2,000 (Straumann), surgery and grafts included. Finished with the crown, from USD 3,000. In-house financing.",
  alternates: {
    canonical: CANONICAL,
    languages: hreflangFor("/precio-implantes-dentales-buenos-aires"),
  },
  openGraph: {
    title: `Dental Implants Cost in Buenos Aires (USD ${ANIO}) | AM Estética Dental`,
    description:
      "Transparent USD figures for dental implants in Puerto Madero: what each phase includes, which systems we use and how financing works.",
    url: CANONICAL,
    locale: "en_US",
    type: "website",
  },
};

export default function Page() {
  return <ImplantInvestmentPage lang="en" />;
}
