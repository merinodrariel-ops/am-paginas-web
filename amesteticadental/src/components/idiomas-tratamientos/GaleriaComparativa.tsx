import Image from "next/image";
import Link from "next/link";

/** Galería de las comparativas en español, traducida. Las fotos se pasan tal cual el original. */
export default function GaleriaComparativa({ titulo, acento, bajada, fotos }: {
    titulo: string;
    acento: string;
    bajada: string;
    fotos: { src: string; alt: string }[];
}) {
    return (
        <section className="py-16 px-6 md:px-12 bg-carbon-soft border-y border-oro/10">
            <div className="max-w-6xl mx-auto">
                <div className="mb-10">
                    <span className="text-oro font-manrope uppercase tracking-[0.4em] text-[10px] block mb-3">Real cases</span>
                    <h2 className="text-2xl font-manrope font-light text-crema">
                        {titulo} <span className="font-cormorant italic text-oro">{acento}</span>
                    </h2>
                    <p className="text-crema/45 font-manrope text-sm mt-3 max-w-xl">{bajada}</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                    {fotos.map((foto) => (
                        <div key={foto.src} className="relative aspect-square rounded-2xl overflow-hidden border border-oro/10 group">
                            <Image src={foto.src} alt={foto.alt} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-carbon/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                    ))}
                </div>
                <div className="mt-8 text-center">
                    <Link href="/en/before-after" className="inline-flex items-center gap-2 text-oro/70 hover:text-oro font-manrope text-sm transition-colors">
                        See all clinical cases →
                    </Link>
                </div>
            </div>
        </section>
    );
}
