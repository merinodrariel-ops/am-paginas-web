"use client";

import { useEffect } from "react";

// Cormorant Garamond (la serif de los headings) no tiene cirílico. En /ru
// cambiamos la variable --font-cormorant por Playfair Display (que sí lo tiene)
// del lado del cliente, y la restauramos al salir. La señal de idioma para
// Google la dan el contenido en cirílico + hreflang + og:locale.
export default function CyrillicSerif() {
  useEffect(() => {
    const previous = document.documentElement.style.getPropertyValue("--font-cormorant");
    document.documentElement.style.setProperty("--font-cormorant", "var(--font-playfair)");
    return () => {
      document.documentElement.style.setProperty("--font-cormorant", previous);
    };
  }, []);
  return null;
}
