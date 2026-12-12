"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localizedPath, type SiteLocale } from "@/lib/i18n-routes";

// Footer global con el mapa completo del sitio.
//
// Hasta ahora el layout raíz sólo montaba {children} + <RedAM />, y el Navbar
// tiene un único href="/". Eso dejaba a cada página colgando exclusivamente de
// los enlaces que trajera su propio contenido: al 03/09/2026, 5 páginas del
// sitemap no tenían NINGÚN enlace interno entrante (/invisalign,
// /periodoncia-precio-buenos-aires, /alineadores-invisibles-buenos-aires,
// /dientes-de-porcelana-carillas-precio, /puentes-dentales) y ~30 tenían uno
// solo. Search Console las reportaba como "Descubierta: actualmente sin
// indexar": Google las conocía por el sitemap y decidía que no valían el
// rastreo. El sitemap declara que una página existe; los enlaces internos
// declaran que importa.
//
// El caso extremo era el sub-sitio en inglés: las 24 páginas de /en colgaban de
// un único enlace, la banderita del home.
//
// Es client component sólo para leer el pathname y elegir el mapa ES o EN; Next
// lo renderiza igual en el HTML del servidor, que es lo que rastrea Google.

type Enlace = { href: string; label: string };
type Columna = { titulo: string; enlaces: Enlace[] };

const COLUMNAS_ES: Columna[] = [
    {
        titulo: "Tratamientos",
        enlaces: [
            { href: "/carillas-dentales", label: "Carillas dentales" },
            { href: "/carillas-de-resina", label: "Carillas de resina" },
            { href: "/carillas-de-resina-impresas-3d", label: "Carillas impresas en 3D" },
            { href: "/lentes-de-contacto-dental", label: "Lentes de contacto dental" },
            // La marca no dice "cero desgaste" ni "no-prep": el desgaste es mínimo,
            // no inexistente. La URL conserva el término por el que se busca.
            { href: "/carillas-sin-desgaste", label: "Carillas de mínimo desgaste" },
            { href: "/diseno-de-sonrisa", label: "Diseño de sonrisa" },
            { href: "/alineadores-invisibles", label: "Alineadores invisibles" },
            { href: "/alineadores-invisibles-impresos-3d", label: "Alineadores impresos en 3D" },
            { href: "/invisalign", label: "Invisalign" },
            { href: "/implantes-dentales-buenos-aires", label: "Implantes dentales" },
            { href: "/coronas-y-fundas-dentales", label: "Coronas y fundas" },
            { href: "/puentes-dentales", label: "Puentes dentales" },
            { href: "/periodoncia-precio-buenos-aires", label: "Periodoncia" },
            { href: "/bruxismo-desgaste-dental-carillas-ceramicas", label: "Bruxismo y desgaste" },
            { href: "/estetica-dental", label: "Estética dental" },
            { href: "/odontologia-estetica-buenos-aires", label: "Odontología estética" },
            { href: "/rehabilitacion-oral", label: "Rehabilitación oral" },
            { href: "/placas-neuromiorrelajantes-bruxismo", label: "Placas para bruxismo" },
            { href: "/salud-bucal-y-longevidad", label: "Salud bucal y longevidad" },
        ],
    },
    {
        titulo: "Precios",
        enlaces: [
            { href: "/precio-carillas-dentales-buenos-aires", label: "Precio de carillas" },
            { href: "/dientes-de-porcelana-carillas-precio", label: "Carillas de porcelana" },
            { href: "/diseno-de-sonrisa-precio-buenos-aires", label: "Precio de diseño de sonrisa" },
            { href: "/lentes-de-contacto-dental-precio-buenos-aires", label: "Precio de lentes de contacto" },
            { href: "/precio-implantes-dentales-buenos-aires", label: "Precio de implantes" },
            { href: "/blanqueamiento-dental-precio-buenos-aires", label: "Precio de blanqueamiento" },
            { href: "/alineadores-invisibles-buenos-aires", label: "Alineadores en Buenos Aires" },
            { href: "/financiacion", label: "Financiación" },
            { href: "/bruxismo-botox-placa-precio-buenos-aires", label: "Precio placas bruxismo" },
        ],
    },
    {
        titulo: "Resultados",
        enlaces: [
            { href: "/casos-antes-y-despues", label: "Antes y después" },
            { href: "/opiniones", label: "Opiniones" },
            { href: "/blog", label: "Blog" },
            { href: "/prensa", label: "Prensa" },
            { href: "/sonrisa", label: "Simulador de sonrisa" },
            { href: "/simulador-diseno-de-sonrisa-ia", label: "Simulador de sonrisa con IA" },
            { href: "/carillas-dentales-naturales-antes-y-despues", label: "Casos de sonrisa natural" },
            { href: "/carillas-blanqueamiento-o-restauraciones", label: "Carillas vs restauraciones" },
            { href: "/carillas-vs-alineadores", label: "Carillas vs alineadores" },
            { href: "/carillas-de-porcelana-vs-resina", label: "Porcelana vs resina" },
            { href: "/donde-hacerse-carillas-buenos-aires", label: "Dónde hacerte carillas" },
        ],
    },
    {
        titulo: "Buenos Aires",
        enlaces: [
            { href: "/dentista-puerto-madero", label: "Dentista en Puerto Madero" },
            { href: "/carillas-dentales-recoleta", label: "Carillas en Recoleta" },
            { href: "/carillas-dentales-palermo", label: "Carillas en Palermo" },
            { href: "/carillas-dentales-belgrano", label: "Carillas en Belgrano" },
            { href: "/turismo-dental", label: "Turismo dental" },
        ],
    },
    {
        titulo: "AM",
        enlaces: [
            { href: "/clinica", label: "La clínica" },
            { href: "/dr-ariel-merino", label: "Dr. Ariel Merino" },
            { href: "/equipo-am", label: "Equipo AM" },
            { href: "/franquicias", label: "Franquicias AM" },
            { href: "/contacto", label: "Contacto" },
            { href: "/privacidad", label: "Política de privacidad" },
            { href: "/trabaja-en-am", label: "Trabajá en AM" },
            { href: "/en", label: "English site" },
        ],
    },
];

