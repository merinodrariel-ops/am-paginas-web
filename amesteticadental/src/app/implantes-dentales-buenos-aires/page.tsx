import type { Metadata } from "next";
import ImplantTreatmentPage from "@/components/ImplantTreatmentPage";
import { hreflangFor } from "@/lib/i18n-routes";

const CANONICAL = "https://www.amesteticadental.com/implantes-dentales-buenos-aires";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "Implantes Dentales en Buenos Aires — Straumann y Neodent",
    description: "Implantes Neodent a partir de USD 1.500 y Straumann desde USD 2.000, con la cirugía y los injertos incluidos. Terminado con corona, desde USD 3.000.",
    alternates: { canonical: CANONICAL , languages: hreflangFor("/implantes-dentales-buenos-aires") },
    keywords: "implantes dentales Buenos Aires, implante dental precio Buenos Aires, implantes dentales precio Argentina, implante dental Puerto Madero",
};

export default function Page() {
    return <ImplantTreatmentPage lang="es" />;
}
