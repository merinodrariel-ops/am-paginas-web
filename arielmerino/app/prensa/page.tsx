import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "../site-data";
import {
  archivoPrensaSchema,
  ENTREVISTA_LA_NACION,
  NOTAS_POR_FECHA,
  TOTAL_NOTAS,
  type NotaPrensa,
} from "../../../amesteticadental/src/lib/prensa";
import { Nav, Hero, Seccion, Footer, Jsonld, breadcrumb, oro, crema, cremaDim, serif } from "../ui";

export const metadata: Metadata = {
  title: "Prensa y publicaciones",
  description:
    "En Forbes, La Nación, Ámbito e Infobae: columnas firmadas y participaciones como experto consultado en estética dental.",
  alternates: { canonical: `${SITE}/prensa` },
};

const coleccion = archivoPrensaSchema(`${SITE}/prensa`, "Prensa y publicaciones del Dr. Ariel Merino");

export default function PrensaPage() {
  return (
    <>
      <Jsonld data={coleccion} />
      <Jsonld
        data={breadcrumb([
          { name: "Inicio", path: "/" },
          { name: "Prensa", path: "/prensa" },
        ])}
      />
      <Nav actual="/prensa" />
      <main>
        <Hero
          eyebrow="Prensa"
          titulo="Publicado y consultado por"
          destacado="los medios de referencia."
          bajada="Columnas firmadas en La Nación y Ámbito, cobertura en Forbes Argentina y participaciones como experto consultado en Infobae y Somos Ohlalá. Cada nota está enlazada a su fuente original: se puede verificar una por una."
        />

        <Seccion titulo="Archivo de apariciones">
          <p style={{ fontSize: 15, color: cremaDim, marginBottom: 24 }}>{TOTAL_NOTAS} publicaciones en medios.</p>
          <p style={{ fontSize: 15, color: cremaDim, marginBottom: 24 }}>
            A partir de la entrevista en La Nación:{" "}
            <Link href="/salud-bucal-y-longevidad" style={{ color: oro, textDecoration: "underline", textUnderlineOffset: 4 }}>
              Guía de salud bucal y longevidad
            </Link>.
          </p>
          <div style={{ display: "grid", gap: 24 }}>
            {NOTAS_POR_FECHA.map((nota) => (
              <Nota key={nota.id} nota={nota} />
            ))}
          </div>
        </Seccion>

        <Seccion eyebrow="Para periodistas" titulo="Consultas de prensa">
          <p style={{ fontSize: 15, lineHeight: 1.85, color: cremaDim, maxWidth: 700, marginBottom: 20 }}>
            Si necesitás una fuente especializada en estética dental, carillas, diseño de sonrisa digital o bruxismo,
            escribime. Respondo consultas de medios y aporto material clínico cuando la nota lo requiere.
          </p>
          <Link href="/contacto" style={{ fontSize: 13, letterSpacing: "0.1em", color: oro, textDecoration: "none" }}>
            Datos de contacto →
          </Link>
        </Seccion>
      </main>
      <Footer />
    </>
  );
}

function Nota({ nota }: { nota: NotaPrensa }) {
  const fecha = new Intl.DateTimeFormat("es-AR", {
    ...(nota.id === ENTREVISTA_LA_NACION.id ? { day: "numeric" } : {}),
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(nota.fecha));
  return (
    <a
      id={nota.id}
      href={nota.href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "block",
        border: "1px solid rgba(201,169,110,0.14)",
        borderRadius: 16,
        padding: 24,
        textDecoration: "none",
        maxWidth: 820,
      }}
    >
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "baseline", marginBottom: 10 }}>
        <span style={{ fontFamily: serif, fontSize: 18, color: oro }}>{nota.medio}</span>
        <span style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(168,159,146,0.75)" }}>
          {nota.rol === "autor" ? "Firmada por el Dr." : "Experto consultado"} · <time dateTime={nota.fecha}>{fecha}</time>
        </span>
      </div>
      <h3 style={{ fontSize: 17, fontWeight: 400, color: crema, lineHeight: 1.45, marginBottom: 10 }}>{nota.titular}</h3>
      <p style={{ fontSize: 14, lineHeight: 1.75, color: cremaDim, marginBottom: 12 }}>
        {nota.cita && <>&ldquo;{nota.cita}&rdquo;. </>}{nota.extracto}
      </p>
      <span style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: oro }}>Leer la nota →</span>
    </a>
  );
}
