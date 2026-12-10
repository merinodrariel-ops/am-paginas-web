import Link from "next/link";
import { ENTREVISTA_LA_NACION } from "@/lib/prensa";

export default function MencionLaNacion() {
    return (
        <Link
            href={`/prensa#${ENTREVISTA_LA_NACION.id}`}
            className="inline-block text-crema/65 underline decoration-oro/40 underline-offset-2 hover:text-crema"
        >
            Entrevistado por LA NACION (dic 2026)
        </Link>
    );
}
