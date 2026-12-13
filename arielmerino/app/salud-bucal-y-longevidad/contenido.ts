import {
  imagenesLongevidad as imagenes,
  type ImagenLongevidad,
} from "../../../amesteticadental/src/lib/longevidad-imagenes";
import { ENTREVISTA_RADIO_MITRE } from "../../../amesteticadental/src/lib/prensa";

export const RUTA_LONGEVIDAD = "/salud-bucal-y-longevidad";
export const FECHA_LONGEVIDAD = "2026-12-11";
export const GUIA_AM = "https://www.amesteticadental.com/salud-bucal-y-longevidad";

type Fuente = { titulo: string; href: string };
type SeccionArticulo = {
  titulo: string;
  parrafos?: string[];
  puntos?: string[];
  articulo?: string;
  imagen?: ImagenLongevidad;
};

export type ArticuloLongevidad = {
  titulo: string;
  descripcion: string;
  portada: ImagenLongevidad;
  secciones: SeccionArticulo[];
  preguntas: { pregunta: string; respuesta: string }[];
  fuentes: Fuente[];
};

const aha = {
  titulo: "American Heart Association. Declaración científica sobre periodontitis y enfermedad cardiovascular aterosclerótica (2026)",
  href: "https://doi.org/10.1161/CIR.0000000000001390",
};

const encías = {
  titulo: "National Institute of Dental and Craniofacial Research. Enfermedad de las encías",
  href: "https://www.nidcr.nih.gov/health-info/gum-disease",
};

const diabetes = {
  titulo: "National Institute of Dental and Craniofacial Research. Diabetes y salud bucal",
  href: "https://www.nidcr.nih.gov/health-info/diabetes",
};

const cochrane = {
  titulo: "Simpson y colaboradores. Tratamiento periodontal y control de la glucemia, revisión Cochrane (2022)",
  href: "https://www.cochrane.org/evidence/CD004714_does-treatment-gum-disease-help-people-diabetes-control-blood-sugar-levels",
};

const dai = {
  titulo: "Dai y colaboradores. Pérdida dental y mortalidad en una cohorte de adultos mayores (2023)",
  href: "https://doi.org/10.3389/fpubh.2023.1194054",
};

const ada = {
  titulo: "American Dental Association. Higiene bucal en casa",
  href: "https://www.ada.org/resources/ada-library/oral-health-topics/home-care",
};

const oms = {
  titulo: "Organización Mundial de la Salud. Azúcares y caries dental",
  href: "https://www.who.int/news-room/fact-sheets/detail/sugars-and-dental-caries",
};

const qi = {
  titulo: "Qi y colaboradores. Pérdida de dientes, deterioro cognitivo y demencia: metaanálisis longitudinal (2021)",
  href: "https://pubmed.ncbi.nlm.nih.gov/34579934/",
};