// Los pies en inglés, portugués y ruso se arman a partir del mapa en español,
// para que cada idioma tenga los mismos enlaces que el original. Cada enlace va a
// la versión traducida si existe; si no, a la página en español.
type Traducido = Exclude<SiteLocale, "es">;

const ETIQUETAS: Record<string, Record<Traducido, string>> = {
    "/carillas-dentales": { en: "Dental veneers", pt: "Facetas dentárias", ru: "Зубные виниры" },
    "/carillas-de-resina": { en: "Composite veneers", pt: "Facetas de resina", ru: "Композитные виниры" },
    "/carillas-de-resina-impresas-3d": { en: "3D-printed veneers", pt: "Facetas impressas em 3D", ru: "Виниры с 3D-печатью" },
    "/lentes-de-contacto-dental": { en: "Dental contact lenses", pt: "Lentes de contato dental", ru: "Люминиры (ультратонкие виниры)" },
    "/carillas-sin-desgaste": { en: "Minimal-prep veneers", pt: "Facetas de mínimo desgaste", ru: "Виниры с минимальным стачиванием" },
    "/diseno-de-sonrisa": { en: "Smile design", pt: "Design de sorriso", ru: "Дизайн улыбки" },
    "/alineadores-invisibles": { en: "Invisible aligners", pt: "Alinhadores invisíveis", ru: "Невидимые элайнеры" },
    "/alineadores-invisibles-impresos-3d": { en: "3D-printed aligners", pt: "Alinhadores impressos em 3D", ru: "Элайнеры с 3D-печатью" },
    "/invisalign": { en: "Invisalign", pt: "Invisalign", ru: "Invisalign" },
    "/implantes-dentales-buenos-aires": { en: "Dental implants", pt: "Implantes dentários", ru: "Дентальные имплантаты" },
    "/coronas-y-fundas-dentales": { en: "Crowns and caps", pt: "Coroas e capas", ru: "Коронки" },
    "/puentes-dentales": { en: "Dental bridges", pt: "Pontes dentárias", ru: "Зубные мосты" },
    "/periodoncia-precio-buenos-aires": { en: "Periodontics", pt: "Periodontia", ru: "Пародонтология" },
    "/bruxismo-desgaste-dental-carillas-ceramicas": { en: "Bruxism and wear", pt: "Bruxismo e desgaste", ru: "Бруксизм и стираемость" },
    "/estetica-dental": { en: "Dental aesthetics", pt: "Estética dental", ru: "Эстетика зубов" },
    "/odontologia-estetica-buenos-aires": { en: "Cosmetic dentistry", pt: "Odontologia estética", ru: "Эстетическая стоматология" },
    "/rehabilitacion-oral": { en: "Oral rehabilitation", pt: "Reabilitação oral", ru: "Реабилитация полости рта" },
    "/placas-neuromiorrelajantes-bruxismo": { en: "Bruxism splints", pt: "Placas para bruxismo", ru: "Капы от бруксизма" },
    "/salud-bucal-y-longevidad": { en: "Oral health and longevity", pt: "Saúde bucal e longevidade", ru: "Здоровье полости рта и долголетие" },
    "/precio-carillas-dentales-buenos-aires": { en: "Veneers investment", pt: "Investimento em facetas", ru: "Стоимость виниров" },
    "/dientes-de-porcelana-carillas-precio": { en: "Porcelain veneers", pt: "Facetas de porcelana", ru: "Керамические виниры" },
    "/diseno-de-sonrisa-precio-buenos-aires": { en: "Smile design investment", pt: "Investimento em design de sorriso", ru: "Стоимость дизайна улыбки" },
    "/lentes-de-contacto-dental-precio-buenos-aires": { en: "Contact lenses investment", pt: "Investimento em lentes de contato", ru: "Стоимость люминиров" },
    "/precio-implantes-dentales-buenos-aires": { en: "Implants investment", pt: "Investimento em implantes", ru: "Стоимость имплантации" },
    "/blanqueamiento-dental-precio-buenos-aires": { en: "Whitening investment", pt: "Investimento em clareamento", ru: "Стоимость отбеливания" },
    "/alineadores-invisibles-buenos-aires": { en: "Aligners in Buenos Aires", pt: "Alinhadores em Buenos Aires", ru: "Элайнеры в Буэнос-Айресе" },
    "/financiacion": { en: "Financing", pt: "Financiamento", ru: "Финансирование" },
    "/bruxismo-botox-placa-precio-buenos-aires": { en: "Bruxism splints investment", pt: "Investimento em placas para bruxismo", ru: "Стоимость капы от бруксизма" },
    "/casos-antes-y-despues": { en: "Before and after", pt: "Antes e depois", ru: "До и после" },
    "/opiniones": { en: "Reviews", pt: "Opiniões", ru: "Отзывы" },
    "/blog": { en: "Blog", pt: "Blog", ru: "Блог" },
    "/prensa": { en: "Press", pt: "Imprensa", ru: "Пресса" },
    "/sonrisa": { en: "Smile simulator", pt: "Simulador de sorriso", ru: "Симулятор улыбки" },
    "/simulador-diseno-de-sonrisa-ia": { en: "AI smile simulator", pt: "Simulador de sorriso com IA", ru: "Симулятор улыбки с ИИ" },
    "/carillas-dentales-naturales-antes-y-despues": { en: "Natural smile cases", pt: "Casos de sorriso natural", ru: "Случаи естественной улыбки" },
    "/carillas-blanqueamiento-o-restauraciones": { en: "Veneers vs. restorations", pt: "Facetas vs restaurações", ru: "Виниры или реставрации" },
    "/carillas-vs-alineadores": { en: "Veneers vs. aligners", pt: "Facetas vs alinhadores", ru: "Виниры или элайнеры" },
    "/carillas-de-porcelana-vs-resina": { en: "Porcelain vs. composite", pt: "Porcelana vs resina", ru: "Керамика или композит" },
    "/donde-hacerse-carillas-buenos-aires": { en: "Where to get veneers", pt: "Onde fazer facetas", ru: "Где сделать виниры" },
    "/dentista-puerto-madero": { en: "Dentist in Puerto Madero", pt: "Dentista em Puerto Madero", ru: "Стоматолог в Пуэрто-Мадеро" },
    "/carillas-dentales-recoleta": { en: "Veneers in Recoleta", pt: "Facetas em Recoleta", ru: "Виниры в Реколете" },
    "/carillas-dentales-palermo": { en: "Veneers in Palermo", pt: "Facetas em Palermo", ru: "Виниры в Палермо" },
    "/carillas-dentales-belgrano": { en: "Veneers in Belgrano", pt: "Facetas em Belgrano", ru: "Виниры в Бельграно" },
    "/turismo-dental": { en: "Dental tourism", pt: "Turismo odontológico", ru: "Стоматологический туризм" },
    "/clinica": { en: "The clinic", pt: "A clínica", ru: "Клиника" },
    "/dr-ariel-merino": { en: "Dr. Ariel Merino", pt: "Dr. Ariel Merino", ru: "Доктор Ариэль Мерино" },
    "/equipo-am": { en: "Team AM", pt: "Equipe AM", ru: "Команда AM" },
    "/franquicias": { en: "AM franchises", pt: "Franquias AM", ru: "Франшиза AM" },
    "/contacto": { en: "Contact", pt: "Contato", ru: "Контакты" },
    "/privacidad": { en: "Privacy policy", pt: "Política de privacidade", ru: "Политика конфиденциальности" },
    "/trabaja-en-am": { en: "Work at AM", pt: "Trabalhe na AM", ru: "Работа в AM" },
};

