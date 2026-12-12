import PrensaTema from "@/components/PrensaTema";

/** Misma nota que /turismo-dental, con las traducciones de PrensaTema. */
const T = {
    en: {
        titulo: "The case made on this page, published in a national newspaper",
        bajada: "You don't have to take our word for it: Dr. Merino explained why Argentina became a smile design destination in his column for Ámbito.",
    },
    pt: {
        titulo: "O argumento desta página, publicado em um jornal de circulação nacional",
        bajada: "Não precisa acreditar só em nós: o Dr. Merino explicou por que a Argentina virou destino de design de sorriso em sua coluna para o Ámbito.",
    },
};

export default function PrensaTurismo({ lang }: { lang: "en" | "pt" }) {
    return (
        <section className="px-6 md:px-12 pb-16">
            <div className="mx-auto max-w-4xl">
                <PrensaTema tema="turismo-dental" limite={2} lang={lang} titulo={T[lang].titulo} bajada={T[lang].bajada} />
            </div>
        </section>
    );
}
