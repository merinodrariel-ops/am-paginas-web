// Mapa de pares de URL español ↔ inglés.
// Al traducir una página nueva, agregá su par acá y la banderita + hreflang lo
// toman automáticamente. La clave es la URL en español; el valor, la de inglés.
export const EN_BY_ES: Record<string, string> = {
  "/": "/en",
  "/turismo-dental": "/en/dental-tourism-argentina",
  "/carillas-dentales": "/en/porcelain-veneers-buenos-aires",
  "/diseno-de-sonrisa": "/en/smile-design-buenos-aires",
  "/clinica": "/en/clinic",
  "/equipo-am": "/en/team",
  "/casos-antes-y-despues": "/en/before-after",
  "/lentes-de-contacto-dental": "/en/ultra-thin-veneers-buenos-aires",
  "/precio-carillas-dentales-buenos-aires": "/en/veneers-cost-buenos-aires",
  "/dr-ariel-merino": "/en/dr-ariel-merino",
  "/contacto": "/en/contact",
  "/alineadores-invisibles": "/en/invisible-aligners-buenos-aires",
  "/implantes-dentales-buenos-aires": "/en/dental-implants-buenos-aires",
  "/blanqueamiento-dental-precio-buenos-aires": "/en/teeth-whitening-buenos-aires",
  "/estetica-dental": "/en/cosmetic-dentistry-buenos-aires",
  "/carillas-de-porcelana-vs-resina": "/en/porcelain-vs-composite-veneers",
  "/carillas-vs-alineadores": "/en/veneers-vs-aligners",
  "/opiniones": "/en/reviews",
  "/precio-implantes-dentales-buenos-aires": "/en/dental-implants-cost-buenos-aires",
  "/blog": "/en/blog",
  "/prensa": "/en/press",
  "/sonrisa": "/en/smile-simulator",
  // Artículos del blog traducidos. Estaban fuera del mapa en los dos sentidos:
  // sólo figuraba el listado /blog ↔ /en/blog, así que las notas quedaban
  // huérfanas de hreflang y la banderita caía al home inglés.
  "/blog/las-carillas-danan-los-dientes": "/en/blog/do-veneers-damage-your-teeth",
  "/blog/cuanto-duran-las-carillas-de-porcelana": "/en/blog/how-long-do-porcelain-veneers-last",
  "/blog/cuanto-cuestan-las-carillas-dentales-en-argentina": "/en/blog/veneers-cost-argentina",
  "/blog/cuanto-cuesta-un-implante-dental-en-argentina": "/en/blog/dental-implants-cost-argentina",
  "/blog/chatgpt-puede-disenar-tu-sonrisa": "/en/blog/can-chatgpt-design-your-smile",
};

// Mapa español ↔ portugués (pt-BR). Las 8 páginas clave para el mercado
// brasileño, definidas a partir de Search Console (180 días) e investigación de
// competencia en Puerto Madero/Palermo/Recoleta.
export const PT_BY_ES: Record<string, string> = {
  "/": "/pt",
  "/lentes-de-contacto-dental": "/pt/lentes-de-contato-dental-buenos-aires",
  "/carillas-dentales": "/pt/facetas-de-porcelana-buenos-aires",
  "/precio-carillas-dentales-buenos-aires": "/pt/preco-facetas-dentarias-buenos-aires",
  "/diseno-de-sonrisa": "/pt/design-de-sorriso-buenos-aires",
  "/implantes-dentales-buenos-aires": "/pt/implantes-dentarios-buenos-aires",
  "/turismo-dental": "/pt/turismo-odontologico-buenos-aires",
  "/blanqueamiento-dental-precio-buenos-aires": "/pt/clareamento-dental-buenos-aires",
};

// Mapa español ↔ ruso (ru). URL en inglés (limpia) con texto cirílico, igual que
// el criterio del sub-sitio /en. Las 8 páginas clave para el mercado ruso.
export const RU_BY_ES: Record<string, string> = {
  "/": "/ru",
  "/carillas-dentales": "/ru/porcelain-veneers-buenos-aires",
  "/precio-carillas-dentales-buenos-aires": "/ru/veneers-cost-buenos-aires",
  "/implantes-dentales-buenos-aires": "/ru/dental-implants-buenos-aires",
  "/precio-implantes-dentales-buenos-aires": "/ru/dental-implants-cost-buenos-aires",
  "/diseno-de-sonrisa": "/ru/smile-design-buenos-aires",
  "/blanqueamiento-dental-precio-buenos-aires": "/ru/teeth-whitening-buenos-aires",
  "/alineadores-invisibles": "/ru/invisible-aligners-buenos-aires",
};

