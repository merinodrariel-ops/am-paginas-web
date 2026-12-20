import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PERSON_SCHEMA, SITE, ANIOS_TRAYECTORIA, ANIO_TITULO } from "./site-data";
import { Nav, Footer, Jsonld, oro, carbon, crema, cremaDim, serif } from "./ui";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "Odontología estética en Puerto Madero",
  description: "Director de AM Estética Dental. Carillas de porcelana, diseño de sonrisa y rehabilitación oral en Puerto Madero, Buenos Aires.",
  alternates: { canonical: SITE },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: SITE,
  mainEntity: PERSON_SCHEMA,
};

const CASOS = [
  {
    href: "https://www.amesteticadental.com/casos/diseno-sonrisa-cierre-diastemas-dientes-conoidos",
    img: "https://res.cloudinary.com/drctvgyqd/image/upload/w_600,h_600,c_fill,q_auto,f_auto/casos/diseno-sonrisa-diastemas/diseno-sonrisa-cierre-diastemas-antes-despues-rostro-portada-dr-ariel-merino-am-estetica-dental-puerto-madero-buenos-aires",
    alt: "Diseño de sonrisa cierre de diastemas — Dr. Ariel Merino",
    label: "Diseño de Sonrisa",
    titulo: "El caso viral de YouTube",
  },
  {
    href: "https://www.amesteticadental.com/casos/agenesia-dental-rehabilitacion-completa-implantes-24-ceramicas",
    img: "https://res.cloudinary.com/drctvgyqd/image/upload/w_600,h_600,c_fill,g_face,q_auto,f_auto/casos/agenesia-dental/caso-agenesia-dental-antes-despues-rostro-portada-mega-transformacion-rehabilitacion-oral-dr-ariel-merino-am-estetica-dental",
    alt: "Caso agenesia dental — Dr. Ariel Merino",
    label: "Rehabilitación Completa",
    titulo: "Caso Maestro 2025",
  },
  {
    href: "https://www.amesteticadental.com/casos/20-carillas-porcelana-apinamiento-sin-ortodoncia",
    img: "https://res.cloudinary.com/drctvgyqd/image/upload/w_600,h_600,c_fill,q_auto,f_auto/casos/carillas-sin-ortodoncia/diseno-sonrisa-carillas-labios-frontal-antes-despues-am-estetica-dental",
    alt: "20 carillas sin ortodoncia — Dr. Ariel Merino",
    label: "Carillas Sin Ortodoncia",
    titulo: "20 carillas en 10 días",
  },
];

