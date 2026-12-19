import { ANIOS_LABEL, ANIOS_LABEL_EN } from "@/lib/trayectoria";
import styles from "./Hero.module.css";

const COPY = {
  es: {
    location: "AM Estética Dental en Puerto Madero",
    h1a: "Carillas, Diseño de Sonrisa",
    h1b: "y Estética Dental Natural.",
    lead: "Carillas de porcelana, lentes de contacto dental y diseño de sonrisa digital para lograr resultados naturales en Puerto Madero. Laboratorio propio, planificación 3D y un estándar pensado para pacientes que valoran precisión, tiempo y discreción.",
    cta: "Solicitar evaluación inicial",
    wa: "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Quiero%20solicitar%20una%20evaluaci%C3%B3n%20inicial.",
    secondary: "Ver tratamientos principales",
    secondaryHref: "#tratamientos",
    scarcity: "Agenda limitada. Solo 4 evaluaciones iniciales disponibles este mes",
    stats: [
      { v: "4.9★", l: "Google" },
      { v: "Forbes", l: "Argentina" },
      { v: ANIOS_LABEL, l: "trayectoria" },
    ],
    videoLabel: "Animación 3D de una carilla dental",
  },
  en: {
    location: "AM Estética Dental in Puerto Madero, Buenos Aires",
    h1a: "Veneers, Smile Design",
    h1b: "and Natural Cosmetic Dentistry.",
    lead: "Porcelain veneers, ultra-thin veneers and digital smile design for natural results in Puerto Madero. Our own in-house laboratory means a complete transformation in days, not months.",
    cta: "Request an initial assessment",
    wa: "https://api.whatsapp.com/send?phone=5491170219298&text=Hi!%20I'd%20like%20to%20request%20an%20initial%20assessment.",
    secondary: "See main treatments",
    secondaryHref: "#treatments",
    scarcity: "Limited availability. Only 4 initial assessments left this month",
    stats: [
      { v: "4.9★", l: "Google" },
      { v: "Forbes", l: "Argentina" },
      { v: ANIOS_LABEL_EN, l: "track record" },
    ],
    videoLabel: "3D animation of a dental veneer",
  },
} as const;

export default function Hero({ lang = "es" }: { lang?: "es" | "en" }) {
  const t = COPY[lang];

  return (
    <section className={styles.hero}>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <h1>{t.h1a} {t.h1b}</h1>
          <p className={styles.lead}>
            <span className={styles.location}>{t.location}</span>
            {t.lead}
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href={t.wa} target="_blank" rel="noopener noreferrer">
              {t.cta}
            </a>
            <a className={styles.secondary} href={t.secondaryHref}>{t.secondary}</a>
          </div>
          <p className={styles.availability}>{t.scarcity}</p>
        </div>

        <div className={styles.media}>
          <video
            aria-label={t.videoLabel}
            controls
            muted
            playsInline
            preload="none"
            poster="/videos/generate-3d-veneer-poster.jpg"
          >
            <source src="/videos/generate-3d-veneer.webm" type="video/webm" />
            <source src="/videos/generate-3d-veneer.mp4" type="video/mp4" />
          </video>
        </div>

        <dl className={styles.proof}>
          {t.stats.map((stat) => (
            <div key={stat.l}>
              <dt>{stat.v}</dt>
              <dd>{stat.l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
