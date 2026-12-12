import Link from "next/link";
import { ENTREVISTA_LA_NACION } from "@/lib/prensa";

export default function MencionLaNacion({ lang = "es" }: { lang?: "es" | "en" }) {
    return (
        <Link
            href={`${lang === "en" ? "/en/press" : "/prensa"}#${ENTREVISTA_LA_NACION.id}`}
            className="inline-block text-crema/65 underline decoration-oro/40 underline-offset-2 hover:text-crema"
        >
            {lang === "en" ? "Interviewed by LA NACION (Dec 2026)" : "Entrevistado por LA NACION (dic 2026)"}
        </Link>
    );
}
