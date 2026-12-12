import type { ReactNode } from "react";
import type { SiteLocale } from "@/lib/i18n-routes";
import { ANIO } from "@/lib/anio";
import { ANIOS_TRAYECTORIA } from "@/lib/trayectoria";

// Textos de la página de inversión en carillas en los 4 idiomas. ES es la fuente:
// si cambia un bloque, cambiarlo en los cuatro. En el cuerpo se dice "inversión"
// (no "precio"), no se promete "sin desgaste" y la duración es siempre estimada.

const b = (s: string) => <strong className="text-crema">{s}</strong>;
const uy = (s: string) => (
  <a href="https://www.amesteticadental.uy/clinica-dental-carrasco" className="text-oro underline underline-offset-4 hover:text-oro-light" target="_blank" rel="noopener">
    {s}
  </a>
);

type Titulo = [antes: string, destacado: string, despues?: string];
type Tarjeta = { titulo: string; texto: string };

export interface Textos {
  waLink: string;
  breadcrumbs: [inicio: string, actual: string];
  servicio: { nombre: string; descripcion: string; tipo: string; zona: string };
  hero: { eyebrow: string; titulo: Titulo; texto: string; cta: string; volver: string; alt: string; etiqueta: string };
  tabla: { eyebrow: string; titulo: Titulo; texto: string; columnas: string[]; filas: string[][]; nota: string };
  factores: { eyebrow: string; titulo: Titulo; items: Tarjeta[] };
  materiales: {
    titulo: Titulo;
    recomendado: string;
    porPieza: string;
    porcelana: { nombre: string; plazo: string; monto: string; items: string[]; link: string };
    resina: { nombre: string; plazo: string; monto: string; items: string[]; link: string };
  };
  calculadora: { eyebrow: string; titulo: Titulo; texto: string };
  porQue: { titulo: Titulo; texto: string; items: Tarjeta[] };
  guia: { titulo: Titulo; intro: ReactNode; bloques: { titulo: string; parrafos: ReactNode[] }[] };
  cta: { titulo: string; texto: string; boton: string };
  faq: { eyebrow: string; titulo: Titulo; items: { pregunta: string; respuesta: string }[] };
}

