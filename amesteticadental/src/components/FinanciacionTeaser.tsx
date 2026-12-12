import type { SiteLocale } from "@/lib/i18n-routes";
import Link from "next/link";

const COPY = {
  es: {
    eyebrow: "Financiación propia",
    title: "Sonreí hoy.",
    accent: "Pagá después.",
    lead: "Sabemos que no todos pueden afrontar una inversión de esta magnitud de una sola vez. Por eso diseñamos un plan de financiación propio, para que tu tratamiento empiece cuando vos lo decidís — no cuando termines de juntar todo el monto.",
    cta: "Conocé cómo financiamos tu sonrisa"
  },
  en: {
    eyebrow: "In-house financing",
    title: "Smile today.",
    accent: "Pay over time.",
    lead: "We know it can be difficult to make this investment all at once. Our in-house financing plan lets you start treatment when you’re ready and spread the investment over time.",
    cta: "Explore our financing options"
  },
  pt: {
    eyebrow: "Financiamento próprio",
    title: "Sorria hoje.",
    accent: "Pague em parcelas.",
    lead: "Sabemos que nem sempre é possível fazer esse investimento de uma só vez. Nosso plano de financiamento próprio permite iniciar o tratamento quando você estiver pronto e distribuir o investimento ao longo do tempo.",
    cta: "Conheça as opções de financiamento"
  },
  ru: {
    eyebrow: "Финансирование от клиники",
    title: "Начните лечение сейчас.",
    accent: "Оплачивайте частями.",
    lead: "Не всегда удобно вносить всю сумму сразу. Наша программа финансирования позволяет начать лечение, когда вы готовы, и распределить платежи во времени.",
    cta: "Узнать об условиях финансирования"
  }
};

export default function FinanciacionTeaser({ lang = "es" }: { lang?: SiteLocale }) {
    const t = COPY[lang];
    return (
        <section id="financiacion" className="py-28 px-6 bg-carbon relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[500px] h-[500px] rounded-full bg-oro/4 blur-[120px]" />
            </div>

            <div className="max-w-3xl mx-auto text-center relative">
                <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">
                    {t.eyebrow}
                </span>
                <h2 className="text-4xl md:text-5xl font-manrope font-light text-crema leading-tight mb-6">
                    {t.title}{" "}
                    <span className="font-cormorant italic text-oro">{t.accent}</span>
                </h2>
                <p className="text-crema-muted font-manrope text-lg font-light leading-relaxed max-w-xl mx-auto mb-10">
                    {t.lead}
                </p>
                <Link
                    href="/financiacion"
                    className="inline-flex items-center gap-3 bg-oro text-carbon px-8 py-4 rounded-full font-manrope font-semibold text-sm hover:bg-oro/90 transition-colors shadow-lg hover:shadow-oro/10"
                >
                    {t.cta}
                    <span>→</span>
                </Link>
            </div>
        </section>
    );
}
