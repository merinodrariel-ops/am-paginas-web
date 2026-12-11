import { notFound } from "next/navigation";
import Articulo, { metadataLongevidad } from "../Articulo";
import { articulosLongevidad, RUTA_LONGEVIDAD } from "../contenido";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(articulosLongevidad).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (!Object.hasOwn(articulosLongevidad, slug)) notFound();
  return metadataLongevidad(articulosLongevidad[slug], RUTA_LONGEVIDAD + "/" + slug);
}

export default async function ArticuloPage({ params }: Props) {
  const { slug } = await params;
  if (!Object.hasOwn(articulosLongevidad, slug)) notFound();
  return <Articulo articulo={articulosLongevidad[slug]} path={RUTA_LONGEVIDAD + "/" + slug} />;
}
