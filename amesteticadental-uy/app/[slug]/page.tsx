import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import LeadForm from "../LeadForm";
import SiteFooter from "../SiteFooter";
import SiteHeader from "../SiteHeader";
import TreatmentHeroVideo from "../TreatmentHeroVideo";
import { breadcrumbSchema, faqSchema, JsonLd, serviceSchema } from "../StructuredData";
import {
  ARGENTINA_URL,
  hreflangFor,
  SITE_URL,
  treatmentPages,
  whatsappFor,
  type TreatmentSlug,
} from "../site-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(treatmentPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = treatmentPages[slug as TreatmentSlug];
  if (!page) return {};
  return {
    // `absolute` evita el template del layout: el metaTitle ya trae la marca y
    // encadenarlos dejaba títulos de 80-90 caracteres con la marca repetida.
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: {
      canonical: `${SITE_URL}/${slug}`,
      languages: hreflangFor(`/${slug}`),
    },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `${SITE_URL}/${slug}`,
      type: "article",
    },
  };
}

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params;
  const page = treatmentPages[slug as TreatmentSlug];
  if (!page) notFound();

  const related = page.related
    .map((relatedSlug) => ({ slug: relatedSlug, page: treatmentPages[relatedSlug as TreatmentSlug] }))
    .filter((item) => Boolean(item.page));

  return (
    <main>
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: page.title, path: `/${slug}` }])} />
      <JsonLd data={serviceSchema({ name: page.title, description: page.metaDescription, path: `/${slug}` })} />
      <SiteHeader />

      <section className={page.video ? "page-hero shell page-hero-media" : "page-hero shell"}>
        <div>
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p>{page.lead}</p>
          <div className="hero-actions">
            <a href={whatsappFor(page.whatsappContext)} data-track="uy_treatment_whatsapp_click" target="_blank" rel="noreferrer" className="button button-gold">
              Consultar por WhatsApp
            </a>
            <Link href="/casos-clinicos" className="button button-quiet">
              Ver casos reales
            </Link>
          </div>
        </div>
        {page.video ? <TreatmentHeroVideo video={page.video} /> : null}
      </section>

      {page.bullets ? (
        <section className="shell fact-strip">
          {page.bullets.map((bullet) => (
            <div key={bullet.label}>
              <small>{bullet.label}</small>
              <p>{bullet.text}</p>
            </div>
          ))}
        </section>
      ) : null}

      {page.cases ? (
        <section className="shell treatment-cases">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CASOS REALES CON ESTE TRATAMIENTO</p>
              <h2>
                El estándar, <em>documentado.</em>
              </h2>
            </div>
            <Link href="/casos-clinicos" className="text-link">
              Ver el portfolio completo
            </Link>
          </div>
          <div className="treatment-case-grid">
            {page.cases.map((item) => (
              <a
                key={item.slug}
                className="case-card"
                data-track="uy_treatment_case_click"
                href={`${ARGENTINA_URL}/casos/${item.slug}`}
                target="_blank"
                rel="noreferrer"
              >
                <Image src={item.image} alt={item.alt} fill sizes="(max-width: 800px) 100vw, 33vw" />
                <span className="case-overlay" />
                <span className="case-copy">
                  <small>Caso real</small>
                  <strong>{item.caption}</strong>
                  <i>Ver documentación completa</i>
                </span>
              </a>
            ))}
          </div>
          <p className="disclosure">
            Casos realizados en la sede de Puerto Madero con el mismo método que llega a Carrasco. Cada resultado
            depende de la evaluación clínica individual del paciente.
          </p>
        </section>
      ) : null}

      <section className="detail-section">
        <div className="shell prose-stack">
          {page.sections.map((section) => (
            <article key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.image ? (
                <figure style={{ margin: "24px 0 0", maxWidth: 720 }}>
                  <Image
                    src={section.image.src}
                    alt={section.image.alt}
                    width={960}
                    height={640}
                    sizes="(max-width: 800px) 100vw, 720px"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                  <figcaption className="disclosure">{section.image.caption}</figcaption>
                </figure>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      {page.investment ? (
        <section className="investment-section">
          <div className="shell">
            <p className="eyebrow">LA INVERSIÓN, EN DÓLARES</p>
            <h2>
              Rangos reales,
              <br />
              <em>no cifras de vidriera.</em>
            </h2>
            <div className="investment-grid">
              {page.investment.map((item) => (
                <div key={item.label}>
                  <small>{item.label}</small>
                  <strong>{item.value}</strong>
                  <p>{item.note}</p>
                </div>
              ))}
            </div>
            <p className="disclosure">
              Los valores son orientativos y sirven para dimensionar la inversión. El alcance definitivo de cada
              tratamiento surge de una evaluación clínica individual.{" "}
              <Link href="/financiacion" className="text-link">
                Simular anticipo y cuotas
              </Link>
            </p>
          </div>
        </section>
      ) : null}

      {slug === "carillas-dentales-montevideo" ? (
        <section className="shell faq-section" id="duracion-carillas" aria-labelledby="titulo-duracion-carillas">
          <h2 id="titulo-duracion-carillas">¿Cuánto duran las carillas cerámicas?</h2>
          <figure style={{ width: "100%", maxWidth: 340, margin: "20px auto" }}>
            <video
              src="https://res.cloudinary.com/drctvgyqd/video/upload/w_720,c_limit,q_auto:good,vc_h264,ac_aac/editorial/duracion-carillas-ceramicas-ariel-merino.mp4"
              poster="https://res.cloudinary.com/drctvgyqd/video/upload/so_1,w_680,c_limit/editorial/duracion-carillas-ceramicas-ariel-merino.jpg"
              aria-label="¿Cuánto duran las carillas cerámicas? Respuesta en video del Dr. Ariel Merino"
              controls
              playsInline
              preload="none"
              style={{ display: "block", width: "100%", aspectRatio: "9 / 16", borderRadius: 8, background: "#141414" }}
            />
            <figcaption style={{ fontSize: 14, marginTop: 10 }}>El Dr. Ariel Merino responde una pregunta frecuente antes de decidir un tratamiento.</figcaption>
          </figure>
        </section>
      ) : null}

      <section className="faq-section shell">
        {slug === "diseno-de-sonrisa-montevideo" ? (
          <h2>Preguntas frecuentes sobre el diseño de sonrisa</h2>
        ) : (
          <p className="eyebrow">PREGUNTAS FRECUENTES</p>
        )}
        {page.faqs.map((faq) => (
          <details key={faq.question} id={faq.id} open={faq.id ? true : undefined}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
            {faq.related ? (
              <p><Link href={faq.related.href} className="text-link">{faq.related.label}</Link></p>
            ) : null}
          </details>
        ))}
      </section>

      {slug === "diseno-de-sonrisa-montevideo" ? (
        <section className="shell">
          <Link href="/clinica-dental-carrasco" className="text-link">
            Estado de la sede de Carrasco
          </Link>
          <figure style={{ width: "100%", maxWidth: 340, margin: "24px auto" }}>
            <video
              src="https://res.cloudinary.com/drctvgyqd/video/upload/w_720,c_limit,q_auto:good,vc_h264,ac_aac/v1797715328/editorial/gingivectomia-laser-ariel-merino-voz.mp4"
              poster="https://res.cloudinary.com/drctvgyqd/video/upload/so_1,w_680,c_limit/v1797715328/editorial/gingivectomia-laser-ariel-merino-voz.jpg"
              aria-label="El Dr. Ariel Merino explica cuándo se usa el láser de diodo en la encía"
              controls
              playsInline
              preload="none"
              style={{ display: "block", width: "100%", height: "auto", aspectRatio: "9 / 16", border: 0, borderRadius: 8, background: "#141414" }}
            />
            <figcaption style={{ fontSize: 14, marginTop: 8 }}>
              El Dr. Merino explica por qué se controla la encía antes de avanzar con las carillas.{" "}
              <a href="https://www.youtube.com/shorts/PWPWq2ZsY44" style={{ textDecoration: "underline" }}>
                Ver en YouTube
              </a>
            </figcaption>
          </figure>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section className="shell related-section">
          <p className="eyebrow">SEGUIR LEYENDO</p>
          <div className="related-grid">
            {related.map(({ slug: relatedSlug, page: relatedPage }) => (
              <Link key={relatedSlug} href={`/${relatedSlug}`}>
                <h3>{relatedPage.title}</h3>
                <p>{relatedPage.intro}</p>
                <i>Conocer el enfoque</i>
              </Link>
            ))}
          </div>
          {page.arCounterpart ? (
            <p className="disclosure">
              <a href={`${ARGENTINA_URL}${page.arCounterpart}`} data-track="uy_to_ar_deep_click" target="_blank" rel="noreferrer" className="text-link">
                {page.arLabel}
              </a>
            </p>
          ) : null}
        </section>
      ) : null}

      <section className="lead-section">
        <div className="shell lead-grid">
          <div>
            <p className="eyebrow">PRÓXIMA APERTURA</p>
            <h2>
              Noticias de la sede
              <br />
              <em>en Carrasco.</em>
            </h2>
            <p>Dejá tus datos para recibir novedades verificadas sobre la apertura y la futura agenda.</p>
          </div>
          <LeadForm />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