export default function HomePage() {
  const WA = "https://api.whatsapp.com/send?phone=5491170219298&text=Hola%20Dr.%20Merino%2C%20lo%20contacto%20desde%20arielmerino.com";

  return (
    <>
      <Jsonld data={profileSchema} />

      <Nav actual="/" />

      <main className={styles.home}>

        <section className={styles.hero}>
          <div className={styles.bio}>
            <h1>Dr. Ariel Merino</h1>
            <p className={styles.intro}>
              <span className={styles.role}>Director de AM Estética Dental</span>
              Experto en estética dental. {ANIOS_TRAYECTORIA} años de ejercicio desde mi título de grado en {ANIO_TITULO}, dedicados casi exclusivamente a esto. Fundador de AM Estética Dental en Puerto Madero, reconocido internacionalmente por casos de diseño de sonrisa y rehabilitación oral compleja.
            </p>
            <div className={styles.actions}>
              <a className={styles.primary} href={WA} target="_blank" rel="noopener noreferrer">
                Agendar consulta
              </a>
              <Link className={styles.secondary} href="https://www.amesteticadental.com" target="_blank">
                AM Estética Dental
              </Link>
            </div>
            <p className={styles.press}>
              <Link href="/prensa#lanacion-salud-bucal-longevidad">Entrevistado por LA NACION (dic 2026)</Link>
            </p>
          </div>
          <div className={styles.portrait}>
            <Image
              src="https://res.cloudinary.com/drctvgyqd/image/upload/w_900,h_1200,c_fill,g_face,q_auto,f_auto/equipo/dr-ariel-merino-director-clinico-am-estetica-dental-puerto-madero"
              alt="Dr. Ariel Merino, odontólogo estético de AM Estética Dental en Puerto Madero, Buenos Aires"
              fill
              priority
              sizes="(max-width: 800px) 100vw, (max-width: 1256px) 43vw, 500px"
            />
          </div>
        </section>

        <p style={{ textAlign: "center", fontSize: 14, padding: "18px 24px", borderTop: "1px solid rgba(201,169,110,0.15)" }}>
          <Link href="/prensa" style={{ color: cremaDim, textUnderlineOffset: 4 }}>Visto en La Nación, Forbes Argentina, Ámbito e Infobae</Link>
        </p>

        {/* Datos rápidos */}
        <section style={{ background: oro, padding: "24px var(--home-gutter)" }}>
          <div className={styles.facts}>
            {[
              [String(ANIOS_TRAYECTORIA), "Años de ejercicio"],
              ["Puerto Madero", "Buenos Aires, Argentina"],
              ["Carrasco", "Montevideo, Uruguay · próxima sede"],
              ["Internacional", "Casos reconocidos en todo el mundo"],
            ].map(([n, l]) => (
              <div key={n} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: carbon, fontFamily: serif }}>{n}</div>
                <div style={{ fontSize: 13, color: carbon }}>{l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* En qué trabajo — la home es la página ancla de la entidad "Ariel Merino";
            sin texto propio no hay nada que un motor pueda citar sobre la persona. */}
        <section style={{ padding: "72px var(--home-gutter)", background: carbon, borderTop: "1px solid rgba(201,169,110,0.1)" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <span style={{ fontSize: 14, color: oro, display: "block", marginBottom: 12 }}>
              En qué trabajo
            </span>
            <h2 style={{ fontFamily: serif, fontSize: "clamp(26px, 3vw, 38px)", fontWeight: 300, marginBottom: 20, maxWidth: 780, lineHeight: 1.2 }}>
              Estética dental, con el laboratorio adentro de la clínica.
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 19rem), 1fr))", gap: 32, marginTop: 36 }}>
              {[
                [
                  "Carillas de porcelana",
                  "Es lo que más hago y lo que enseño desde hace más de una década. Trabajo con preparación mínima del esmalte: no prometo cero desgaste en cerámica porque casi nunca es cierto, y prefiero explicarte exactamente cuánto se toca en tu caso antes de empezar.",
                ],
                [
                  "Diseño de sonrisa digital",
                  "Diseñamos tu sonrisa en 3D sobre las proporciones de tu cara y la ajustamos en pantalla hasta que la apruebes. La decisión estética la tomás vos, con el resultado a la vista, y no yo por vos con el trabajo ya hecho.",
                ],
                [
                  "Rehabilitación estética compleja",
                  "Casos de agenesia, desgaste severo por bruxismo, recambio de trabajos viejos o rehabilitaciones completas sobre implantes. Son los casos donde tener el laboratorio adentro deja de ser una comodidad y pasa a ser la herramienta.",
                ],
                [
                  "Formación de odontólogos",
                  "Fui docente de Operatoria Dental en la Universidad Católica de La Plata y doy formaciones en diseño de sonrisa y estética mínimamente invasiva en más de quince países. Enseñar es lo que más me ordenó el criterio clínico.",
                ],
              ].map(([titulo, texto]) => (
                <div key={titulo}>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: crema, marginBottom: 10 }}>{titulo}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.8, color: cremaDim }}>{texto}</p>
                </div>
              ))}
            </div>
            <p style={{ marginTop: 32 }}>
              <Link href="/laser-de-encia" style={{ color: oro, textDecoration: "underline" }}>
                Qué miro antes de indicar un láser de encía
              </Link>
            </p>
            <p style={{ marginTop: 12 }}>
              <Link href="/incisivo-central-biocopia-3d" style={{ color: oro, textDecoration: "underline" }}>
                La forma ya estaba en la boca
              </Link>
            </p>
          </div>
        </section>

        {/* Casos */}
        <section style={{ padding: "80px var(--home-gutter)", background: carbon }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <span style={{ fontSize: 14, color: oro, display: "block", marginBottom: 12 }}>Casos Clínicos</span>
            <h2 style={{ fontFamily: serif, fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 300, marginBottom: 48 }}>
              Resultados que hablan por sí solos.
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 17rem), 1fr))", gap: 24 }}>
              {CASOS.map((c) => (
                <a key={c.href} href={c.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "inherit" }}>
                  <div style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden", borderRadius: 8, marginBottom: 16 }}>
                    <Image src={c.img} alt={c.alt} fill sizes="320px" style={{ objectFit: "cover", transition: "transform 0.6s" }} />
                  </div>
                  <span style={{ fontSize: 13, color: oro, display: "block", marginBottom: 6 }}>{c.label}</span>
                  <p style={{ fontSize: 15, fontWeight: 300, color: crema }}>{c.titulo}</p>
                </a>
              ))}
            </div>
            <div style={{ marginTop: 40 }}>
              {/* /casos redirige 301 a /casos-antes-y-despues: se enlaza el destino final. */}
              <Link href="https://www.amesteticadental.com/casos-antes-y-despues" target="_blank" style={{ fontSize: 15, color: oro, textDecoration: "underline", textUnderlineOffset: 4 }}>
                Ver todos los casos
              </Link>
            </div>
          </div>
        </section>

        {/* Contacto */}
        <section style={{ padding: "60px var(--home-gutter)", borderTop: "1px solid rgba(201,169,110,0.1)" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
            <div>
              <h3 style={{ fontFamily: serif, fontSize: 28, fontWeight: 300, marginBottom: 8 }}>¿Hablamos?</h3>
              <p style={{ color: cremaDim, fontSize: 14 }}>Camila O&apos;Gorman 412, Puerto Madero · Buenos Aires</p>
            </div>
            <a href={WA} target="_blank" rel="noopener noreferrer" style={{ background: oro, color: carbon, padding: "14px 32px", borderRadius: 100, fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
              WhatsApp
            </a>
          </div>
        </section>

        {/* Recorrido interno — el sitio dejó de ser una sola página; sin estos
            enlaces las nuevas quedaban colgadas sólo del sitemap. */}
        <section style={{ padding: "60px var(--home-gutter)", borderTop: "1px solid rgba(201,169,110,0.1)" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <span style={{ fontSize: 14, color: oro, display: "block", marginBottom: 24 }}>
              Seguir leyendo
            </span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 15rem), 1fr))", gap: 20 }}>
              {[
                ["Trayectoria y formación", "Universidad, posgrado en la AOA, docencia y disertaciones en más de 15 países.", "/trayectoria"],
                ["Carillas de porcelana", "El criterio clínico completo: qué se puede prometer y qué no.", "/carillas-de-porcelana"],
                ["Prensa y publicaciones", "Forbes, La Nación, Ámbito, Infobae. Cada nota con su fuente.", "/prensa"],
                ["Salud bucal y longevidad", "De la entrevista en La Nación a la evidencia sobre encías, dientes y prevención.", "/salud-bucal-y-longevidad"],
                ["Contacto", "Consultas de pacientes, de prensa y de formación.", "/contacto"],
              ].map(([titulo, desc, href]) => (
                <Link key={href} href={href} style={{ border: "1px solid rgba(201,169,110,0.14)", borderRadius: 16, padding: 22, textDecoration: "none", display: "block" }}>
                  <h2 style={{ fontFamily: serif, fontSize: 19, fontWeight: 300, color: crema, marginBottom: 8 }}>{titulo}</h2>
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: cremaDim, marginBottom: 12 }}>{desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
