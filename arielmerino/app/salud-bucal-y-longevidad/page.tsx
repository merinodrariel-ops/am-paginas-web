import Articulo, { metadataLongevidad } from "./Articulo";
import { guiaLongevidad, RUTA_LONGEVIDAD } from "./contenido";

export const metadata = metadataLongevidad(guiaLongevidad, RUTA_LONGEVIDAD);

export default function LongevidadPage() {
  return <Articulo articulo={guiaLongevidad} path={RUTA_LONGEVIDAD} />;
}
