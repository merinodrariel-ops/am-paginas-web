import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { hreflangFor } from "@/lib/i18n-routes";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.amesteticadental.com",
    languages: hreflangFor("/"),
  },
};

export default function Home() {
  return <HomePage lang="es" />;
}
