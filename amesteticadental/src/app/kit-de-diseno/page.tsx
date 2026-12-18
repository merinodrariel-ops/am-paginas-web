import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import styles from "./kit.module.css";

export const metadata: Metadata = {
  title: "Kit de diseño | AM Estética Dental",
  description: "Descargá el kit de diseño oficial de AM Estética Dental: logos, archivos vectoriales y mockups para imprenta, ploteado y uso digital.",
  alternates: { canonical: "https://www.amesteticadental.com/kit-de-diseno" },
  openGraph: {
    title: "Kit de diseño | AM Estética Dental",
    description: "Logos oficiales de AM Estética Dental listos para descargar.",
    url: "https://www.amesteticadental.com/kit-de-diseno",
    type: "website",
  },
};

const logoFiles = [
  { label: "Logo negro · fondo transparente", format: "PNG", href: "/kit-de-diseno/logo-am-estetica-dental-negro-transparente.png", preview: true },
  { label: "Logo blanco · fondo transparente", format: "PNG", href: "/kit-de-diseno/logo-am-estetica-dental-blanco-transparente.png", preview: true },
  { label: "Logo negro · fondo blanco", format: "PNG", href: "/kit-de-diseno/logo-am-estetica-dental-negro-fondo-blanco.png", preview: true },
  { label: "Logo blanco · fondo negro", format: "PNG", href: "/kit-de-diseno/logo-am-estetica-dental-blanco-fondo-negro.png", preview: true },
  { label: "Logo negro vectorial", format: "SVG", href: "/kit-de-diseno/logo-am-estetica-dental-negro.svg" },
  { label: "Logo blanco vectorial", format: "SVG", href: "/kit-de-diseno/logo-am-estetica-dental-blanco.svg" },
  { label: "Logo negro para imprenta", format: "EPS", href: "/kit-de-diseno/logo-am-estetica-dental-negro.eps" },
  { label: "Logo blanco para imprenta", format: "EPS", href: "/kit-de-diseno/logo-am-estetica-dental-blanco.eps" },
];

export default function KitDeDisenoPage() {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.eyebrow}>AM ESTÉTICA DENTAL · KIT OFICIAL</div>
          <h1>Todo el universo visual de AM, en un solo lugar.</h1>
          <p>
            Archivos preparados para ploteado, imprenta, vidrios, redes sociales y uso digital.
            Elegí la versión que necesitás y descargala directamente.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#logos">Ver archivos ↓</a>
            <Link className={styles.secondaryButton} href="/">Volver al sitio</Link>
          </div>
        </section>

        <section className={styles.section} id="logos">
          <div className={styles.sectionHeading}>
            <div>
              <div className={styles.eyebrow}>LOGOTIPOS</div>
              <h2>La firma AM en sus versiones esenciales.</h2>
            </div>
            <p>Para plotter y pantalla, usá SVG. Para enviar por WhatsApp o insertar en una presentación, usá PNG.</p>
          </div>
          <div className={styles.logoGrid}>
            {logoFiles.map((file) => (
              <article className={`${styles.fileCard} ${file.preview ? styles.previewCard : ""}`} key={file.href}>
                {file.preview ? <div className={styles.logoPreview}><img src={file.href} alt={file.label} /></div> : <div className={styles.vectorPreview}><span>AM</span><small>VECTOR</small></div>}
                <div className={styles.fileMeta}>
                  <div><h3>{file.label}</h3><span>{file.format}</span></div>
                  <a className={styles.downloadButton} href={file.href} download aria-label={`Descargar ${file.label}`}>↓</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.sectionAlt}>
          <div className={styles.sectionHeading}>
            <div>
              <div className={styles.eyebrow}>APLICACIÓN</div>
              <h2>Referencia del ploteado metalizado.</h2>
            </div>
            <p>Una muestra visual para compartir con el taller de ploteado. El archivo está preparado en alta resolución.</p>
          </div>
          <div className={styles.mockupCard}>
            <img src="/kit-de-diseno/mockup-mercedes-plata-metalizado-hd.jpg" alt="Mercedes gris con logo AM Estética Dental en plata metalizado" />
            <div className={styles.mockupFooter}>
              <span>Mercedes · plata metalizado</span>
              <a className={styles.textLink} href="/kit-de-diseno/mockup-mercedes-plata-metalizado-hd.jpg" download>Descargar mockup HD →</a>
            </div>
          </div>
        </section>

        <section className={styles.noteSection}>
          <div className={styles.noteIcon}>AM</div>
          <div>
            <div className={styles.eyebrow}>CRITERIO DE USO</div>
            <h2>Una marca premium necesita aire.</h2>
            <p>Dejá margen alrededor del círculo y no deformes el logo. Para fondos oscuros, elegí la versión blanca; para fondos claros, la negra.</p>
          </div>
        </section>
      </main>
    </>
  );
}