const TITULOS: Record<Traducido, string[]> = {
    en: ["Treatments", "Investment", "Results", "Buenos Aires", "AM"],
    pt: ["Tratamentos", "Investimento", "Resultados", "Buenos Aires", "AM"],
    ru: ["Лечение", "Стоимость", "Результаты", "Буэнос-Айрес", "AM"],
};

// Enlaces que sólo existen en cada idioma, por índice de columna.
const PROPIOS: Record<Traducido, Record<number, Enlace[]>> = {
    en: {
        0: [
            { href: "/en/ultra-thin-veneers-buenos-aires", label: "Ultra-thin veneers" },
            { href: "/en/teeth-whitening-buenos-aires", label: "Teeth whitening" },
        ],
        1: [{ href: "/en/blog/veneers-cost-argentina", label: "Veneers cost in Argentina" }],
        2: [
            { href: "/en/blog/do-veneers-damage-your-teeth", label: "Do veneers damage your teeth?" },
            { href: "/en/blog/how-long-do-porcelain-veneers-last", label: "How long do veneers last?" },
        ],
        4: [{ href: "/", label: "Sitio en español" }],
    },
    pt: {
        4: [
            { href: "/pt", label: "Início" },
            { href: "/", label: "Sitio en español" },
            { href: "/en", label: "English site" },
        ],
    },
    ru: {
        4: [
            { href: "/ru", label: "Главная" },
            { href: "/", label: "На испанском" },
            { href: "/en", label: "На английском" },
            { href: "/pt", label: "На португальском" },
        ],
    },
};

