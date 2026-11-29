import { NextResponse } from "next/server";
import { ARGENTINA_URL, SITE_URL } from "../../site-data";
import { enviarAcuseDePostulacion } from "./email";

/**
 * Puente de postulaciones: el navegador postea acá, este servidor reenvía a Argentina.
 *
 * Por qué existe. Antes el formulario uruguayo posteaba directo a
 * `amesteticadental.com/api/job-applications`. El endpoint funciona —probado con un
 * CV de 2 MB: HTTP 200 en 3,4 s— pero pedirle al navegador que haga una petición a
 * OTRO dominio es frágil por fuera de nuestro código:
 *
 *   - Safari (ITP) y Brave bloquean peticiones entre sitios de forma agresiva.
 *   - Cualquier bloqueador de publicidad las trata como "third-party request".
 *   - Si la respuesta de error no trae cabeceras CORS —el 413 de la plataforma, por
 *     ejemplo— el navegador ni siquiera puede leerla.
 *
 * En los tres casos el `fetch` se rechaza sin respuesta y el usuario ve un error de
 * conexión con la conexión intacta. Eso explica por qué el formulario argentino
 * nunca falló en más de 50 postulaciones: es del mismo origen y nadie lo bloquea.
 *
 * Con este puente, el navegador sólo habla con su propio dominio. El salto a
 * Argentina lo hace este servidor, donde no hay CORS, ni ITP, ni extensiones.
 */
export const runtime = "nodejs";
export const maxDuration = 60;

const UPSTREAM = `${ARGENTINA_URL}/api/job-applications`;
const VENTANA_MS = 15 * 60 * 1000;
const MAX_POR_VENTANA = 3;
const intentos = new Map<string, number[]>();

function superaRateLimit(ip: string): boolean {
  const ahora = Date.now();
  const recientes = (intentos.get(ip) ?? []).filter((t) => ahora - t < VENTANA_MS);
  recientes.push(ahora);
  intentos.set(ip, recientes);
  if (intentos.size > 5000) intentos.clear();
  return recientes.length > MAX_POR_VENTANA;
}

export async function POST(request: Request) {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "desconocida";
  if (superaRateLimit(clientIp)) {
    return NextResponse.json(
      { error: "Recibimos demasiados envíos recientes. Probá más tarde." },
      { status: 429 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "No pudimos leer el formulario." }, { status: 400 });
  }

  try {
    const bridgeSecret = process.env.NETWORK_BRIDGE_SECRET;
    const upstream = await fetch(UPSTREAM, {
      method: "POST",
      // El endpoint argentino identifica la sede por el Origin, y así etiqueta la
      // fila como `web_uruguay`. Al viajar servidor a servidor hay que declararlo
      // explícitamente: no hay navegador que lo agregue solo.
      headers: {
        Origin: SITE_URL,
        ...(clientIp !== "desconocida" ? { "x-forwarded-client-ip": clientIp } : {}),
        ...(bridgeSecret ? { "x-bridge-secret": bridgeSecret } : {}),
      },
      body: formData,
    });

    const data = await upstream.json().catch(() => null);

    if (!data) {
      // Respuesta sin JSON: casi siempre la plataforma cortando por tamaño (413)
      // o un timeout. Se traduce a algo accionable en vez de un error genérico.
      const detalle =
        upstream.status === 413
          ? "El archivo es demasiado grande para enviarlo. Exportá el CV comprimiendo las imágenes y probá otra vez."
          : "No pudimos procesar la postulación en este momento. Probá de nuevo en unos minutos.";
      return NextResponse.json({ error: detalle }, { status: upstream.status || 502 });
    }

    // Acuse al postulante, sólo si la postulación entró de verdad. Se espera el
    // envío —la función ya declara maxDuration 60— pero un fallo del mail no
    // convierte en error una postulación que sí se guardó.
    if (upstream.ok && data?.success) {
      const email = String(formData.get("email") || "").trim();
      const nombre = String(formData.get("full_name") || "").trim().split(" ")[0] || "";
      await enviarAcuseDePostulacion(email, nombre);
    }

    return NextResponse.json(data, { status: upstream.status });
  } catch (error) {
    console.error("[job-applications proxy] falló el reenvío a Argentina:", error);
    return NextResponse.json(
      { error: "No pudimos procesar la postulación en este momento. Probá de nuevo en unos minutos." },
      { status: 502 },
    );
  }
}
