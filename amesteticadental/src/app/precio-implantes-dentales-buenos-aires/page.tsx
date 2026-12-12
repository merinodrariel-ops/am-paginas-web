import type { Metadata } from "next";
import ImplantInvestmentPage from "@/components/ImplantInvestmentPage";
import { hreflangFor } from "@/lib/i18n-routes";
import { ANIO } from "@/lib/anio";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amesteticadental.com"),
  // Cambio de precios del 2026-09-21 (segunda revisión del día).
  //
  // A la mañana el título decía "con corona incluida", porque con el esquema viejo
  // —dos fases de USD 1.200 a 1.500— el número comparable era el total, y abrir con
  // "desde USD 2.400" perdía contra el que publica "desde USD 800" (que es el
  // tornillo solo).
  //
  // El esquema nuevo lo resuelve mejor que cualquier título: ahora el implante tiene
  // un precio propio y redondo —USD 1.500 Neodent, USD 2.000 Straumann— que SÍ es
  // comparable contra lo que publica el resto, y que además es honesto porque incluye
  // la cirugía entera. Así que el título vuelve a abrir con una cifra, pero esta vez
  // con la que gana la comparación en vez de perderla.
  //
  // OJO: esto reinicia la medición a 28 días que arrancó a la mañana.
  title: `Implantes dentales: precios ${ANIO}, Neodent y Straumann | AM`,
  description:
    `Cuánto cuesta un implante dental en ${ANIO}: Neodent desde USD 1.500 y Straumann USD 2.000, con cirugía e injertos incluidos. Financiación en Puerto Madero.`,
  keywords: `precio implantes dentales Buenos Aires, costo implante dental Argentina, implantes dentales precio ${ANIO}, financiación implantes Puerto Madero, cuánto cuestan los implantes dentales`,
  alternates: {
    canonical: "https://www.amesteticadental.com/precio-implantes-dentales-buenos-aires",
    languages: hreflangFor("/precio-implantes-dentales-buenos-aires"),
  },
  openGraph: {
    title: `Precio de Implantes Dentales en Buenos Aires ${ANIO} | AM Estética Dental`,
    description:
      "Implantes Neodent a partir de USD 1.500 y Straumann desde USD 2.000, con la cirugía y los injertos incluidos. Financiación propia en Puerto Madero.",
    url: "https://www.amesteticadental.com/precio-implantes-dentales-buenos-aires",
    locale: "es_AR",
    type: "website",
  },
};

export default function Page() {
  return <ImplantInvestmentPage lang="es" />;
}