function columnasTraducidas(locale: Traducido): Columna[] {
    return COLUMNAS_ES.map((columna, indice) => ({
        titulo: TITULOS[locale][indice],
        enlaces: [
            ...columna.enlaces
                // "/en" es el acceso al sitio en inglés: cada idioma trae los suyos.
                .filter((enlace) => enlace.href !== "/en")
                .map((enlace) => ({
                    href: localizedPath(enlace.href, locale),
                    label: ETIQUETAS[enlace.href][locale],
                })),
            ...(PROPIOS[locale][indice] ?? []),
        ],
    }));
}

const COPY = {
    es: {
        aria: "Mapa del sitio",
        direccion: "Camila O'Gorman 412, Oficina 101 · Puerto Madero, Buenos Aires",
        legal: "Dr. Ariel Merino · MN 34.869",
    },
    en: {
        aria: "Site map",
        direccion: "Camila O'Gorman 412, Suite 101 · Puerto Madero, Buenos Aires, Argentina",
        legal: "Dr. Ariel Merino · MN 34.869",
    },
    pt: {
        aria: "Mapa do site",
        direccion: "Camila O'Gorman 412, Escritório 101 · Puerto Madero, Buenos Aires, Argentina",
        legal: "Dr. Ariel Merino · MN 34.869",
    },
    ru: {
        aria: "Карта сайта",
        direccion: "Camila O'Gorman 412, офис 101 · Пуэрто-Мадеро, Буэнос-Айрес, Аргентина",
        legal: "Д-р Ариэль Мерино · MN 34.869",
    },
};

// El link-in-bio de Instagram es un trampolín a WhatsApp: un footer de 40
// enlaces ahí sólo agrega fuga.
const RUTAS_SIN_FOOTER = ["/ig"];

export default function SiteFooter() {
    const pathname = usePathname() ?? "/";
    if (RUTAS_SIN_FOOTER.includes(pathname)) return null;

    const locale =
        pathname === "/en" || pathname.startsWith("/en/") ? "en"
        : pathname === "/pt" || pathname.startsWith("/pt/") ? "pt"
        : pathname === "/ru" || pathname.startsWith("/ru/") ? "ru"
        : "es";
    const columnas = locale === "es" ? COLUMNAS_ES : columnasTraducidas(locale);
    const t = COPY[locale];

    return (
        <footer className="border-t border-oro/10 bg-carbon-soft px-6 pt-16 pb-10">
            <nav aria-label={t.aria} className="mx-auto max-w-6xl">
                <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
                    {columnas.map((columna) => (
                        <div key={columna.titulo}>
                            <h2 className="mb-4 font-cormorant text-sm uppercase tracking-[0.25em] text-oro">
                                {columna.titulo}
                            </h2>
                            <ul className="space-y-2.5">
                                {columna.enlaces.map((enlace) => (
                                    <li key={`${enlace.href}-${enlace.label}`}>
                                        <Link
                                            href={enlace.href}
                                            className="font-manrope text-[13px] font-light leading-snug text-crema/45 transition-colors hover:text-oro"
                                        >
                                            {enlace.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </nav>

            <div className="mx-auto mt-14 flex max-w-6xl flex-col gap-2 border-t border-crema/5 pt-8 font-manrope text-[11px] tracking-wide text-crema/25 sm:flex-row sm:items-center sm:justify-between">
                <span>{t.direccion}</span>
                <div className="flex items-center gap-3">
                    <Link href="/privacidad" className="hover:text-oro transition-colors">
                        {locale === "es" ? "Política de Privacidad" : ETIQUETAS["/privacidad"][locale]}
                    </Link>
                    <span>·</span>
                    <span>{t.legal}</span>
                </div>
            </div>
        </footer>
    );
}
