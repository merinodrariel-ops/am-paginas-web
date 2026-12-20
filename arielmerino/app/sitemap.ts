import type { MetadataRoute } from "next";
import { PENN, SITE } from "./site-data";
import { articulosLongevidad, FECHA_LONGEVIDAD, RUTA_LONGEVIDAD } from "./salud-bucal-y-longevidad/contenido";

// Hasta 2026-09 este sitemap tenía una sola URL, porque el sitio tenía una sola
// página. Al agregar una entrada nueva acá, agregarla también al <Nav> de app/ui.tsx:
// una página que sólo vive en el sitemap y no está enlazada desde ningún lado se
// rastrea tarde y con menos prioridad.
const RUTAS: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "", priority: 1, changeFrequency: "monthly" },
  { path: "/trayectoria", priority: 0.9, changeFrequency: "monthly" },
  { path: "/carillas-de-porcelana", priority: 0.9, changeFrequency: "monthly" },
  { path: PENN.path, priority: 0.9, changeFrequency: "monthly" },
  { path: "/ia-en-la-consulta", priority: 0.85, changeFrequency: "monthly" },
  { path: "/ia-en-la-consulta/diseno-sonrisa-impresion-3d", priority: 0.85, changeFrequency: "monthly" },
  { path: "/la-sonrisa-perfecta-es-un-error", priority: 0.85, changeFrequency: "monthly" },
  { path: "/laser-de-encia", priority: 0.8, changeFrequency: "monthly" },
  { path: "/incisivo-central-biocopia-3d", priority: 0.8, changeFrequency: "monthly" },
  { path: "/ia-en-la-consulta/carillas-impresas-3d-vs-tecnica-manual", priority: 0.85, changeFrequency: "weekly" },
  { path: "/ia-en-la-consulta/flujo-digital-3d-carillas-en-tiempo-record", priority: 0.85, changeFrequency: "weekly" },
  { path: "/ia-en-la-consulta/alineadores-con-memoria-de-forma", priority: 0.85, changeFrequency: "weekly" },
  { path: "/congreso-odontologico-uruguayo-2026", priority: 0.85, changeFrequency: "monthly" },
  { path: "/prensa", priority: 0.85, changeFrequency: "monthly" },
  { path: "/contacto", priority: 0.7, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...RUTAS.map((r) => ({
      url: `${SITE}${r.path}`,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    { url: SITE + RUTA_LONGEVIDAD, lastModified: FECHA_LONGEVIDAD },
    ...Object.keys(articulosLongevidad).map((slug) => ({
      url: SITE + RUTA_LONGEVIDAD + "/" + slug,
      lastModified: FECHA_LONGEVIDAD,
    })),
  ];
}
