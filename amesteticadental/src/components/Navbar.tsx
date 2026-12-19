"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

const NAV_LINKS = [
    { label: "Simulador IA", href: "/sonrisa" },
    { label: "Tratamientos",  href: "/#tratamientos" },
    { label: "Financiación",  href: "/financiacion" },
    { label: "Clínica",       href: "/clinica" },
    { label: "Tecnología",    href: "/#tecnologia" },
    { label: "Testimonios",   href: "/#testimonios" },
    { label: "Antes y después", href: "/casos-antes-y-despues" },
    { label: "Blog",          href: "/blog" },
    { label: "Equipo",        href: "/equipo-am" },
    { label: "FAQ",           href: "/#faq" },
];

const FEATURED_LINKS = [
    { label: "Simulador IA", href: "/sonrisa" },
    { label: "Carillas",      href: "/carillas-dentales" },
    { label: "Financiación",  href: "/financiacion" },
    { label: "Lentes",        href: "/lentes-de-contacto-dental" },
    { label: "AM Aligners",   href: "/alineadores-invisibles" },
    { label: "Dr. Merino",    href: "/dr-ariel-merino" },
    { label: "Clínica",       href: "/clinica" },
    { label: "Antes y después", href: "/casos-antes-y-despues" },
    { label: "Precio",        href: "/precio-carillas-dentales-buenos-aires" },
];

// Menú en inglés para las páginas /en. Apunta a las páginas ya traducidas; el
// resto lleva a su equivalente en español hasta que se traduzca.
const NAV_LINKS_EN = [
    { label: "Home",           href: "/en" },
    { label: "Veneers",        href: "/en/porcelain-veneers-buenos-aires" },
    { label: "Smile Design",   href: "/en/smile-design-buenos-aires" },
    { label: "Dental Tourism", href: "/en/dental-tourism-argentina" },
    { label: "Before & After", href: "/en/before-after" },
    { label: "Clinic",         href: "/en/clinic" },
    { label: "Team",           href: "/en/team" },
    { label: "Investment",     href: "/en/veneers-cost-buenos-aires" },
    { label: "Reviews",        href: "/en/reviews" },
    { label: "Blog",           href: "/en/blog" },
];

const FEATURED_LINKS_EN = [
    { label: "Veneers",        href: "/en/porcelain-veneers-buenos-aires" },
    { label: "Smile Design",   href: "/en/smile-design-buenos-aires" },
    { label: "Dental Tourism", href: "/en/dental-tourism-argentina" },
    { label: "AI Simulator",   href: "/en/smile-simulator" },
    { label: "Dr. Merino",     href: "/en/dr-ariel-merino" },
    { label: "Before & After", href: "/en/before-after" },
];

// Menú en portugués (pt-BR) para las páginas /pt.
const NAV_LINKS_PT = [
    { label: "Início",              href: "/pt" },
    { label: "Lentes de Contato",   href: "/pt/lentes-de-contato-dental-buenos-aires" },
    { label: "Facetas de Porcelana", href: "/pt/facetas-de-porcelana-buenos-aires" },
    { label: "Preço",               href: "/pt/preco-facetas-dentarias-buenos-aires" },
    { label: "Design de Sorriso",   href: "/pt/design-de-sorriso-buenos-aires" },
    { label: "Implantes",           href: "/pt/implantes-dentarios-buenos-aires" },
    { label: "Turismo Odontológico", href: "/pt/turismo-odontologico-buenos-aires" },
    { label: "Clareamento",         href: "/pt/clareamento-dental-buenos-aires" },
];

const FEATURED_LINKS_PT = [
    { label: "Lentes de Contato",   href: "/pt/lentes-de-contato-dental-buenos-aires" },
    { label: "Facetas de Porcelana", href: "/pt/facetas-de-porcelana-buenos-aires" },
    { label: "Design de Sorriso",   href: "/pt/design-de-sorriso-buenos-aires" },
    { label: "Implantes",           href: "/pt/implantes-dentarios-buenos-aires" },
    { label: "Turismo Odontológico", href: "/pt/turismo-odontologico-buenos-aires" },
    { label: "Preço",               href: "/pt/preco-facetas-dentarias-buenos-aires" },
];

