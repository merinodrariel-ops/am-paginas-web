import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ENTREVISTA_LA_NACION } from "../../../amesteticadental/src/lib/prensa";
import {
  imagenesLongevidad,
  type ImagenLongevidad,
} from "../../../amesteticadental/src/lib/longevidad-imagenes";
import { PERSON_ID, PERSON_SCHEMA, SITE } from "../site-data";
import { breadcrumb, CtaWhatsapp, Footer, Hero, Jsonld, Nav, Seccion } from "../ui";
import {
  articulosLongevidad,
  FECHA_LONGEVIDAD,
  GUIA_AM,
  guiaLongevidad,
  RUTA_LONGEVIDAD,
  type ArticuloLongevidad,
} from "./contenido";
import styles from "./articulo.module.css";

export function metadataLongevidad(articulo: ArticuloLongevidad, path: string): Metadata {
  return {
    title: articulo.titulo,
    description: articulo.descripcion,
    alternates: { canonical: SITE + path },
    openGraph: {
      title: articulo.titulo,
      description: articulo.descripcion,
      url: SITE + path,
      type: "article",
      locale: "es_AR",
      siteName: "Dr. Ariel Merino",
      publishedTime: FECHA_LONGEVIDAD,
      images: [{
        url: articulo.portada.src,
        width: articulo.portada.width,
        height: articulo.portada.height,
        alt: articulo.portada.alt,
      }],
    },
  };
}

type Props = { articulo: ArticuloLongevidad; path: string };

function Figura({ imagen }: { imagen: ImagenLongevidad }) {
  return (
    <figure className={styles.figura}>
      <Image
        src={imagen.src}
        alt={imagen.alt}
        width={imagen.width}
        height={imagen.height}
        sizes="(max-width: 840px) calc(100vw - 80px), 760px"
      />
      <figcaption>{imagen.pie}</figcaption>
    </figure>
  );
}

export default function Articulo({ articulo, path }: Props) {
  const principal = path === RUTA_LONGEVIDAD;
  const canonical = SITE + path;
  const fuentes = [...articulo.fuentes, { titulo: "La Nación. Entrevista al Dr. Ariel Merino (9 de diciembre de 2026)", href: ENTREVISTA_LA_NACION.href }];
  const migas = [
    { name: "Inicio", path: "/" },
    { name: guiaLongevidad.titulo, path: RUTA_LONGEVIDAD },
    ...(principal ? [] : [{ name: articulo.titulo, path }]),
  ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": canonical + "#article",
    mainEntityOfPage: canonical,
    headline: articulo.titulo,
    description: articulo.descripcion,
    image: articulo.portada.src,
    author: { "@type": "Organization", name: "Equipo editorial de AM Estética Dental", url: "https://www.amesteticadental.com" },
    publisher: { "@id": PERSON_ID },
    datePublished: FECHA_LONGEVIDAD,
    inLanguage: "es-AR",
    citation: fuentes.map((fuente) => fuente.href),
    ...(principal ? {} : { isPartOf: { "@id": SITE + RUTA_LONGEVIDAD + "#article" } }),
  };

  return (
    <>
      <Jsonld data={PERSON_SCHEMA} />
      <Jsonld data={schema} />
      <Jsonld data={breadcrumb(migas)} />
      <Nav actual={principal ? path : ""} />
      <main>
        <article className={styles.articulo}>
          <Hero eyebrow="Salud bucal" titulo={articulo.titulo} bajada={articulo.descripcion} />
          <Seccion>
            <p className={styles.firma}>
              Equipo editorial de AM Estética Dental · <time dateTime={FECHA_LONGEVIDAD}>11 de diciembre de 2026</time>
            </p>
            {principal ? (
              <p>
                Esta guía amplía la <a href={ENTREVISTA_LA_NACION.href}>entrevista del Dr. Ariel Merino en La Nación</a> con fuentes sobre encías, salud general y hábitos diarios. La <a href={GUIA_AM}>guía preventiva de AM Argentina</a> aborda también el sueño, la alimentación y el bruxismo.
              </p>
            ) : (
              <p><Link href={RUTA_LONGEVIDAD}>Volver a Salud bucal y longevidad</Link></p>
            )}
            <Figura imagen={articulo.portada} />
          </Seccion>
          {articulo.secciones.map((seccion) => (
            <Seccion key={seccion.titulo} titulo={seccion.titulo}>
              {seccion.parrafos?.map((parrafo) => <p key={parrafo}>{parrafo}</p>)}
              {seccion.puntos && <ul>{seccion.puntos.map((punto) => <li key={punto}>{punto}</li>)}</ul>}
              {seccion.articulo && (
                <p>
                  <Link href={RUTA_LONGEVIDAD + "/" + seccion.articulo}>
                    {articulosLongevidad[seccion.articulo].titulo} →
                  </Link>
                </p>
              )}
              {seccion.imagen && <Figura imagen={seccion.imagen} />}
            </Seccion>
          ))}
          <Seccion titulo="Preguntas frecuentes">
            {articulo.preguntas.map(({ pregunta, respuesta }) => (
              <div className={styles.pregunta} key={pregunta}>
                <h3>{pregunta}</h3>
                <p>{respuesta}</p>
              </div>
            ))}
          </Seccion>
          {principal && (
            <Seccion titulo="Evaluación preventiva en Buenos Aires">
              <p>En la primera consulta hacemos fotografías de alta resolución y fotos macro. Después realizamos un escaneo 3D y analizamos tu caso junto con vos en pantallas grandes.</p>
              <CtaWhatsapp
                texto="¿Querés una evaluación preventiva?"
                mensaje="Hola, quiero pedir una evaluación preventiva de salud bucal."
              />
              <Figura imagen={imagenesLongevidad.sala} />
            </Seccion>
          )}
          <Seccion titulo="Fuentes">
            <ul>
              {fuentes.map((fuente) => <li key={fuente.href}><a href={fuente.href}>{fuente.titulo}</a></li>)}
            </ul>
            {principal ? (
              <p><Link href={"/prensa#" + ENTREVISTA_LA_NACION.id}>Ver la entrevista en el archivo de prensa</Link></p>
            ) : (
              <p><Link href={RUTA_LONGEVIDAD}>Ver la guía y los demás artículos de la serie</Link></p>
            )}
          </Seccion>
        </article>
      </main>
      <Footer />
    </>
  );
}