export const guiaLongevidad: ArticuloLongevidad = {
  titulo: "Salud bucal y longevidad",
  portada: imagenes.encias,
  descripcion:
    "A partir de la entrevista del Dr. Ariel Merino en La Nación, una guía sobre encías, dientes y salud general, con evidencia y hábitos de prevención.",
  secciones: [
    {
      titulo: "Qué señales conviene mirar",
      parrafos: [
        "Los dientes y las encías ayudan a masticar y a disfrutar de los alimentos. El sangrado al cepillarte, la retracción de encías y la movilidad de un diente merecen una evaluación, incluso si no duelen.",
        "La periodontitis afecta los tejidos que sostienen los dientes. Conviene distinguirla de la gingivitis, que se limita a las encías. Un examen odontológico permite saber qué está pasando.",
      ],
      articulo: "periodontitis-que-es-y-como-detectarla",
    },
    {
      titulo: "Encías y salud cardiovascular",
      imagen: imagenes.cardiovascular,
      parrafos: [
        "La American Heart Association documenta una asociación entre la periodontitis y la enfermedad cardiovascular aterosclerótica. La inflamación y el paso transitorio de bacterias a la sangre son mecanismos que se estudian. El tabaquismo y la diabetes también pueden influir en ambas condiciones.",
      ],
      articulo: "encias-infarto-acv",
    },
    {
      titulo: "Diabetes y encías",
      parrafos: [
        "La diabetes, en especial cuando la glucemia está elevada, se asocia con un mayor riesgo de periodontitis. Los estudios también observan una relación entre la periodontitis y el control de la glucosa. Si tenés diabetes, contale a tu odontólogo para integrar el cuidado bucal a tu seguimiento médico.",
      ],
      articulo: "diabetes-y-encias",
    },
    {
      titulo: "Dientes propios y esperanza de vida",
      imagen: imagenes.masticacion,
      parrafos: [
        "En estudios de adultos mayores, conservar más dientes naturales se asocia con una menor mortalidad. La alimentación, las enfermedades crónicas y el acceso a la atención pueden influir en esa relación. El beneficio más directo de cuidar tus dientes es conservar la capacidad de masticar.",
      ],
      articulo: "dientes-propios-esperanza-de-vida",
    },
    {
      titulo: "Pérdida de dientes y memoria",
      parrafos: [
        "Algunos estudios observan una asociación entre perder dientes y el deterioro cognitivo. Se investigan factores compartidos, como la edad, el tabaquismo y el estado de salud general.",
      ],
      articulo: "perder-dientes-y-demencia",
    },
    {
      titulo: "Rutina diaria y controles",
      imagen: imagenes.higiene,
      parrafos: [
        "Cepillate dos veces por día con pasta fluorada y limpiá entre los dientes a diario. Tu odontólogo puede ayudarte a elegir el dispositivo de limpieza y la frecuencia de los controles según tu riesgo.",
      ],
      articulo: "rutina-diaria-higiene-bucal",
    },
    {
      titulo: "Azúcar y tabaco",
      parrafos: [
        "Consumir alimentos y bebidas con azúcares libres con frecuencia favorece la caries. Fumar aumenta el riesgo de enfermedad de las encías. Los dos hábitos se pueden abordar en el control odontológico.",
      ],
      articulo: "azucar-tabaco-salud-bucal",
    },
  ],
  preguntas: [
    {
      pregunta: "¿La enfermedad de las encías causa infartos?",
      respuesta: "Se observa una asociación con la enfermedad cardiovascular. La evidencia actual sigue investigando la causalidad y el efecto del tratamiento de encías sobre los infartos.",
    },
    {
      pregunta: "¿Cuidar mis dientes puede prolongar mi vida?",
      respuesta: "La relación se observa en poblaciones. En la práctica, cuidar los dientes ayuda a mantener la masticación y a preservar la salud de la boca.",
    },
    {
      pregunta: "¿Cada cuánto conviene ir al odontólogo?",
      respuesta: "El intervalo se define según tu historia clínica, el estado de tus dientes y encías y tu riesgo individual.",
    },
  ],
  fuentes: [aha, encías, diabetes, dai, qi, ada, oms],
};

