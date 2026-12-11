export type ImagenLongevidad = {
  src: string;
  alt: string;
  width: number;
  height: number;
  pie: string;
};

const CDN = "https://res.cloudinary.com/drctvgyqd/image/upload";

function ilustracion(archivo: string, alt: string): ImagenLongevidad {
  return {
    src: `${CDN}/${archivo}`,
    alt,
    width: 1536,
    height: 1024,
    pie: "Imagen ilustrativa generada con IA.",
  };
}

export const imagenesLongevidad = {
  higiene: ilustracion(
    "v1797014043/salud-longevidad/higiene-bucal.webp",
    "Cepillo dental, hilo y cepillo interdental junto a un vaso de agua",
  ),
  masticacion: ilustracion(
    "v1797014044/salud-longevidad/masticacion-adultez.webp",
    "Una mujer mayor se sirve comida en una mesa junto a la ventana",
  ),
  diabetes: ilustracion(
    "v1797014045/salud-longevidad/diabetes-cuidado-bucal.webp",
    "Medidor de glucosa, cuaderno y cepillo dental sobre una mesa",
  ),
  bebidas: ilustracion(
    "v1797014046/salud-longevidad/bebidas-y-azucar.webp",
    "Un vaso de gaseosa, un vaso de agua y un cuenco con terrones de azúcar",
  ),
  cardiovascular: ilustracion(
    "v1797014048/salud-longevidad/encias-y-salud-cardiovascular.webp",
    "Espejo dental junto a un brazalete para medir la presión arterial",
  ),
  memoria: ilustracion(
    "v1797014049/salud-longevidad/memoria-adultez.webp",
    "Un hombre mayor hojea un álbum de fotos en su casa",
  ),
  encias: ilustracion(
    "v1797014051/salud-longevidad/modelo-dientes-y-encias.webp",
    "Modelo didáctico de dientes y encías junto a un espejo dental",
  ),
  sala: {
    src: `${CDN}/v1784870245/clinica/consultorio-am-estetica-dental-puerto-madero-03.jpg`,
    alt: "Sala de AM Estética Dental con una pantalla grande frente a la mesa",
    width: 1600,
    height: 900,
    pie: "Sala de revisión en AM Estética Dental, Puerto Madero.",
  },
};
