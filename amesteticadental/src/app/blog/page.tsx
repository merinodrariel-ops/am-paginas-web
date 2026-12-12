import type { Metadata } from "next";
import BlogIndex from "@/components/BlogIndex";
import { hreflangFor } from "@/lib/i18n-routes";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "Blog de Estética Dental | AM Estética Dental",
    description: "Artículos sobre carillas de porcelana, diseño de sonrisa, lentes de contacto dental y estética dental en Buenos Aires.",
    alternates: {
        canonical: "https://www.amesteticadental.com/blog",
    languages: hreflangFor("/blog"),
    },
    openGraph: {
        title: "Blog de Estética Dental | AM Estética Dental",
        description: "Todo sobre carillas, diseño de sonrisa y estética dental. Artículos del Dr. Ariel Merino desde Puerto Madero, Buenos Aires.",
        url: "https://www.amesteticadental.com/blog",
        locale: "es_AR",
        type: "website",
    },
};

export default function BlogPage() {
    return <BlogIndex lang="es" />;
}