// Menú en ruso (ru) para las páginas /ru. URL en inglés, texto en cirílico.
const NAV_LINKS_RU = [
    { label: "Главная",              href: "/ru" },
    { label: "Виниры",               href: "/ru/porcelain-veneers-buenos-aires" },
    { label: "Стоимость виниров",    href: "/ru/veneers-cost-buenos-aires" },
    { label: "Имплантация зубов",    href: "/ru/dental-implants-buenos-aires" },
    { label: "Стоимость имплантации", href: "/ru/dental-implants-cost-buenos-aires" },
    { label: "Дизайн улыбки",        href: "/ru/smile-design-buenos-aires" },
    { label: "Отбеливание зубов",    href: "/ru/teeth-whitening-buenos-aires" },
    { label: "Элайнеры",             href: "/ru/invisible-aligners-buenos-aires" },
];

const FEATURED_LINKS_RU = [
    { label: "Виниры",               href: "/ru/porcelain-veneers-buenos-aires" },
    { label: "Стоимость виниров",    href: "/ru/veneers-cost-buenos-aires" },
    { label: "Имплантация зубов",    href: "/ru/dental-implants-buenos-aires" },
    { label: "Дизайн улыбки",        href: "/ru/smile-design-buenos-aires" },
    { label: "Отбеливание зубов",    href: "/ru/teeth-whitening-buenos-aires" },
    { label: "Элайнеры",             href: "/ru/invisible-aligners-buenos-aires" },
];

const COPY = {
    es: {
        cta: "Agendar Evaluación",
        explore: "Explorar",
        keyPages: "Páginas clave",
        menu: "Menú",
        wa: "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Me%20gustaria%20solicitar%20una%20evaluacion%20inicial.",
    },
    en: {
        cta: "Book an Assessment",
        explore: "Explore",
        keyPages: "Key pages",
        menu: "Menu",
        wa: "https://api.whatsapp.com/send?phone=5491170219298&text=Hi!%20I'd%20like%20to%20request%20an%20initial%20assessment.",
    },
    pt: {
        cta: "Agendar Avaliação",
        explore: "Explorar",
        keyPages: "Páginas principais",
        menu: "Menu",
        wa: "https://api.whatsapp.com/send?phone=5491170219298&text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20inicial.",
    },
    ru: {
        cta: "Записаться на консультацию",
        explore: "Смотреть",
        keyPages: "Основные страницы",
        menu: "Меню",
        wa: "https://api.whatsapp.com/send?phone=5491170219298&text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A5%D0%BE%D1%82%D0%B5%D0%BB%D0%B0%20%D0%B1%D1%8B%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E.",
    },
} as const;

