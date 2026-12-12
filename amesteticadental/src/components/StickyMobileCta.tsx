"use client";

import { usePathname } from "next/navigation";

const COPY = {
  es: {
    eyebrow: "Evaluación inicial privada",
    cta: "Agendar por WhatsApp",
    href: "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Vengo%20desde%20la%20web%20de%20AM%20Est%C3%A9tica%20Dental%20y%20quiero%20solicitar%20una%20evaluaci%C3%B3n%20inicial.",
  },
  en: {
    eyebrow: "Private initial assessment",
    cta: "Book on WhatsApp",
    href: "https://api.whatsapp.com/send?phone=5491170219298&text=Hi!%20I%20came%20from%20the%20AM%20Est%C3%A9tica%20Dental%20website%20and%20would%20like%20to%20request%20an%20initial%20assessment.",
  },
  pt: {
    eyebrow: "Avaliação inicial particular",
    cta: "Agendar pelo WhatsApp",
    href: "https://api.whatsapp.com/send?phone=5491170219298&text=Ol%C3%A1%21%20Vi%20o%20site%20da%20AM%20Est%C3%A9tica%20Dental%20e%20gostaria%20de%20solicitar%20uma%20avalia%C3%A7%C3%A3o%20inicial.",
  },
  ru: {
    eyebrow: "Индивидуальная первичная консультация",
    cta: "Записаться через WhatsApp",
    href: "https://api.whatsapp.com/send?phone=5491170219298&text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%21%20%D0%AF%20%D1%81%20%D1%81%D0%B0%D0%B9%D1%82%D0%B0%20AM%20Est%C3%A9tica%20Dental%20%D0%B8%20%D1%85%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D0%BF%D0%B5%D1%80%D0%B2%D0%B8%D1%87%D0%BD%D1%83%D1%8E%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E.",
  },
} as const;

export default function StickyMobileCta() {
  const pathname = usePathname() || "/";
  const prefix = pathname.split("/")[1];
  const t = prefix === "en" || prefix === "pt" || prefix === "ru" ? COPY[prefix] : COPY.es;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[120] px-4 pb-4 pt-3 lg:hidden pointer-events-none">
      <div className="mx-auto max-w-md rounded-[1.35rem] border border-oro/25 bg-carbon/92 p-2 shadow-[0_-12px_40px_rgba(0,0,0,0.42)] backdrop-blur-xl pointer-events-auto">
        <a
          href={t.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 rounded-[1rem] bg-oro px-4 py-3 text-carbon transition-transform active:scale-[0.985]"
        >
          <span className="min-w-0">
            <span className="block font-manrope text-[10px] font-semibold uppercase tracking-[0.22em] text-carbon/65">
              {t.eyebrow}
            </span>
            <span className="block font-manrope text-sm font-extrabold leading-tight">
              {t.cta}
            </span>
          </span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-carbon text-crema">
            →
          </span>
        </a>
      </div>
    </div>
  );
}
