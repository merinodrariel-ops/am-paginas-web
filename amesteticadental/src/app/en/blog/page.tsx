import type { Metadata } from "next";
import BlogIndex from "@/components/BlogIndex";
import { hreflangFor } from "@/lib/i18n-routes";

const CANONICAL = "https://www.amesteticadental.com/en/blog";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.amesteticadental.com"),
    title: "Cosmetic Dentistry Blog | AM Estética Dental — Puerto Madero",
    description:
        "Articles on porcelain veneers, smile design and cosmetic dentistry in Buenos Aires, written by Dr. Ariel Merino from Puerto Madero.",
    alternates: { canonical: CANONICAL, languages: hreflangFor("/blog") },
    openGraph: {
        title: "Cosmetic Dentistry Blog | AM Estética Dental",
        description: "Everything about veneers, smile design and cosmetic dentistry. Articles by Dr. Ariel Merino.",
        url: CANONICAL,
        locale: "en_US",
        type: "website",
    },
};

export default function BlogEnPage() {
    return <BlogIndex lang="en" />;
}
