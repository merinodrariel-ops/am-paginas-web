import type { MetadataRoute } from "next";
import { notaCarillas3D } from "./noticias/carillas-resina-impresas-3d-2027/nota";

const SITE = "https://www.thedentalreview.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE}/casos/incisivo-central-biocopia-3d`,
      lastModified: new Date("2026-12-20"),
    },
    {
      url: SITE,
      lastModified: new Date("2026-07-17"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE}/noticias`,
      lastModified: new Date(notaCarillas3D.date),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: SITE + notaCarillas3D.href,
      lastModified: new Date(notaCarillas3D.date),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE}/noticias/alineadores-memoria-de-forma-impresion-3d-directa-2026`,
      lastModified: new Date("2026-11-23"),
      changeFrequency: "weekly",
      priority: 0.88,
    },
    {
      url: `${SITE}/noticias/resinas-3d-carillas-dentales-fin-tecnica-manual-2026`,
      lastModified: new Date("2026-11-01"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE}/newsletter`,
      lastModified: new Date("2026-11-22"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE}/acerca-de`,
      lastModified: new Date("2026-07-17"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE}/noticias/pacientes-llegan-con-sonrisa-generada-por-ia`,
      lastModified: new Date("2026-09-15"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE}/noticias/carillas-ultrafinas-additive-dentistry-2026`,
      lastModified: new Date("2026-07-14"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE}/noticias/mercado-implantes-dentales-digital-2026`,
      lastModified: new Date("2026-07-14"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE}/noticias/nobel-biocare-s-series-implantologia-2026`,
      lastModified: new Date("2026-08-01"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE}/noticias/ia-diseno-sonrisa-digital-dsd-2026`,
      lastModified: new Date("2026-08-01"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE}/noticias/estetica-dental-uruguay-montevideo-carrasco-2026`,
      lastModified: new Date("2026-08-12"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE}/noticias/ia-diagnostico-odontologico`,
      lastModified: new Date("2026-08-18"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE}/noticias/implantes-ceramica-zirconio-2026`,
      lastModified: new Date("2026-08-18"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE}/noticias/dyson-cepillo-dientes-camara-ia-2026`,
      lastModified: new Date("2026-12-12"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE}/casos/20-carillas-ceramicas-tiempo-record-flujo-digital-3d-fresado-vhf`,
      lastModified: new Date("2026-11-23"),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE}/casos/gingivectomia-laser-micro-diseno-sonrisa-resina`,
      lastModified: new Date("2026-07-14"),
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${SITE}/casos/straumann-vs-neodent-comparativa-implantes-dentales-premium`,
      lastModified: new Date("2026-07-13"),
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${SITE}/conferencias/cou-2026-dr-ariel-merino-innovacion-estetica-dental-odontologia-digital`,
      lastModified: new Date("2026-11-21"),
      changeFrequency: "monthly",
      priority: 0.92,
    },
    {
      url: `${SITE}/conferencias/expodent-2026-dr-ariel-merino-inteligencia-artificial-diseno-sonrisa`,
      lastModified: new Date("2026-07-17"),
      changeFrequency: "monthly",
      priority: 0.92,
    },
    {
      url: `${SITE}/casos/odontologo-argentino-inteligencia-artificial-simular-sonrisa`,
      lastModified: new Date("2026-06-08"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE}/casos/inteligencia-artificial-diseno-sonrisa-limites-clinicos`,
      lastModified: new Date("2026-06-08"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE}/casos/diseno-sonrisa-cierre-diastemas-viral-facebook-dr-ariel-merino`,
      lastModified: new Date("2026-04-01"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