export type SiteLocale = "es" | "en" | "pt" | "ru";

const TRANSLATIONS_BY_LOCALE = { es: {}, en: EN_BY_ES, pt: PT_BY_ES, ru: RU_BY_ES };

export function localizedPath(esPath: string, locale: SiteLocale): string {
  const routes: Record<string, string> = TRANSLATIONS_BY_LOCALE[locale];
  return routes[esPath] ?? esPath;
}

export const ES_BY_EN: Record<string, string> = Object.fromEntries(
  Object.entries(EN_BY_ES).map(([es, en]) => [en, es]),
);

export const ES_BY_PT: Record<string, string> = Object.fromEntries(
  Object.entries(PT_BY_ES).map(([es, pt]) => [pt, es]),
);

export const ES_BY_RU: Record<string, string> = Object.fromEntries(
  Object.entries(RU_BY_ES).map(([es, ru]) => [ru, es]),
);

// Landing en inglés (ancla del sub-sitio /en). Adonde cae la banderita cuando la
// página actual todavía no tiene versión traducida.
export const EN_HOME = "/en";
export const ES_HOME = "/";
export const PT_HOME = "/pt";
export const RU_HOME = "/ru";

const SITE = "https://www.amesteticadental.com";
const SITE_UY = "https://www.amesteticadental.uy";

// Mapa de pares Argentina ↔ Uruguay. Mismo idioma, distinto país: sin hreflang
// es-AR/es-UY, Google trata a las dos páginas como duplicados en competencia y
// suprime una. La clave es la URL argentina; el valor, la uruguaya.
//
// Sólo se emparejan páginas de intención equivalente. El recíproco vive en
// `amesteticadental-uy/app/site-data.ts` (`AR_BY_UY`); los dos lados tienen que
// declarar el cluster o Google lo ignora.
export const UY_BY_ES: Record<string, string> = {
  "/": "/",
  "/carillas-dentales": "/carillas-dentales-montevideo",
  "/diseno-de-sonrisa": "/diseno-de-sonrisa-montevideo",
  "/estetica-dental": "/estetica-dental-montevideo",
  "/dientes-de-porcelana-carillas-precio": "/carillas-de-porcelana-montevideo",
  "/implantes-dentales-buenos-aires": "/implantes-dentales-montevideo",
  "/blanqueamiento-dental-precio-buenos-aires": "/blanqueamiento-dental-montevideo",
  // NO se empareja /precio-carillas-dentales-buenos-aires con su equivalente
  // uruguaya, y es a propósito. Search Console (may–ago 2026) muestra que esa
  // página se lleva 37 de los 97 clics uruguayos del sitio, en posición 5,6.
  // El hreflang le diría a Google que a un uruguayo le muestre la versión .uy:
  // una página sin autoridad, de una sede que todavía no atiende. Sería cambiar
  // un activo que convierte por una promesa. Se agrega cuando Carrasco abra.
  "/dentista-puerto-madero": "/clinica-dental-carrasco",
  "/casos-antes-y-despues": "/casos-clinicos",
  "/dr-ariel-merino": "/dr-ariel-merino",
  "/prensa": "/prensa",
};

// Devuelve el bloque `languages` de hreflang para una página, dado su par ES/EN
// y, si existe, su equivalente uruguaya.
export function hreflangFor(esPath: string): Record<string, string> {
  const enPath = EN_BY_ES[esPath];
  const ptPath = PT_BY_ES[esPath];
  const ruPath = RU_BY_ES[esPath];
  const uyPath = UY_BY_ES[esPath];
  if (!enPath && !ptPath && !ruPath && !uyPath) return {};

  const languages: Record<string, string> = {
    "es-AR": `${SITE}${esPath === "/" ? "" : esPath}`,
    "x-default": `${SITE}${esPath === "/" ? "" : esPath}`,
  };
  if (enPath) languages["en-US"] = `${SITE}${enPath}`;
  if (ptPath) languages["pt-BR"] = `${SITE}${ptPath}`;
  if (ruPath) languages["ru"] = `${SITE}${ruPath}`;
  if (uyPath) languages["es-UY"] = `${SITE_UY}${uyPath === "/" ? "" : uyPath}`;
  return languages;
}

// Todos los pares, para el sitemap.
export function allI18nPairs(): { es: string; en: string }[] {
  return Object.entries(EN_BY_ES).map(([es, en]) => ({ es, en }));
}