export const TEXTOS: Record<SiteLocale, Textos> = {
  es: {
    waLink: "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Quiero%20saber%20la%20inversi%C3%B3n%20en%20carillas%20dentales%20en%20mi%20caso.",
    breadcrumbs: ["Inicio", "Inversión en carillas"],
    servicio: {
      nombre: "Carillas Dentales de Porcelana",
      descripcion: "Carillas dentales de porcelana de alta estética en Puerto Madero, Buenos Aires. Diseño de sonrisa digital, materiales premium y financiación propia.",
      tipo: "Carillas dentales y diseño de sonrisa",
      zona: "Buenos Aires, Argentina",
    },
    hero: {
      eyebrow: `AM Estética Dental · Puerto Madero · Buenos Aires · Guía ${ANIO}`,
      titulo: ["Inversión en Carillas Dentales", "en Buenos Aires"],
      texto: "Si estás evaluando la inversión, lo más importante no es una cifra vacía: es entender qué material conviene, cuántas piezas necesitás y qué tipo de resultado estás buscando.",
      cta: "Pedir presupuesto orientativo →",
      volver: "← Ver tratamiento de carillas",
      alt: "Antes y después de diseño de sonrisa con carillas cerámicas — caso real AM Estética Dental, Dr. Ariel Merino, Puerto Madero",
      etiqueta: "Caso real · Carillas cerámicas",
    },
    tabla: {
      eyebrow: `Valores estimados por pieza · Actualizado ${ANIO}`,
      titulo: ["Tabla de inversión en", "carillas dentales"],
      texto: "Los valores son estimativos y pueden variar según la complejidad del caso. El presupuesto definitivo se entrega después de la evaluación inicial.",
      columnas: ["Tratamiento", "Inversión USD / pieza", "Duración estimada", "Sesiones"],
      filas: [
        ["Carillas cerámicas", "USD 1.000 – 1.500", "10 – 20 años", "2 – 3"],
        ["Carillas de resina compuesta", "USD 500", "5 – 7 años", "1 – 2"],
        ["Lentes de contacto dental", "USD 1.000 – 1.500", "10 – 15 años", "2 – 3"],
        ["Carillas de preparación mínima", "USD 1.000 – 1.500", "10 – 20 años", "2 – 3"],
        ["Diseño de sonrisa digital (completo)", "A evaluar", "Según material y cuidado", "3 – 4"],
      ],
      nota: "* Valores en USD. Se abonan en pesos al tipo de cambio oficial del Banco Nación del día del pago. La duración es orientativa y depende del cuidado y de cada caso.",
    },
    factores: {
      eyebrow: "Factores que determinan la inversión",
      titulo: ["¿Qué influye en la", "inversión real", " de tus carillas?"],
      items: [
        { titulo: "Material", texto: "No requiere la misma inversión una carilla de porcelana de alta gama que una solución en resina. La porcelana ofrece mejor estabilidad de color y suele durar más." },
        { titulo: "Cantidad de piezas", texto: "No es lo mismo corregir 2 dientes que diseñar una sonrisa completa de 8 a 12 piezas. A mayor cantidad, el valor unitario puede ajustarse." },
        { titulo: "Complejidad del caso", texto: "Hay casos que requieren diseño digital, mockup, ajuste de mordida o combinación con otros tratamientos como blanqueamiento o implantes." },
      ],
    },
    materiales: {
      titulo: ["Porcelana vs Resina:", "¿cuál te conviene?"],
      recomendado: "Recomendado",
      porPieza: "/ pieza",
      porcelana: {
        nombre: "Porcelana", plazo: "Largo Plazo", monto: "USD 1.000 – 1.500",
        items: ["Estética superior y translucidez natural", "Muy buena estabilidad de color", "Mayor durabilidad estimada (10 a 20 años)", "Alta resistencia a la fractura y al desgaste", "Mínimo mantenimiento en consultorio", "Mayor inversión inicial con mayor vida útil estimada"],
        link: "Ver comparación detallada",
      },
      resina: {
        nombre: "Resina Compuesta", plazo: "Corto Plazo", monto: "USD 500",
        items: ["Inversión inicial más accesible", "Resolución rápida en 1 a 2 sesiones", "Ideal para correcciones estéticas menores", "Reparable de forma directa en consultorio", "Vida útil estimada de 5 a 7 años", "Requiere pulido y mantenimiento periódico"],
        link: "Comparar opciones de material",
      },
    },
    calculadora: {
      eyebrow: "Simulá tu plan de pago",
      titulo: ["Calculadora de", "financiación"],
      texto: "Tasa fija anual del 18% (1,5% mensual). Valores en USD, se abonan en pesos al tipo de cambio oficial del día.",
    },
    porQue: {
      titulo: ["¿Por qué AM Estética Dental", "no es la más barata", "?"],
      texto: "Porque no vendemos carillas. Vendemos resultados. Y un resultado natural, duradero y bien hecho requiere una inversión que se justifica en cada detalle.",
      items: [
        { titulo: "Diseño digital 3D", texto: "No improvisamos. Diseñamos tu sonrisa en pantalla antes de empezar. Ves el resultado, lo aprobás, y después lo ejecutamos." },
        { titulo: "Laboratorio premium", texto: "Nuestro laboratorio propio confecciona las carillas a medida según la planificación de cada caso." },
        { titulo: "Dr. Ariel Merino", texto: `${ANIOS_TRAYECTORIA} años en estética dental, reconocido por Forbes Argentina. Cada caso lleva su firma clínica personal.` },
      ],
    },
    guia: {
      titulo: ["Guía completa sobre la", "inversión en carillas dentales en Buenos Aires"],
      intro: <>Si estás evaluando la {b("inversión en carillas dentales en Buenos Aires")}, probablemente ya hayas notado que los valores varían enormemente entre clínicas. En AM Estética Dental trabajamos con una referencia clara: resinas a USD 500 por diente y cerámicas entre USD 1.000 y 1.500 por pieza. ¿Qué explica esta diferencia? Y más importante: ¿vale la pena invertir más?</>,
      bloques: [
        { titulo: `¿Qué inversión requieren las carillas de porcelana en Buenos Aires en ${ANIO}?`, parrafos: [
          <>En AM Estética Dental, las carillas cerámicas tienen un valor de {b("USD 1.000 a 1.500 por pieza")}. Ese rango refleja el material indicado, el laboratorio, la tecnología de diseño digital, la planificación clínica y la experiencia del especialista.</>,
          <>Las {b("carillas de resina compuesta")}, por su parte, requieren una inversión de {b("USD 500 por diente")}. Son más accesibles que las cerámicas, pero también suelen tener una vida útil más corta (estimada en 5 a 7 años, frente a 10 a 20 años de la porcelana).</>,
        ] },
        { titulo: "¿Qué inversión requiere un diseño de sonrisa completo?", parrafos: [
          <>Un diseño de sonrisa completo con carillas cerámicas generalmente involucra entre 8 y 12 piezas del sector anterior. Esto significa una inversión estimada de {b("USD 8.000 a 18.000")} según la cantidad de piezas, la complejidad del caso y el laboratorio utilizado.</>,
          <>En AM Estética Dental, cada caso es evaluado individualmente. No todos los pacientes necesitan la misma cantidad de piezas ni el mismo tipo de carilla. La evaluación inicial nos permite definir el alcance exacto y entregar un presupuesto preciso.</>,
        ] },
        { titulo: "¿Por qué hay tanta diferencia de inversión entre clínicas?", parrafos: [
          <>La diferencia entre una resina de USD 500 y una cerámica de USD 1.000 a 1.500 no es arbitraria. Está determinada por factores concretos: la calidad del material, el laboratorio que fabrica las carillas, la experiencia del profesional, la tecnología utilizada y el nivel de personalización del resultado.</>,
          <>Una carilla barata puede parecer una buena idea al principio, pero si no se adapta bien, si cambia de color en dos años o si se fractura, la inversión real termina siendo mayor que la de una carilla premium bien hecha desde el inicio.</>,
        ] },
        { titulo: "¿Se puede financiar el tratamiento?", parrafos: [
          <>Sí. En AM Estética Dental ofrecemos {b("financiación propia con tasa fija anual del 18%")} (1,5% mensual). Podés abonar un anticipo del 30% o 50% y financiar el saldo en 3, 6 o 12 cuotas. Los valores en USD se abonan en pesos al tipo de cambio oficial del Banco Nación del día del pago, lo que te permite planificar sin la volatilidad del dólar blue.</>,
        ] },
        // Sin comparación por país: AM no compite por ser más barata.
        { titulo: "Una clínica con pacientes de tres continentes", parrafos: [
          <>AM Estética Dental no es un consultorio de barrio que además recibe extranjeros. Es una clínica que trabaja de forma habitual con pacientes de {b("Latinoamérica, Estados Unidos y Europa")}, y que documenta esos casos públicamente: desde una paciente de Milán que viajó por un diseño de sonrisa hasta rehabilitaciones completas resueltas en menos de un mes.</>,
          <>Esa proyección es también estructural. La clínica está construyendo su {uy("segunda sede en Montevideo")}, y el trabajo del Dr. Merino tiene cobertura editorial en Forbes Argentina, La Nación y Ámbito. No es una clínica que atiende turismo dental: es una clínica internacional con sede en Buenos Aires.</>,
          <>La razón por la que un paciente cruza una frontera para tratarse acá no es pagar menos, y no queremos que lo sea. Es el {b("laboratorio propio")}: el técnico ve el caso, participa de la prueba y ajusta en el momento. Eso concentra en pocos días lo que en un circuito con laboratorio externo se estira semanas. Quien viaja no está buscando gastar menos —está comprando tiempo.</>,
        ] },
        // Enlace de marca para lectores uruguayos, no de captación hacia Buenos Aires.
        { titulo: "¿Vivís en Uruguay?", parrafos: [
          <>AM Estética Dental está construyendo su {uy("sede propia en zona Carrasco, Montevideo")}, con el mismo equipo, el mismo método y laboratorio propio. Si vivís en Uruguay, podés seguir los avances de la obra y dejar tus datos para recibir la fecha de apertura y la información de agenda antes que nadie.</>,
        ] },
      ],
    },
    cta: { titulo: "Financiación clara, sin letras chicas.", texto: "Anticipo del 50% y saldo financiado con tasa fija anual del 18%.", boton: "Consultar mi caso →" },
    faq: {
      eyebrow: "Preguntas frecuentes",
      titulo: ["Todo sobre la", "inversión en carillas"],
      items: [
        { pregunta: "¿Qué inversión requieren las carillas dentales en Buenos Aires?", respuesta: "En AM Estética Dental, las carillas cerámicas tienen un valor de USD 1.000 a 1.500 por pieza y las carillas de resina compuesta, USD 500 por diente. Trabajamos con valores en USD y ofrecemos financiación propia con tasa fija del 18% anual. La inversión final depende de la cantidad de piezas y la complejidad clínica del caso." },
        { pregunta: "¿Qué cambia más la inversión: porcelana o resina?", respuesta: "La cerámica requiere una inversión mayor porque ofrece mejor estabilidad de color, una duración estimada mayor (10 a 20 años) y una estética más refinada. La resina es de USD 500 por diente y puede ser ideal para ciertos casos, pero su vida útil estimada es de 5 a 7 años y requiere más mantenimiento." },
        { pregunta: "¿Se cobra por pieza o por tratamiento completo?", respuesta: "Depende del caso. En algunos pacientes se trabaja por cantidad de piezas; en otros se planifica un resultado completo donde lo importante no es solo cuántas piezas se hacen sino la armonía final y el diseño integral. En la evaluación inicial definimos el alcance exacto." },
        { pregunta: "¿Ofrecen financiación?", respuesta: "Sí. Trabajamos con financiación propia y tasa fija anual del 18% (1,5% mensual) sobre el saldo financiado. Podés simular tu plan con 30% o 50% de anticipo y ver cómo quedarían las cuotas a 3, 6 o 12 meses. Los valores en USD se abonan en pesos al tipo de cambio oficial del Banco Nación del día del pago." },
        { pregunta: "¿Cómo funciona la primera consulta?", respuesta: "En la primera consulta evaluamos tu caso en profundidad, te explicamos las opciones de tratamiento y te entregamos un presupuesto detallado. Es el punto de partida para entender exactamente qué necesitás y qué resultado podés esperar. Agendá tu evaluación inicial por WhatsApp." },
        { pregunta: "¿Cuánto dura una carilla de porcelana?", respuesta: "Las carillas de porcelana de alta calidad suelen durar entre 10 y 20 años con el cuidado adecuado, según cada caso. Las de resina tienen una vida útil estimada de 5 a 7 años. En la consulta te asesoramos sobre qué material se adapta mejor a tu caso y tu presupuesto." },
        { pregunta: "¿Los valores en USD se pagan en dólares o en pesos?", respuesta: "Los valores en USD se abonan en pesos argentinos al tipo de cambio oficial del Banco Nación del día del pago. Esto te permite planificar tu tratamiento sin la volatilidad del dólar blue." },
      ],
    },
  },

  en: {
    waLink: "https://api.whatsapp.com/send?phone=5491170219298&text=Hi!%20I'd%20like%20to%20know%20the%20investment%20for%20my%20case.",
    breadcrumbs: ["Home", "Veneers investment"],
    servicio: {
      nombre: "Porcelain Dental Veneers",
      descripcion: "High-end porcelain veneers in Puerto Madero, Buenos Aires. Digital smile design, premium materials and in-house financing.",
      tipo: "Dental veneers and smile design",
      zona: "Buenos Aires, Argentina",
    },
    hero: {
      eyebrow: `AM Estética Dental · Puerto Madero · Buenos Aires · ${ANIO} Guide`,
      titulo: ["Dental Veneers Investment", "in Buenos Aires"],
      texto: "If you are weighing the investment, what matters most is not an empty figure: it is understanding which material suits you, how many units you need and what kind of result you are looking for.",
      cta: "Request an indicative estimate →",
      volver: "← See the veneers treatment",
      alt: "Before and after smile design with ceramic veneers — real case from AM Estética Dental, Dr. Ariel Merino, Puerto Madero",
      etiqueta: "Real case · Ceramic veneers",
    },
    tabla: {
      eyebrow: `Estimated values per unit · Updated ${ANIO}`,
      titulo: ["Investment table for", "dental veneers"],
      texto: "Values are estimates and may vary with the complexity of the case. The final quote is given after the initial assessment.",
      columnas: ["Treatment", "Investment USD / unit", "Estimated lifespan", "Sessions"],
      filas: [
        ["Ceramic veneers", "USD 1,000 – 1,500", "10 – 20 years", "2 – 3"],
        ["Composite resin veneers", "USD 500", "5 – 7 years", "1 – 2"],
        ["Contact lens veneers", "USD 1,000 – 1,500", "10 – 15 years", "2 – 3"],
        ["Minimal-prep veneers", "USD 1,000 – 1,500", "10 – 20 years", "2 – 3"],
        ["Digital smile design (full)", "Assessed case by case", "Depends on material and care", "3 – 4"],
      ],
      nota: "* Values in USD. Paid in pesos at the official Banco Nación exchange rate on the day of payment. Lifespan is indicative and depends on care and on each case.",
    },
    factores: {
      eyebrow: "What determines the investment",
      titulo: ["What shapes the", "real investment", " in your veneers?"],
      items: [
        { titulo: "Material", texto: "A high-end porcelain veneer does not require the same investment as a composite solution. Porcelain offers better colour stability and usually lasts longer." },
        { titulo: "Number of units", texto: "Correcting 2 teeth is not the same as designing a full smile of 8 to 12 units. The more units, the more the per-unit value may adjust." },
        { titulo: "Case complexity", texto: "Some cases require digital design, a mock-up, bite adjustment or a combination with other treatments such as whitening or implants." },
      ],
    },
    materiales: {
      titulo: ["Porcelain vs Composite:", "which suits you?"],
      recomendado: "Recommended",
      porPieza: "/ unit",
      porcelana: {
        nombre: "Porcelain", plazo: "Long Term", monto: "USD 1,000 – 1,500",
        items: ["Superior aesthetics and natural translucency", "Very good colour stability", "Longer estimated durability (10 to 20 years)", "High resistance to fracture and wear", "Minimal in-office maintenance", "Higher initial investment with a longer estimated lifespan"],
        link: "See the detailed comparison",
      },
      resina: {
        nombre: "Composite Resin", plazo: "Short Term", monto: "USD 500",
        items: ["More accessible initial investment", "Quick to complete, in 1 to 2 sessions", "Ideal for minor aesthetic corrections", "Can be repaired directly in the chair", "Estimated lifespan of 5 to 7 years", "Needs periodic polishing and maintenance"],
        link: "Compare material options",
      },
    },
    calculadora: {
      eyebrow: "Simulate your payment plan",
      titulo: ["Financing", "calculator"],
      texto: "Fixed annual rate of 18% (1.5% per month). Values in USD, paid in pesos at the official exchange rate of the day.",
    },
    porQue: {
      titulo: ["Why is AM Estética Dental", "not the cheapest", "?"],
      texto: "Because we do not sell veneers. We sell results. And a natural, lasting, well-made result requires an investment that is justified in every detail.",
      items: [
        { titulo: "3D digital design", texto: "We do not improvise. We design your smile on screen before starting. You see the result, you approve it, and then we carry it out." },
        { titulo: "Premium laboratory", texto: "Our in-house laboratory makes each veneer to the individual treatment plan." },
        { titulo: "Dr. Ariel Merino", texto: `${ANIOS_TRAYECTORIA} years in cosmetic dentistry, recognised by Forbes Argentina. Every case carries his personal clinical signature.` },
      ],
    },
    guia: {
      titulo: ["Complete guide to the", "investment in dental veneers in Buenos Aires"],
      intro: <>If you are looking into the {b("investment in dental veneers in Buenos Aires")}, you have probably noticed that values vary enormously between clinics. At AM Estética Dental we work with a clear reference: composite at USD 500 per tooth and ceramic between USD 1,000 and 1,500 per unit. What explains the difference? And more importantly: is it worth investing more?</>,
      bloques: [
        { titulo: `What investment do porcelain veneers require in Buenos Aires in ${ANIO}?`, parrafos: [
          <>At AM Estética Dental, ceramic veneers are {b("USD 1,000 to 1,500 per unit")}. That range reflects the indicated material, the laboratory, the digital design technology, the clinical planning and the specialist&apos;s experience.</>,
          <>{b("Composite resin veneers")}, in turn, require an investment of {b("USD 500 per tooth")}. They are more accessible than ceramic, but they also tend to have a shorter lifespan (estimated at 5 to 7 years, against 10 to 20 years for porcelain).</>,
        ] },
        { titulo: "What investment does a full smile design require?", parrafos: [
          <>A full smile design with ceramic veneers usually involves 8 to 12 front units. That means an estimated investment of {b("USD 8,000 to 18,000")} depending on the number of units, the complexity of the case and the laboratory used.</>,
          <>At AM Estética Dental, each case is assessed individually. Not every patient needs the same number of units or the same type of veneer. The initial assessment lets us define the exact scope and give a precise quote.</>,
        ] },
        { titulo: "Why does the investment differ so much between clinics?", parrafos: [
          <>The difference between a USD 500 composite and a USD 1,000 to 1,500 ceramic is not arbitrary. It comes from concrete factors: the quality of the material, the laboratory that makes the veneers, the professional&apos;s experience, the technology used and how personalised the result is.</>,
          <>A cheap veneer may seem a good idea at first, but if it does not fit well, changes colour within two years or fractures, the real investment ends up higher than that of a premium veneer done well from the start.</>,
        ] },
        { titulo: "Can the treatment be financed?", parrafos: [
          <>Yes. AM Estética Dental offers {b("in-house financing at a fixed 18% annual rate")} (1.5% per month). You can pay a 30% or 50% deposit and finance the balance in 3, 6 or 12 instalments. USD values are paid in pesos at the official Banco Nación exchange rate on the day of payment, so you can plan without the volatility of the parallel &quot;blue&quot; dollar.</>,
        ] },
        { titulo: "A clinic with patients from three continents", parrafos: [
          <>AM Estética Dental is not a neighbourhood practice that also receives foreigners. It is a clinic that regularly works with patients from {b("Latin America, the United States and Europe")}, and documents those cases publicly: from a patient from Milan who travelled for a smile design to full rehabilitations completed in under a month.</>,
          <>That reach is also structural. The clinic is building its {uy("second location in Montevideo")}, and Dr. Merino&apos;s work has editorial coverage in Forbes Argentina, La Nación and Ámbito. It is not a clinic that serves dental tourism: it is an international clinic based in Buenos Aires.</>,
          <>The reason a patient crosses a border to be treated here is not to pay less, and we do not want it to be. It is the {b("in-house laboratory")}: the technician sees the case, takes part in the try-in and adjusts on the spot. That condenses into a few days what stretches over weeks with an external laboratory. Those who travel are not looking to spend less — they are buying time.</>,
        ] },
        { titulo: "Do you live in Uruguay?", parrafos: [
          <>AM Estética Dental is building its {uy("own location in the Carrasco area, Montevideo")}, with the same team, the same method and an in-house laboratory. If you live in Uruguay, you can follow the progress of the works and leave your details to receive the opening date and booking information first.</>,
        ] },
      ],
    },
    cta: { titulo: "Clear financing, no fine print.", texto: "50% deposit and the balance financed at a fixed 18% annual rate.", boton: "Ask about my case →" },
    faq: {
      eyebrow: "Frequently asked questions",
      titulo: ["Everything about the", "investment in veneers"],
      items: [
        { pregunta: "What investment do dental veneers require in Buenos Aires?", respuesta: "At AM Estética Dental, ceramic veneers are USD 1,000 to 1,500 per unit and composite resin veneers USD 500 per tooth. We work with USD values and offer in-house financing at a fixed 18% annual rate. The final investment depends on the number of units and the clinical complexity of the case." },
        { pregunta: "What changes the investment most: porcelain or composite?", respuesta: "Ceramic requires a higher investment because it offers better colour stability, a longer estimated lifespan (10 to 20 years) and more refined aesthetics. Composite is USD 500 per tooth and can be ideal for certain cases, but its estimated lifespan is 5 to 7 years and it needs more maintenance." },
        { pregunta: "Is it charged per unit or per full treatment?", respuesta: "It depends on the case. For some patients we work by number of units; for others we plan a complete result, where what matters is not only how many units are made but the final harmony and the overall design. We define the exact scope at the initial assessment." },
        { pregunta: "Do you offer financing?", respuesta: "Yes. We offer in-house financing at a fixed 18% annual rate (1.5% per month) on the financed balance. You can simulate your plan with a 30% or 50% deposit and see the instalments over 3, 6 or 12 months. USD values are paid in pesos at the official Banco Nación exchange rate on the day of payment." },
        { pregunta: "How does the first consultation work?", respuesta: "At the first consultation we assess your case in depth, explain the treatment options and give you a detailed quote. It is the starting point to understand exactly what you need and what result you can expect. Book your initial assessment on WhatsApp." },
        { pregunta: "How long does a porcelain veneer last?", respuesta: "High-quality porcelain veneers usually last 10 to 20 years with proper care, depending on each case. Composite veneers have an estimated lifespan of 5 to 7 years. At the consultation we advise you on which material best suits your case and your budget." },
        { pregunta: "Are USD values paid in dollars or pesos?", respuesta: "USD values are paid in Argentine pesos at the official Banco Nación exchange rate on the day of payment. This lets you plan your treatment without the volatility of the parallel \"blue\" dollar." },
      ],
    },
  },

  pt: {
    waLink: "https://api.whatsapp.com/send?phone=5491170219298&text=Oi!%20Quero%20saber%20o%20investimento%20para%20o%20meu%20caso.",
    breadcrumbs: ["Início", "Investimento em facetas"],
    servicio: {
      nombre: "Facetas Dentárias de Porcelana",
      descripcion: "Facetas de porcelana de alta estética em Puerto Madero, Buenos Aires. Design digital do sorriso, materiais premium e financiamento próprio.",
      tipo: "Facetas dentárias e design do sorriso",
      zona: "Buenos Aires, Argentina",
    },
    hero: {
      eyebrow: `AM Estética Dental · Puerto Madero · Buenos Aires · Guia ${ANIO}`,
      titulo: ["Investimento em Facetas Dentárias", "em Buenos Aires"],
      texto: "Se você está avaliando o investimento, o mais importante não é um número vazio: é entender qual material convém, quantas unidades você precisa e que tipo de resultado está buscando.",
      cta: "Pedir orçamento orientativo →",
      volver: "← Ver o tratamento de facetas",
      alt: "Antes e depois de design do sorriso com facetas de cerâmica — caso real da AM Estética Dental, Dr. Ariel Merino, Puerto Madero",
      etiqueta: "Caso real · Facetas de cerâmica",
    },
    tabla: {
      eyebrow: `Valores estimados por unidade · Atualizado em ${ANIO}`,
      titulo: ["Tabela de investimento em", "facetas dentárias"],
      texto: "Os valores são estimativos e podem variar conforme a complexidade do caso. O orçamento definitivo é entregue após a avaliação inicial.",
      columnas: ["Tratamento", "Investimento USD / unidade", "Duração estimada", "Sessões"],
      filas: [
        ["Facetas de cerâmica", "USD 1.000 – 1.500", "10 – 20 anos", "2 – 3"],
        ["Facetas de resina composta", "USD 500", "5 – 7 anos", "1 – 2"],
        ["Lentes de contato dental", "USD 1.000 – 1.500", "10 – 15 anos", "2 – 3"],
        ["Facetas de preparo mínimo", "USD 1.000 – 1.500", "10 – 20 anos", "2 – 3"],
        ["Design digital do sorriso (completo)", "A avaliar", "Conforme material e cuidado", "3 – 4"],
      ],
      nota: "* Valores em USD. São pagos em pesos à taxa oficial do Banco Nación no dia do pagamento. A duração é orientativa e depende do cuidado e de cada caso.",
    },
    factores: {
      eyebrow: "Fatores que determinam o investimento",
      titulo: ["O que influencia o", "investimento real", " nas suas facetas?"],
      items: [
        { titulo: "Material", texto: "Uma faceta de porcelana de alto padrão não exige o mesmo investimento que uma solução em resina. A porcelana oferece melhor estabilidade de cor e costuma durar mais." },
        { titulo: "Número de unidades", texto: "Corrigir 2 dentes não é o mesmo que desenhar um sorriso completo de 8 a 12 unidades. Quanto maior a quantidade, mais o valor unitário pode se ajustar." },
        { titulo: "Complexidade do caso", texto: "Há casos que exigem design digital, mockup, ajuste de mordida ou combinação com outros tratamentos, como clareamento ou implantes." },
      ],
    },
    materiales: {
      titulo: ["Porcelana vs Resina:", "qual é melhor para você?"],
      recomendado: "Recomendado",
      porPieza: "/ unidade",
      porcelana: {
        nombre: "Porcelana", plazo: "Longo Prazo", monto: "USD 1.000 – 1.500",
        items: ["Estética superior e translucidez natural", "Muito boa estabilidade de cor", "Maior durabilidade estimada (10 a 20 anos)", "Alta resistência à fratura e ao desgaste", "Manutenção mínima no consultório", "Maior investimento inicial com maior vida útil estimada"],
        link: "Ver comparação detalhada",
      },
      resina: {
        nombre: "Resina Composta", plazo: "Curto Prazo", monto: "USD 500",
        items: ["Investimento inicial mais acessível", "Resolução rápida em 1 a 2 sessões", "Ideal para pequenas correções estéticas", "Pode ser reparada diretamente no consultório", "Vida útil estimada de 5 a 7 anos", "Exige polimento e manutenção periódicos"],
        link: "Comparar opções de material",
      },
    },
    calculadora: {
      eyebrow: "Simule seu plano de pagamento",
      titulo: ["Calculadora de", "financiamento"],
      texto: "Taxa anual fixa de 18% (1,5% ao mês). Valores em USD, pagos em pesos à taxa de câmbio oficial do dia.",
    },
    porQue: {
      titulo: ["Por que a AM Estética Dental", "não é a mais barata", "?"],
      texto: "Porque não vendemos facetas. Vendemos resultados. E um resultado natural, duradouro e bem feito exige um investimento que se justifica em cada detalhe.",
      items: [
        { titulo: "Design digital 3D", texto: "Não improvisamos. Desenhamos seu sorriso na tela antes de começar. Você vê o resultado, aprova e depois executamos." },
        { titulo: "Laboratório premium", texto: "Nosso laboratório próprio confecciona as facetas sob medida, conforme o planejamento de cada caso." },
        { titulo: "Dr. Ariel Merino", texto: `${ANIOS_TRAYECTORIA} anos em estética dental, reconhecido pela Forbes Argentina. Cada caso leva sua assinatura clínica pessoal.` },
      ],
    },
    guia: {
      titulo: ["Guia completo sobre o", "investimento em facetas dentárias em Buenos Aires"],
      intro: <>Se você está avaliando o {b("investimento em facetas dentárias em Buenos Aires")}, provavelmente já notou que os valores variam muito entre clínicas. Na AM Estética Dental trabalhamos com uma referência clara: resina a USD 500 por dente e cerâmica entre USD 1.000 e 1.500 por unidade. O que explica essa diferença? E, mais importante: vale a pena investir mais?</>,
      bloques: [
        { titulo: `Que investimento exigem as facetas de porcelana em Buenos Aires em ${ANIO}?`, parrafos: [
          <>Na AM Estética Dental, as facetas de cerâmica têm um valor de {b("USD 1.000 a 1.500 por unidade")}. Essa faixa reflete o material indicado, o laboratório, a tecnologia de design digital, o planejamento clínico e a experiência do especialista.</>,
          <>Já as {b("facetas de resina composta")} exigem um investimento de {b("USD 500 por dente")}. São mais acessíveis que as de cerâmica, mas também costumam ter vida útil mais curta (estimada em 5 a 7 anos, contra 10 a 20 anos da porcelana).</>,
        ] },
        { titulo: "Que investimento exige um design completo do sorriso?", parrafos: [
          <>Um design completo do sorriso com facetas de cerâmica geralmente envolve de 8 a 12 unidades anteriores. Isso significa um investimento estimado de {b("USD 8.000 a 18.000")}, conforme o número de unidades, a complexidade do caso e o laboratório utilizado.</>,
          <>Na AM Estética Dental, cada caso é avaliado individualmente. Nem todos os pacientes precisam do mesmo número de unidades nem do mesmo tipo de faceta. A avaliação inicial nos permite definir o alcance exato e entregar um orçamento preciso.</>,
        ] },
        { titulo: "Por que o investimento varia tanto entre clínicas?", parrafos: [
          <>A diferença entre uma resina de USD 500 e uma cerâmica de USD 1.000 a 1.500 não é arbitrária. Ela vem de fatores concretos: a qualidade do material, o laboratório que fabrica as facetas, a experiência do profissional, a tecnologia utilizada e o nível de personalização do resultado.</>,
          <>Uma faceta barata pode parecer uma boa ideia no início, mas, se não se adapta bem, muda de cor em dois anos ou fratura, o investimento real acaba sendo maior que o de uma faceta premium bem feita desde o começo.</>,
        ] },
        { titulo: "É possível financiar o tratamento?", parrafos: [
          <>Sim. Na AM Estética Dental oferecemos {b("financiamento próprio com taxa anual fixa de 18%")} (1,5% ao mês). Você pode pagar uma entrada de 30% ou 50% e financiar o saldo em 3, 6 ou 12 parcelas. Os valores em USD são pagos em pesos à taxa oficial do Banco Nación no dia do pagamento, o que permite planejar sem a volatilidade do dólar paralelo (&quot;blue&quot;).</>,
        ] },
        { titulo: "Uma clínica com pacientes de três continentes", parrafos: [
          <>A AM Estética Dental não é um consultório de bairro que também recebe estrangeiros. É uma clínica que trabalha habitualmente com pacientes da {b("América Latina, dos Estados Unidos e da Europa")} e que documenta esses casos publicamente: desde uma paciente de Milão que viajou para um design do sorriso até reabilitações completas resolvidas em menos de um mês.</>,
          <>Essa projeção também é estrutural. A clínica está construindo sua {uy("segunda unidade em Montevidéu")}, e o trabalho do Dr. Merino tem cobertura editorial na Forbes Argentina, no La Nación e no Ámbito. Não é uma clínica que atende turismo odontológico: é uma clínica internacional com sede em Buenos Aires.</>,
          <>A razão pela qual um paciente cruza uma fronteira para se tratar aqui não é pagar menos, e não queremos que seja. É o {b("laboratório próprio")}: o técnico vê o caso, participa da prova e ajusta na hora. Isso concentra em poucos dias o que, com um laboratório externo, se estende por semanas. Quem viaja não está querendo gastar menos — está comprando tempo.</>,
        ] },
        { titulo: "Você mora no Uruguai?", parrafos: [
          <>A AM Estética Dental está construindo sua {uy("sede própria na região de Carrasco, Montevidéu")}, com a mesma equipe, o mesmo método e laboratório próprio. Se você mora no Uruguai, pode acompanhar o andamento da obra e deixar seus dados para receber a data de abertura e as informações de agenda antes de todos.</>,
        ] },
      ],
    },
    cta: { titulo: "Financiamento claro, sem letras miúdas.", texto: "Entrada de 50% e saldo financiado com taxa anual fixa de 18%.", boton: "Consultar meu caso →" },
    faq: {
      eyebrow: "Perguntas frequentes",
      titulo: ["Tudo sobre o", "investimento em facetas"],
      items: [
        { pregunta: "Que investimento exigem as facetas dentárias em Buenos Aires?", respuesta: "Na AM Estética Dental, as facetas de cerâmica têm um valor de USD 1.000 a 1.500 por unidade e as de resina composta, USD 500 por dente. Trabalhamos com valores em USD e oferecemos financiamento próprio com taxa fixa de 18% ao ano. O investimento final depende do número de unidades e da complexidade clínica do caso." },
        { pregunta: "O que altera mais o investimento: porcelana ou resina?", respuesta: "A cerâmica exige um investimento maior porque oferece melhor estabilidade de cor, maior duração estimada (10 a 20 anos) e uma estética mais refinada. A resina custa USD 500 por dente e pode ser ideal para certos casos, mas sua vida útil estimada é de 5 a 7 anos e exige mais manutenção." },
        { pregunta: "Cobra-se por unidade ou por tratamento completo?", respuesta: "Depende do caso. Em alguns pacientes trabalha-se por número de unidades; em outros planeja-se um resultado completo, em que o importante não é apenas quantas unidades são feitas, mas a harmonia final e o design integral. Na avaliação inicial definimos o alcance exato." },
        { pregunta: "Vocês oferecem financiamento?", respuesta: "Sim. Trabalhamos com financiamento próprio e taxa anual fixa de 18% (1,5% ao mês) sobre o saldo financiado. Você pode simular seu plano com 30% ou 50% de entrada e ver como ficariam as parcelas em 3, 6 ou 12 meses. Os valores em USD são pagos em pesos à taxa oficial do Banco Nación no dia do pagamento." },
        { pregunta: "Como funciona a primeira consulta?", respuesta: "Na primeira consulta avaliamos seu caso em profundidade, explicamos as opções de tratamento e entregamos um orçamento detalhado. É o ponto de partida para entender exatamente o que você precisa e que resultado pode esperar. Agende sua avaliação inicial pelo WhatsApp." },
        { pregunta: "Quanto dura uma faceta de porcelana?", respuesta: "As facetas de porcelana de alta qualidade costumam durar de 10 a 20 anos com o cuidado adequado, conforme cada caso. As de resina têm vida útil estimada de 5 a 7 anos. Na consulta orientamos sobre qual material se adapta melhor ao seu caso e ao seu orçamento." },
        { pregunta: "Os valores em USD são pagos em dólares ou em pesos?", respuesta: "Os valores em USD são pagos em pesos argentinos à taxa oficial do Banco Nación no dia do pagamento. Isso permite planejar seu tratamento sem a volatilidade do dólar paralelo (\"blue\")." },
      ],
    },
  },

  ru: {
    waLink: "https://api.whatsapp.com/send?phone=5491170219298&text=Здравствуйте!%20Хочу%20узнать%20инвестицию%20для%20моего%20случая.",
    breadcrumbs: ["Главная", "Инвестиция в виниры"],
    servicio: {
      nombre: "Керамические зубные виниры",
      descripcion: "Эстетичные керамические виниры в Пуэрто-Мадеро, Буэнос-Айрес. Цифровой дизайн улыбки, материалы премиум-класса и собственная рассрочка.",
      tipo: "Зубные виниры и дизайн улыбки",
      zona: "Буэнос-Айрес, Аргентина",
    },
    hero: {
      eyebrow: `AM Estética Dental · Пуэрто-Мадеро · Буэнос-Айрес · Гид ${ANIO}`,
      titulo: ["Инвестиция в зубные виниры", "в Буэнос-Айресе"],
      texto: "Если вы оцениваете инвестицию, важнее всего не пустая цифра, а понимание того, какой материал вам подходит, сколько единиц нужно и какой результат вы хотите получить.",
      cta: "Запросить ориентировочный расчёт →",
      volver: "← О лечении винирами",
      alt: "Дизайн улыбки с керамическими винирами до и после — реальный случай AM Estética Dental, доктор Ариэль Мерино, Пуэрто-Мадеро",
      etiqueta: "Реальный случай · Керамические виниры",
    },
    tabla: {
      eyebrow: `Ориентировочные суммы за единицу · Обновлено в ${ANIO}`,
      titulo: ["Таблица инвестиций в", "зубные виниры"],
      texto: "Суммы ориентировочные и могут меняться в зависимости от сложности случая. Окончательный расчёт выдаётся после первичного обследования.",
      columnas: ["Лечение", "Инвестиция USD / единица", "Ориентировочный срок службы", "Сеансы"],
      filas: [
        ["Керамические виниры", "USD 1 000 – 1 500", "10 – 20 лет", "2 – 3"],
        ["Композитные виниры", "USD 500", "5 – 7 лет", "1 – 2"],
        ["Люминиры («зубные линзы»)", "USD 1 000 – 1 500", "10 – 15 лет", "2 – 3"],
        ["Виниры с минимальной подготовкой", "USD 1 000 – 1 500", "10 – 20 лет", "2 – 3"],
        ["Цифровой дизайн улыбки (полный)", "Оценивается индивидуально", "Зависит от материала и ухода", "3 – 4"],
      ],
      nota: "* Суммы в USD. Оплачиваются в песо по официальному курсу Banco Nación на день платежа. Срок службы ориентировочный и зависит от ухода и конкретного случая.",
    },
    factores: {
      eyebrow: "Что определяет инвестицию",
      titulo: ["Что влияет на", "реальную инвестицию", " в ваши виниры?"],
      items: [
        { titulo: "Материал", texto: "Керамический винир высокого класса и композитное решение требуют разной инвестиции. Керамика лучше сохраняет цвет и обычно служит дольше." },
        { titulo: "Количество единиц", texto: "Исправить 2 зуба — не то же самое, что создать полную улыбку из 8–12 единиц. Чем больше единиц, тем больше может корректироваться сумма за единицу." },
        { titulo: "Сложность случая", texto: "Некоторым случаям нужны цифровой дизайн, mock-up, коррекция прикуса или сочетание с другим лечением, например отбеливанием или имплантами." },
      ],
    },
    materiales: {
      titulo: ["Керамика или композит:", "что вам подходит?"],
      recomendado: "Советуем",
      porPieza: "/ единица",
      porcelana: {
        nombre: "Керамика", plazo: "Надолго", monto: "USD 1 000 – 1 500",
        items: ["Высокая эстетика и естественная полупрозрачность", "Очень хорошая стабильность цвета", "Больший ориентировочный срок службы (10–20 лет)", "Высокая устойчивость к сколам и стиранию", "Минимальный уход в клинике", "Более высокая начальная инвестиция и больший ориентировочный срок службы"],
        link: "Подробное сравнение",
      },
      resina: {
        nombre: "Композит", plazo: "На короткий срок", monto: "USD 500",
        items: ["Более доступная начальная инвестиция", "Быстрое решение за 1–2 сеанса", "Подходит для небольших эстетических исправлений", "Ремонтируется прямо в кабинете", "Ориентировочный срок службы 5–7 лет", "Требует регулярной полировки и ухода"],
        link: "Сравнить материалы",
      },
    },
    calculadora: {
      eyebrow: "Рассчитайте план оплаты",
      titulo: ["Калькулятор", "рассрочки"],
      texto: "Фиксированная годовая ставка 18% (1,5% в месяц). Суммы в USD оплачиваются в песо по официальному курсу на день платежа.",
    },
    porQue: {
      titulo: ["Почему AM Estética Dental —", "не самый дешёвый вариант", "?"],
      texto: "Потому что мы продаём не виниры, а результат. Естественный, долговечный и качественный результат требует инвестиции, оправданной в каждой детали.",
      items: [
        { titulo: "Цифровой 3D-дизайн", texto: "Мы не импровизируем. До начала лечения мы проектируем вашу улыбку на экране. Вы видите результат, одобряете его, и только потом мы его воплощаем." },
        { titulo: "Лаборатория премиум-класса", texto: "В нашей лаборатории изготавливают виниры на заказ по индивидуальному плану лечения." },
        { titulo: "Доктор Ариэль Мерино", texto: `${ANIOS_TRAYECTORIA} лет в эстетической стоматологии, признание Forbes Argentina. Каждый случай он ведёт лично.` },
      ],
    },
    guia: {
      titulo: ["Полный гид:", "инвестиция в зубные виниры в Буэнос-Айресе"],
      intro: <>Если вы изучаете {b("инвестицию в зубные виниры в Буэнос-Айресе")}, вы, вероятно, заметили, что суммы в клиниках сильно различаются. В AM Estética Dental есть чёткий ориентир: композит — USD 500 за зуб, керамика — от USD 1 000 до 1 500 за единицу. Чем объясняется разница? И главное: стоит ли вкладывать больше?</>,
      bloques: [
        { titulo: `Какой инвестиции требуют керамические виниры в Буэнос-Айресе в ${ANIO} году?`, parrafos: [
          <>В AM Estética Dental керамические виниры — это {b("USD 1 000 – 1 500 за единицу")}. Этот диапазон отражает материал, лабораторию, технологию цифрового дизайна, клиническое планирование и опыт специалиста.</>,
          <>{b("Композитные виниры")} требуют инвестиции в {b("USD 500 за зуб")}. Они доступнее керамических, но обычно служат меньше (ориентировочно 5–7 лет против 10–20 лет у керамики).</>,
        ] },
        { titulo: "Какой инвестиции требует полный дизайн улыбки?", parrafos: [
          <>Полный дизайн улыбки с керамическими винирами обычно включает 8–12 передних единиц. Это ориентировочная инвестиция {b("USD 8 000 – 18 000")} в зависимости от количества единиц, сложности случая и лаборатории.</>,
          <>В AM Estética Dental каждый случай оценивается индивидуально. Не всем нужно одинаковое количество единиц и один и тот же тип виниров. Первичное обследование позволяет точно определить объём и дать точный расчёт.</>,
        ] },
        { titulo: "Почему инвестиция в разных клиниках так различается?", parrafos: [
          <>Разница между композитом за USD 500 и керамикой за USD 1 000 – 1 500 не случайна. Она определяется конкретными факторами: качеством материала, лабораторией, опытом врача, технологиями и степенью индивидуализации результата.</>,
          <>Дешёвый винир сначала может казаться хорошей идеей, но если он плохо прилегает, за два года меняет цвет или ломается, реальная инвестиция оказывается выше, чем в качественный винир премиум-класса, сделанный с самого начала.</>,
        ] },
        { titulo: "Можно ли оплатить лечение в рассрочку?", parrafos: [
          <>Да. В AM Estética Dental действует {b("собственная рассрочка с фиксированной годовой ставкой 18%")} (1,5% в месяц). Вы вносите 30% или 50% и выплачиваете остаток за 3, 6 или 12 платежей. Суммы в USD оплачиваются в песо по официальному курсу Banco Nación на день платежа, что позволяет планировать без колебаний «синего» (неофициального) курса доллара.</>,
        ] },
        { titulo: "Клиника с пациентами с трёх континентов", parrafos: [
          <>AM Estética Dental — не районный кабинет, куда заодно заходят иностранцы. Это клиника, которая постоянно работает с пациентами из {b("Латинской Америки, США и Европы")} и открыто документирует эти случаи: от пациентки из Милана, приехавшей ради дизайна улыбки, до полных реабилитаций менее чем за месяц.</>,
          <>Этот масштаб отражён и в структуре. Клиника строит {uy("второй филиал в Монтевидео")}, а о работе доктора Мерино писали Forbes Argentina, La Nación и Ámbito. Это не клиника для стоматологического туризма, а международная клиника с базой в Буэнос-Айресе.</>,
          <>Пациент пересекает границу ради лечения здесь не для того, чтобы заплатить меньше, и мы этого не хотим. Причина — {b("собственная лаборатория")}: техник видит случай, участвует в примерке и вносит правки на месте. То, что с внешней лабораторией растягивается на недели, укладывается в несколько дней. Тот, кто приезжает, не ищет экономии — он покупает время.</>,
        ] },
        { titulo: "Живёте в Уругвае?", parrafos: [
          <>AM Estética Dental строит {uy("собственную клинику в районе Карраско, Монтевидео")}, с той же командой, тем же методом и собственной лабораторией. Если вы живёте в Уругвае, следите за ходом строительства и оставьте свои данные, чтобы первыми узнать дату открытия и информацию о записи.</>,
        ] },
      ],
    },
    cta: { titulo: "Прозрачная рассрочка без мелкого шрифта.", texto: "Первый взнос 50%, остаток — под фиксированные 18% годовых.", boton: "Обсудить мой случай →" },
    faq: {
      eyebrow: "Частые вопросы",
      titulo: ["Всё об", "инвестиции в виниры"],
      items: [
        { pregunta: "Какой инвестиции требуют зубные виниры в Буэнос-Айресе?", respuesta: "В AM Estética Dental керамические виниры — USD 1 000 – 1 500 за единицу, композитные — USD 500 за зуб. Мы работаем с суммами в USD и предлагаем собственную рассрочку с фиксированной ставкой 18% годовых. Итоговая инвестиция зависит от количества единиц и клинической сложности случая." },
        { pregunta: "Что сильнее меняет инвестицию: керамика или композит?", respuesta: "Керамика требует большей инвестиции, потому что лучше сохраняет цвет, имеет больший ориентировочный срок службы (10–20 лет) и более тонкую эстетику. Композит — USD 500 за зуб и может идеально подойти в некоторых случаях, но его ориентировочный срок службы 5–7 лет и он требует большего ухода." },
        { pregunta: "Оплата за единицу или за всё лечение?", respuesta: "Зависит от случая. У одних пациентов расчёт идёт по количеству единиц; у других планируется целостный результат, где важно не только число единиц, но и итоговая гармония и общий дизайн. Точный объём мы определяем на первичном обследовании." },
        { pregunta: "Вы предлагаете рассрочку?", respuesta: "Да. Мы предлагаем собственную рассрочку с фиксированной годовой ставкой 18% (1,5% в месяц) на остаток. Вы можете рассчитать план с первым взносом 30% или 50% и увидеть платежи на 3, 6 или 12 месяцев. Суммы в USD оплачиваются в песо по официальному курсу Banco Nación на день платежа." },
        { pregunta: "Как проходит первая консультация?", respuesta: "На первой консультации мы подробно оцениваем ваш случай, объясняем варианты лечения и даём детальный расчёт. Это отправная точка, чтобы понять, что именно вам нужно и какого результата ожидать. Запишитесь на первичное обследование через WhatsApp." },
        { pregunta: "Сколько служит керамический винир?", respuesta: "Качественные керамические виниры при правильном уходе обычно служат 10–20 лет, в зависимости от случая. Ориентировочный срок службы композитных — 5–7 лет. На консультации мы подскажем, какой материал лучше подходит вашему случаю и бюджету." },
        { pregunta: "Суммы в USD оплачиваются в долларах или в песо?", respuesta: "Суммы в USD оплачиваются в аргентинских песо по официальному курсу Banco Nación на день платежа. Это позволяет планировать лечение без колебаний «синего» (неофициального) курса доллара." },
      ],
    },
  },
};