export const articulosLongevidad: Record<string, ArticuloLongevidad> = {
  "encias-infarto-acv": {
    titulo: "Encías, infarto y ACV: qué dice la evidencia",
    portada: imagenes.cardiovascular,
    descripcion:
      "Qué asociación encontraron los estudios entre periodontitis, infarto y ACV, qué está bajo investigación y cómo cuidar tus encías.",
    secciones: [
      {
        titulo: "La salud de las encías y las arterias",
        parrafos: [
          "La periodontitis es una inflamación de los tejidos que sostienen los dientes. Puede avanzar sin dolor y manifestarse con sangrado, retracción de la encía, mal aliento persistente o movilidad dental.",
          "La American Heart Association revisó la evidencia sobre periodontitis y aterosclerosis, la acumulación de placa en las arterias. Los estudios observan una asociación con eventos cardiovasculares, entre ellos el infarto y algunos tipos de accidente cerebrovascular (ACV).",
        ],
        articulo: "periodontitis-que-es-y-como-detectarla",
      },
      {
        titulo: "Qué explicaciones están bajo estudio",
        parrafos: [
          "Se investiga si el paso transitorio de bacterias a la sangre y la respuesta inflamatoria tienen un papel en la salud vascular. Ambas condiciones también comparten factores de riesgo, entre ellos fumar y tener diabetes.",
          "El efecto de tratar la periodontitis sobre eventos como el infarto o el ACV sigue bajo investigación. Cuidar las encías y sostener el seguimiento médico son dos partes de la atención.",
        ],
      },
      {
        titulo: "Cómo llevarlo a la práctica",
        imagen: imagenes.higiene,
        puntos: [
          "Cepillate con pasta fluorada y limpiá entre los dientes todos los días.",
          "Consultá al odontólogo si el sangrado se repite o notás movilidad dental.",
          "Si tenés riesgo cardiovascular, seguí el plan de control acordado con tu médico.",
        ],
        articulo: "rutina-diaria-higiene-bucal",
      },
    ],
    preguntas: [
      {
        pregunta: "¿Qué me dice el sangrado sobre mi riesgo de infarto?",
        respuesta: "El sangrado orienta sobre la salud de las encías. El riesgo cardiovascular se evalúa con tu médico y depende de varios factores, como la presión arterial y el tabaquismo.",
      },
      {
        pregunta: "¿Para qué sirve tratar la periodontitis?",
        respuesta: "El objetivo es controlar la enfermedad en la boca y proteger los tejidos que sostienen los dientes.",
      },
    ],
    fuentes: [aha, encías, ada],
  },
  "diabetes-y-encias": {
    titulo: "Diabetes y encías",
    portada: imagenes.diabetes,
    descripcion:
      "Cómo se relacionan la diabetes y la periodontitis, qué señales conviene revisar y cómo coordinar el control médico y odontológico.",
    secciones: [
      {
        titulo: "Una relación en dos direcciones",
        parrafos: [
          "Las personas con diabetes tienen mayor riesgo de enfermedad de las encías, especialmente si la glucemia permanece elevada. También se estudia cómo la inflamación periodontal puede influir en el control de la glucosa.",
          "Sangrado al cepillarte, encías hinchadas o retraídas y mal aliento persistente son motivos para hacer una evaluación odontológica.",
        ],
        articulo: "periodontitis-que-es-y-como-detectarla",
      },
      {
        titulo: "Qué encontró la revisión Cochrane",
        parrafos: [
          "En personas con diabetes y periodontitis, la revisión de ensayos encontró que el tratamiento periodontal redujo la hemoglobina glucosilada (HbA1c) en 0,43 puntos porcentuales en promedio a los tres o cuatro meses, comparado con atención habitual o sin tratamiento activo. La medida resume el control de la glucosa durante los meses previos.",
          "La cifra corresponde al promedio de los grupos estudiados. El tratamiento odontológico se suma al seguimiento y a la medicación que indique el equipo que atiende tu diabetes.",
        ],
      },
      {
        titulo: "Qué conviene hacer",
        imagen: imagenes.higiene,
        puntos: [
          "Contale al odontólogo que tenés diabetes, cómo la estás tratando y qué medicamentos tomás.",
          "Seguí el plan de control de la glucemia acordado con tu médico.",
          "Mantené la higiene diaria y acordá con tu odontólogo la frecuencia de los controles.",
        ],
        articulo: "rutina-diaria-higiene-bucal",
      },
    ],
    preguntas: [
      {
        pregunta: "¿Todas las personas con diabetes desarrollan periodontitis?",
        respuesta: "El riesgo es mayor, pero varía según el control de la diabetes, el tabaquismo, la higiene y otros factores.",
      },
      {
        pregunta: "¿Qué hago si tengo diabetes y me sangran las encías?",
        respuesta: "Pedí una evaluación odontológica y mencioná tu diagnóstico y tu tratamiento en la consulta.",
      },
    ],
    fuentes: [diabetes, cochrane, encías],
  },
  "dientes-propios-esperanza-de-vida": {
    titulo: "Dientes propios y esperanza de vida",
    portada: imagenes.masticacion,
    descripcion:
      "Qué muestran los estudios sobre cantidad de dientes naturales y mortalidad, y por qué cuidar la masticación importa en la vida diaria.",
    secciones: [
      {
        titulo: "Qué encontraron los estudios",
        imagen: imagenes.encias,
        parrafos: [
          "En una cohorte comunitaria de adultos mayores, una mayor pérdida dental se asoció con mayor mortalidad. Una revisión de estudios prospectivos también encontró una asociación con la mortalidad por todas las causas. En esa revisión, la evidencia sobre mortalidad circulatoria fue menos concluyente.",
          "La cantidad de dientes naturales puede reflejar otros factores, como las enfermedades crónicas, el acceso a atención odontológica y el tabaquismo. Esas diferencias complican la interpretación de los resultados.",
        ],
      },
      {
        titulo: "Qué cambia en la vida cotidiana",
        parrafos: [
          "Al perder dientes puede costar masticar ciertos alimentos. Vale la pena consultar si dejaste de comer algo por esa razón o si tu prótesis te incomoda. El odontólogo puede evaluar qué piezas conviene preservar y cómo recuperar la función cuando falta alguna.",
          "Detectar caries y problemas de encías durante los controles ayuda a cuidar las piezas que todavía pueden conservarse.",
        ],
        articulo: "periodontitis-que-es-y-como-detectarla",
      },
    ],
    preguntas: [
      {
        pregunta: "¿Se puede estimar cuánto voy a vivir por cuántos dientes tengo?",
        respuesta: "Los estudios describen grupos de personas. Por sí sola, la cantidad de dientes no permite hacer un pronóstico individual.",
      },
      {
        pregunta: "¿Para qué sirve reponer dientes?",
        respuesta: "Según el caso, la reposición puede mejorar la masticación y la comodidad. Las opciones se evalúan en consulta.",
      },
    ],
    fuentes: [
      dai,
      {
        titulo: "Peng y colaboradores. Pérdida dental y mortalidad, revisión sistemática (2019)",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6328868/",
      },
      encías,
    ],
  },
  "rutina-diaria-higiene-bucal": {
    titulo: "Rutina diaria de higiene bucal",
    portada: imagenes.higiene,
    descripcion:
      "Una guía práctica de cepillado con flúor, limpieza entre dientes y controles odontológicos.",
    secciones: [
      {
        titulo: "Cepillado dos veces al día",
        puntos: [
          "Usá un cepillo de cerdas suaves y pasta dental con flúor.",
          "Cepillá durante unos dos minutos. Pasá por las caras externas, internas y de masticación.",
          "Usá una presión suave cerca de la línea de la encía.",
        ],
      },
      {
        titulo: "Limpieza entre los dientes",
        parrafos: [
          "Limpiá entre los dientes una vez al día. El hilo dental, el cepillo interdental y otros dispositivos cubren espacios a los que el cepillo común llega con dificultad. La mejor opción depende del espacio y de si tenés prótesis, implantes o aparatos.",
          "Si el cepillo interdental entra con dificultad, evitá forzarlo. Tu odontólogo puede mostrarte el tamaño y la técnica adecuados.",
        ],
      },
      {
        titulo: "Cuándo conviene revisar la rutina",
        imagen: imagenes.sala,
        parrafos: [
          "Si notás sangrado repetido, encías inflamadas o molestias al limpiar, pedí una revisión. El sarro endurecido exige una limpieza profesional. En consulta también se define la frecuencia de los controles.",
        ],
        articulo: "periodontitis-que-es-y-como-detectarla",
      },
      {
        titulo: "Qué señales conviene consultar antes de que aparezca el dolor",
        parrafos: [
          "Si la sensibilidad al frío o al calor se repite, aparece una mancha nueva o notás que un diente cambia de color o se ve más gastado, pedí una revisión. El odontólogo puede identificar la causa y recomendarte cómo seguir.",
          "Comentá también si al despertar sentís la mandíbula cansada o dolorida, o si alguien te escucha rechinar los dientes al dormir. Son datos que ayudan a evaluar si estás apretando o rechinando los dientes.",
        ],
      },
    ],
    preguntas: [
      {
        pregunta: "¿Cuánto tiene que durar el cepillado?",
        respuesta: "La American Dental Association recomienda dos minutos, dos veces al día, con pasta fluorada.",
      },
      {
        pregunta: "¿Qué papel tiene el enjuague bucal?",
        respuesta: "Puede complementar la rutina según el producto y la indicación del odontólogo. Conservá el cepillado y la limpieza entre los dientes.",
      },
    ],
    fuentes: [
      ada,
      encías,
      {
        titulo: "American Dental Association. Sensibilidad dental",
        href: "https://www.mouthhealthy.org/all-topics-a-z/sensitive-teeth/",
      },
      {
        titulo: "Radio Mitre. Entrevista al Dr. Ariel Merino sobre higiene bucal (12 de diciembre de 2026)",
        href: ENTREVISTA_RADIO_MITRE.href,
      },
    ],
  },
  "azucar-tabaco-salud-bucal": {
    titulo: "Azúcar, tabaco y salud bucal",
    portada: imagenes.bebidas,
    descripcion:
      "Cómo el azúcar favorece la caries y el tabaco aumenta el riesgo de enfermedad de las encías. Hábitos que podés revisar en tu próximo control.",
    secciones: [
      {
        titulo: "El azúcar y la caries",
        parrafos: [
          "Las bacterias de la placa dental transforman los azúcares en ácidos. Cuando la exposición se repite, los ácidos favorecen la pérdida de minerales del esmalte y la aparición de caries.",
          "Revisá cuántas veces al día tomás bebidas azucaradas o comés dulces. Elegir agua y reducir los azúcares libres, especialmente entre comidas, ayuda a limitar esas exposiciones.",
        ],
      },
      {
        titulo: "El tabaco y las encías",
        parrafos: [
          "Fumar es un factor de riesgo importante para la periodontitis. También puede dificultar el tratamiento de la enfermedad de las encías. Si fumás, contalo en el control odontológico. Tu equipo de salud puede orientarte para dejarlo.",
        ],
        articulo: "periodontitis-que-es-y-como-detectarla",
      },
      {
        titulo: "Dos hábitos para acompañar el cambio",
        imagen: imagenes.higiene,
        puntos: [
          "Cepillarte con pasta fluorada y limpiar entre los dientes todos los días.",
          "Acordar controles odontológicos según el estado de tu boca y tu riesgo de caries o enfermedad de las encías.",
        ],
        articulo: "rutina-diaria-higiene-bucal",
      },
    ],
    preguntas: [
      {
        pregunta: "¿Importa cuántas veces al día consumo azúcar?",
        respuesta: "Sí. Tanto la cantidad como la frecuencia de exposición a azúcares libres son relevantes para la caries.",
      },
      {
        pregunta: "¿Por qué conviene contar que fumo en el control?",
        respuesta: "Es un dato que ayuda a evaluar el riesgo periodontal y a planificar el seguimiento de las encías.",
      },
    ],
    fuentes: [oms, encías, ada],
  },
  "perder-dientes-y-demencia": {
    titulo: "Pérdida de dientes y deterioro cognitivo",
    portada: imagenes.memoria,
    descripcion:
      "Qué sabemos sobre la asociación entre perder dientes y el deterioro cognitivo, y cuáles son los límites de la evidencia.",
    secciones: [
      {
        titulo: "Qué se observó",
        parrafos: [
          "Un análisis de estudios longitudinales encontró que las personas con mayor pérdida dental presentaban un riesgo mayor de deterioro cognitivo y demencia. Las estimaciones variaron entre las poblaciones estudiadas.",
          "El tipo de estudios permite observar una asociación. Para saber si hay causalidad, también importa la influencia de la edad, la diabetes, el tabaquismo y las diferencias en acceso a la atención.",
        ],
      },
      {
        titulo: "Por qué se sigue investigando",
        parrafos: [
          "Hay varias explicaciones posibles. La pérdida dental puede dificultar la masticación y cambiar la alimentación. A la vez, un deterioro cognitivo que recién empieza puede hacer más difícil sostener hábitos de higiene y controles. El estado de salud general también puede afectar a ambos.",
        ],
      },
      {
        titulo: "Qué podés hacer",
        imagen: imagenes.masticacion,
        puntos: [
          "Consultá al odontólogo si te cuesta masticar o si tu prótesis te molesta.",
          "Sostené una rutina de cuidado de dientes y encías.",
          "Si notás cambios de memoria o concentración, hablalo con tu médico.",
        ],
        articulo: "dientes-propios-esperanza-de-vida",
      },
    ],
    preguntas: [
      {
        pregunta: "¿Reponer dientes previene la demencia?",
        respuesta: "El efecto sobre la prevención de demencia no está establecido. La reposición se decide por sus beneficios bucales, como mejorar la masticación y la comodidad.",
      },
    ],
    fuentes: [
      qi,
      {
        titulo: "Fang y colaboradores. Pérdida de dientes y demencia, revisión de estudios observacionales (2018)",
        href: "https://pubmed.ncbi.nlm.nih.gov/30342524/",
      },
    ],
  },
  "periodontitis-que-es-y-como-detectarla": {
    titulo: "Periodontitis: qué es y cómo detectarla",
    portada: imagenes.encias,
    descripcion:
      "Cómo se manifiesta la periodontitis, en qué se diferencia de la gingivitis y qué revisa el odontólogo en el examen.",
    secciones: [
      {
        titulo: "Qué es la periodontitis",
        parrafos: [
          "Es una enfermedad inflamatoria relacionada con la placa bacteriana. Afecta los tejidos que sostienen el diente y puede causar pérdida de hueso. La gingivitis, en cambio, es inflamación limitada a las encías.",
        ],
      },
      {
        titulo: "Señales para una consulta",
        puntos: [
          "Sangrado frecuente al cepillarte o al limpiar entre los dientes.",
          "Encías enrojecidas, hinchadas o retraídas.",
          "Mal aliento persistente, dientes que se mueven o molestias al masticar.",
        ],
        parrafos: ["La enfermedad puede avanzar con poco dolor. Vale la pena que tu odontólogo revise estos cambios."],
      },
      {
        titulo: "Cómo se detecta",
        parrafos: [
          "El odontólogo evalúa las encías y puede medir los espacios alrededor de los dientes con una sonda. Las radiografías, cuando están indicadas, ayudan a evaluar el hueso. La historia clínica aporta contexto, en particular si fumás o tenés diabetes.",
        ],
      },
      {
        titulo: "Cómo cuidar las encías",
        imagen: imagenes.higiene,
        parrafos: [
          "Cepillate con pasta fluorada, limpiá entre los dientes y acordá la frecuencia de los controles según tu caso. Si tenés señales de enfermedad, consultá a tu odontólogo o periodoncista de confianza.",
        ],
        articulo: "rutina-diaria-higiene-bucal",
      },
    ],
    preguntas: [
      {
        pregunta: "¿El sangrado confirma que tengo periodontitis?",
        respuesta: "El sangrado puede indicar inflamación. El diagnóstico requiere un examen odontológico.",
      },
      {
        pregunta: "¿El tabaco o la diabetes cambian el riesgo?",
        respuesta: "Sí. Fumar y tener diabetes son factores que el odontólogo considera al evaluar las encías y definir el seguimiento.",
      },
    ],
    fuentes: [
      encías,
      ada,
      {
        titulo: "Caton y colaboradores. Clasificación de enfermedades periodontales y periimplantarias (2018)",
        href: "https://pubmed.ncbi.nlm.nih.gov/29926489/",
      },
    ],
  },
};