export default function Navbar() {
    const pathname = usePathname() || "/";
    const locale =
        pathname === "/en" || pathname.startsWith("/en/") ? "en"
        : pathname === "/pt" || pathname.startsWith("/pt/") ? "pt"
        : pathname === "/ru" || pathname.startsWith("/ru/") ? "ru"
        : "es";
    const navLinks =
        locale === "en" ? NAV_LINKS_EN
        : locale === "pt" ? NAV_LINKS_PT
        : locale === "ru" ? NAV_LINKS_RU
        : NAV_LINKS;
    const featuredLinks =
        locale === "en" ? FEATURED_LINKS_EN
        : locale === "pt" ? FEATURED_LINKS_PT
        : locale === "ru" ? FEATURED_LINKS_RU
        : FEATURED_LINKS;
    const t = COPY[locale];

    const containerRef = useRef<HTMLDivElement>(null);
    const navRef = useRef<HTMLDivElement>(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const lastScrollY = useRef(0);
    const hidden = useRef(false);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        // ── Glassmorphism on scroll
        const navScroll = ScrollTrigger.create({
            start: "top -50",
            end: 99999,
            toggleClass: { targets: navRef.current!, className: "nav-scrolled" },
        });

        // ── Hide on scroll down / reveal on scroll up
        const onScroll = () => {
            const current = window.scrollY;
            const delta = current - lastScrollY.current;

            if (containerRef.current?.contains(document.activeElement)) {
                lastScrollY.current = current;
                return;
            }

            if (current < 80) {
                // Always visible near top
                if (hidden.current) {
                    gsap.to(containerRef.current, { y: 0, duration: 0.4, ease: "power2.out" });
                    hidden.current = false;
                }
            } else if (delta > 6 && !hidden.current) {
                // Scrolling down → hide
                gsap.to(containerRef.current, { y: -120, duration: 0.35, ease: "power2.in" });
                hidden.current = true;
                setMobileOpen(false);
            } else if (delta < -4 && hidden.current) {
                // Scrolling up → reveal
                gsap.to(containerRef.current, { y: 0, duration: 0.4, ease: "power2.out" });
                hidden.current = false;
            }

            lastScrollY.current = current;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            navScroll.kill();
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="fixed top-0 left-0 right-0 z-[100] flex flex-col items-center px-3 pt-4 sm:px-4 [&_:is(a,button):focus-visible]:outline-2 [&_:is(a,button):focus-visible]:outline-offset-2 [&_:is(a,button):focus-visible]:outline-oro"
            style={{ willChange: "transform" }}
        >
            {/* ── Desktop nav pill */}
            <nav
                ref={navRef}
                className="
                    flex items-center justify-between gap-2
                    px-3 py-2 sm:px-4
                    w-full max-w-[78rem]
                    rounded-full
                    bg-white/5 backdrop-blur-md border border-white/10
                    text-crema
                    transition-colors duration-300
                    [&.nav-scrolled]:bg-carbon/95 [&.nav-scrolled]:border-oro/20 [&.nav-scrolled]:shadow-[0_0_40px_rgba(242,185,13,0.08)]
                "
            >
                {/* Logo */}
                <div className="flex-none">
                    <Link href="/" className="inline-block">
                        <Image
                            src="/logo.png"
                            alt="AM Estética Dental"
                            width={120}
                            height={40}
                            className="h-8 w-auto object-contain"
                            priority
                        />
                    </Link>
                </div>

                {/* Links — hidden on mobile */}
                <div className="hidden min-[75rem]:flex flex-1 flex-wrap justify-center gap-x-3 gap-y-1 items-center text-xs font-medium font-manrope">
                    {navLinks.map((l) => (
                        <Link
                            key={l.label}
                            href={l.href}
                            className="whitespace-nowrap py-1 text-crema/80 hover:text-crema transition-colors"
                        >
                            {l.label}
                        </Link>
                    ))}
                </div>

                {/* CTA + mobile hamburger */}
                <div className="flex-none flex items-center gap-1 sm:gap-2">
                    <LanguageSwitcher />
                    <div className="hidden min-[75rem]:block">
                        <a
                            href={t.wa}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center rounded-full bg-oro px-3 text-center text-sm font-semibold text-carbon hover:bg-oro-light"
                        >{t.cta}</a>
                    </div>
                    <button
                        className="min-[75rem]:hidden p-2.5 text-crema/80 hover:text-crema transition-colors"
                        onClick={() => setMobileOpen((v) => !v)}
                        aria-label={t.menu}
                        aria-expanded={mobileOpen}
                        aria-controls={mobileOpen ? "primary-mobile-menu" : undefined}
                    >
                        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </nav>

            <div className="hidden min-[75rem]:flex flex-wrap justify-center max-w-[78rem] items-center gap-2 mt-3 px-4 py-1.5 rounded-full border border-oro/10 bg-carbon/90 backdrop-blur-md text-xs font-manrope text-crema/75">
                <span className="text-oro/65">{t.explore}</span>
                {featuredLinks.map((item) => (
                    <Link
                        key={item.label}
                        href={item.href}
                        className="rounded-full px-2 py-1.5 text-crema/80 transition-colors hover:bg-oro/10 hover:text-crema"
                    >
                        {item.label}
                    </Link>
                ))}
            </div>

            {/* ── Mobile dropdown */}
            {mobileOpen && (
                <div id="primary-mobile-menu" className="min-[75rem]:hidden w-full max-w-5xl max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain mt-2 rounded-2xl bg-carbon/97 border border-oro/15 backdrop-blur-md">
                    <div className="flex flex-col py-4">
                        {navLinks.map((l) => (
                            <Link
                                key={l.label}
                                href={l.href}
                                onClick={() => setMobileOpen(false)}
                                className="px-6 py-3 text-crema/70 hover:text-crema hover:bg-oro/5 font-manrope text-sm transition-colors"
                            >
                                {l.label}
                            </Link>
                        ))}
                        <div className="px-6 pt-4 pb-2 border-t border-oro/10 mt-2">
                            <p className="text-oro/55 font-manrope text-[10px] uppercase tracking-[0.28em] mb-3">{t.keyPages}</p>
                            <div className="grid grid-cols-2 gap-2">
                                {featuredLinks.map((item) => (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="rounded-xl border border-oro/12 bg-oro/5 px-3 py-2 text-crema/70 hover:text-crema hover:border-oro/30 font-manrope text-xs transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <div className="px-6 pt-3 pb-2 border-t border-oro/10 mt-2">
                            <a
                                href={t.wa}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full text-center bg-oro text-carbon font-manrope font-semibold text-sm py-3 rounded-full hover:bg-oro-light transition-colors"
                            >{t.cta}</a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
