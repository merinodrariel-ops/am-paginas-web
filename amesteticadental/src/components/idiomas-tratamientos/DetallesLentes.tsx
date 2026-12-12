import type { Lang } from "./tipos";

/** Datos del hero y lista de indicaciones de /lentes-de-contacto-dental. */
const DATOS = {
    en: [["0.3 mm", "Ultra-thin"], ["Natural", "Subtle result"], ["Forbes", "Argentina"], ["Puerto Madero", "Buenos Aires"]],
    pt: [["0,3 mm", "Ultrafinas"], ["Natural", "Resultado sutil"], ["Forbes", "Argentina"], ["Puerto Madero", "Buenos Aires"]],
};

const PUNTOS = {
    en: ["Healthy teeth with small shape details", "Patients looking for maximum naturalness", "Subtle correction of color and texture", "Cases where unnecessary preparation should be avoided"],
    pt: ["Dentes saudáveis com pequenos detalhes de formato", "Pacientes que buscam máxima naturalidade", "Correção sutil de cor e textura", "Casos em que se quer evitar preparo desnecessário"],
};

export function DatosLentes({ lang }: { lang: "en" | "pt" }) {
    return (
        <div className="flex flex-wrap items-center gap-6 mt-14 pt-8 border-t border-oro/10">
            {DATOS[lang].map(([v, l]) => (
                <div key={l}>
                    <div className="text-oro font-manrope font-semibold text-lg">{v}</div>
                    <div className="text-crema-muted font-manrope text-xs">{l}</div>
                </div>
            ))}
        </div>
    );
}

export function PuntosLentes({ lang }: { lang: Extract<Lang, "en" | "pt"> }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
            {PUNTOS[lang].map((item) => (
                <div key={item} className="border border-oro/15 rounded-2xl p-5 bg-carbon">
                    <div className="text-crema font-manrope text-sm leading-relaxed">{item}</div>
                </div>
            ))}
        </div>
    );
}
