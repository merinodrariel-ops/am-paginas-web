"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  EN_BY_ES,
  ES_BY_EN,
  EN_HOME,
  ES_HOME,
  PT_BY_ES,
  ES_BY_PT,
  PT_HOME,
  RU_BY_ES,
  ES_BY_RU,
  RU_HOME,
} from "@/lib/i18n-routes";

type Locale = "es" | "en" | "pt" | "ru";

const LANGS: { code: Locale; flag: string; label: string; aria: string }[] = [
  { code: "es", flag: "🇦🇷", label: "ES", aria: "Ver el sitio en español" },
  { code: "en", flag: "🇬🇧", label: "EN", aria: "View this site in English" },
  { code: "pt", flag: "🇧🇷", label: "PT", aria: "Ver o site em português" },
  { code: "ru", flag: "🇷🇺", label: "RU", aria: "Смотреть сайт на русском" },
];

function localeFor(pathname: string): Locale {
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/pt" || pathname.startsWith("/pt/")) return "pt";
  if (pathname === "/ru" || pathname.startsWith("/ru/")) return "ru";
  return "es";
}

// Dado el idioma actual y la ruta, devuelve la ruta equivalente en el idioma
// destino (o el home de ese idioma si la página todavía no está traducida).
function targetHref(pathname: string, from: Locale, to: Locale): string {
  if (from === to) return pathname;

  // Primero resolvemos siempre hacia el español canónico.
  const esPath =
    from === "en"
      ? ES_BY_EN[pathname]
      : from === "pt"
        ? ES_BY_PT[pathname]
        : from === "ru"
          ? ES_BY_RU[pathname]
          : pathname;

  if (!esPath) return { es: ES_HOME, en: EN_HOME, pt: PT_HOME, ru: RU_HOME }[to];

  if (to === "es") return esPath;
  if (to === "en") return EN_BY_ES[esPath] || EN_HOME;
  if (to === "pt") return PT_BY_ES[esPath] || PT_HOME;
  return RU_BY_ES[esPath] || RU_HOME;
}

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const pathname = usePathname() || "/";
  const current = localeFor(pathname);

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border border-oro/20 bg-oro/5 p-1 ${className}`}
      role="group"
      aria-label="Idioma / Language / Idioma / Язык"
    >
      {LANGS.map(({ code, flag, label, aria }) => {
        const isCurrent = code === current;
        const href = targetHref(pathname, current, code);
        const pill = `inline-flex items-center gap-1.5 rounded-full px-1.5 py-1 sm:px-2 font-manrope text-[11px] font-semibold transition-colors ${
          isCurrent
            ? "bg-oro text-carbon"
            : "text-crema/70 hover:text-crema"
        }`;
        return isCurrent ? (
          <span key={code} className={pill} aria-current="page" title={aria}>
            <span aria-hidden="true" className="hidden min-[380px]:inline">{flag}</span>
            <span>{label}</span>
          </span>
        ) : (
          <Link key={code} href={href} aria-label={aria} title={aria} className={pill}>
            <span aria-hidden="true" className="hidden min-[380px]:inline">{flag}</span>
            <span>{label}</span>
          </Link>
        );
      })}
    </div>
  );
}
