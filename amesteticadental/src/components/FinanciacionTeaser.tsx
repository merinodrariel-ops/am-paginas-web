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
    accent: "Pay later.",
    lead: "We know not everyone can take on an investment of this size all at once. That is why we designed our own financing plan, so your treatment starts when you decide — not when you finish saving up the full amount.",
    cta: "See how we finance your smile"
  },
  pt: {
    eyebrow: "Financiamento próprio",
    title: "Sorria hoje.",
    accent: "Pague depois.",
    lead: "Sabemos que nem todos podem arcar com um investimento dessa magnitude de uma só vez. Por isso criamos um plano de financiamento próprio, para que o seu tratamento comece quando você decidir — não quando terminar de juntar todo o valor.",
    cta: "Conheça como financiamos o seu sorriso"
  },
  ru: {
    eyebrow: "Финансирование от клиники",
    title: "Улыбайтесь сегодня.",
    accent: "Платите потом.",
    lead: "Мы понимаем, что не каждый может внести такую сумму за один раз. Поэтому мы создали собственную программу финансирования, чтобы лечение начиналось тогда, когда решите вы, — а не когда вы накопите всю сумму.",
    cta: "Узнайте, как мы финансируем вашу улыбку"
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
