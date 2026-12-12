import { localizedPath, type SiteLocale } from "@/lib/i18n-routes";
import Image from "next/image";
import Link from "next/link";
import TratamientosChips from "./TratamientosChips";

const tratamientos = [
    {
        id: "01",
        nombre: "Diseño de Sonrisa Digital",
        tagline: "Tu resultado antes de empezar",
        descripcion: "Diseñamos tu nueva sonrisa en 3D antes de tocar un solo diente. Ves el resultado, lo aprobás, y después lo ejecutamos con precisión milimétrica. Sin sorpresas. Sin fe ciega.",
        impacto: "El tratamiento más transformador que existe. Una sola consulta puede cambiar cómo te ves al espejo para siempre.",
        href: "/diseno-de-sonrisa",
        destacado: true,
        imagen: {
            src: "https://res.cloudinary.com/drctvgyqd/image/upload/v1790147362/tratamientos/diseno-de-sonrisa-digital-am-estetica-dental-puerto-madero.png",
            alt: "Diseño de sonrisa digital en 3D — AM Estética Dental, Puerto Madero, Buenos Aires",
        },
    },
    {
        id: "02",
        nombre: "Carillas Dentales",
        tagline: "Porcelana y resina de ultra definición",
        descripcion: "Carillas de porcelana mínimamente invasivas y lentes de contacto dental que corrigen color, forma y tamaño en pocas sesiones. Máxima durabilidad, mínimo desgaste. El tratamiento favorito de quienes quieren resultados inmediatos y permanentes.",
        impacto: "El 80% de nuestros pacientes eligen carillas. El 100% dice que cambió su vida.",
        href: "/carillas-dentales",
        destacado: false,
        imagen: {
            src: "https://res.cloudinary.com/drctvgyqd/image/upload/v1790147364/tratamientos/carillas-dentales-porcelana-am-estetica-dental-puerto-madero.png",
            alt: "Carillas dentales de porcelana de ultra definición — AM Estética Dental, Puerto Madero",
        },
    },
    {
        id: "03",
        nombre: "Carillas de Resina Impresas 3D",
        tagline: "Lo más nuevo: ultrafinas, de 0,1 a 0,2 mm",
        descripcion: "Resina de alta performance impresa en 3D a partir de tu diseño digital de sonrisa. Al ser tan finas, el tratamiento es hasta un 60% más conservador con el esmalte, se ven más naturales y son más resistentes que la resina hecha a mano. Ultra rápido: porque tu tiempo vale, tu nueva sonrisa está lista en solo una semana.",
        impacto: "Más de 30 casos y más de dos años trabajando con resina impresa: la técnica que elige quien quiere lo más nuevo.",
        href: "/carillas-de-resina-impresas-3d",
        destacado: false,
        // Animación de impresión 3D (Magnific + barrido propio) en el detalle; la
        // imagen es el cuadro final y sirve de miniatura y de póster del video.
        video: "https://res.cloudinary.com/drctvgyqd/video/upload/q_auto,vc_auto/tratamientos/carillas-resina-impresas-3d-impresion-am-estetica-dental.mp4",
        imagen: {
            src: "https://res.cloudinary.com/drctvgyqd/image/upload/v1791845553/tratamientos/carillas-resina-impresas-3d-am-estetica-dental-puerto-madero.jpg",
            alt: "Carillas de resina impresas en 3D, ultrafinas — AM Estética Dental, Puerto Madero",
        },
    },
    {
        id: "04",
        nombre: "Blanqueamiento Ambulatorio",
        tagline: "Cubetas a medida, resultado parejo en 7 a 10 días",
        descripcion: "Nada de luces ni sesiones exprés en el sillón. Diseñamos cubetas a medida para tu maxilar superior e inferior; vos aplicás el gel en casa, la mayoría de las veces mientras dormís, durante 7 a 10 días. Sin dieta blanca, con mucho menos riesgo de sensibilidad.",
        impacto: "Es como tener a alguien limpiando tu casa 24/7 durante una semana, en vez de una limpieza de 20 minutos. El resultado se nota.",
        href: "/blanqueamiento-dental-precio-buenos-aires",
        destacado: false,
        imagen: {
            src: "https://res.cloudinary.com/drctvgyqd/image/upload/v1790470756/tratamientos/cubetas-superior-inferior-jeringas-blanqueamiento-ambulatorio-editorial-dr-ariel-merino-am-estetica-dental-buenos-aires.jpg",
            alt: "Cubetas de blanqueamiento ambulatorio a medida, superior e inferior, y jeringas de gel — AM Estética Dental, Puerto Madero",
        },
    },
    {
        id: "05",
        nombre: "AM Aligners",
        tagline: "Ortodoncia sin brackets, sin molestias",
        descripcion: "Alineadores invisibles con planificación digital 100%. Usás los alineadores transparentes a tu ritmo, y cada etapa está calculada para mover tus dientes con precisión de fracción de milímetro.",
        impacto: "Efectivos para todas las edades. Nadie va a saber que los llevás.",
        href: "/alineadores-invisibles",
        destacado: false,
        imagen: {
            src: "https://res.cloudinary.com/drctvgyqd/image/upload/v1790147368/tratamientos/am-aligners-alineadores-invisibles-puerto-madero-buenos-aires.png",
            alt: "AM Aligners, alineadores invisibles — AM Estética Dental, Puerto Madero, Buenos Aires",
        },
    },
    {
        id: "06",
        nombre: "Alineadores Impresos en 3D",
        tagline: "Lo más nuevo: prácticamente sin ataches",
        descripcion: "Alineadores invisibles impresos directamente en 3D con resina de memoria de forma: vuelven a su forma programada y siguen empujando de manera constante, así que en la gran mayoría de los casos casi no hacen falta ataches. Combinados con láser en cada control, el tratamiento puede durar hasta un 30–40% menos. Sabemos que lo más valioso que tenés es tu tiempo.",
        impacto: "Probablemente el protocolo de alineadores más rápido de Argentina. Somos de las primeras clínicas del país en incorporarlo.",
        href: "/alineadores-invisibles-impresos-3d",
        destacado: false,
        video: "https://res.cloudinary.com/drctvgyqd/video/upload/q_auto,vc_auto/alineadores/alineadores-invisibles-impresos-3d-impresion-am.mp4",
        imagen: {
            src: "https://res.cloudinary.com/drctvgyqd/image/upload/v1791888812/alineadores/alineadores-invisibles-impresos-3d-am-estetica-dental.jpg",
            alt: "Alineadores invisibles impresos en 3D con memoria de forma — AM Estética Dental, Puerto Madero",
        },
    },
    {
        id: "07",
        nombre: "Implantes Dentales",
        tagline: "El diente que no sabés que es artificial",
        descripcion: "Reemplazamos dientes perdidos con implantes que se integran a tu hueso. El resultado es indistinguible de un diente natural — en función y en estética.",
        impacto: "Solución permanente. Máxima estabilidad. Sin comprometer los dientes vecinos.",
        href: "/implantes-dentales-buenos-aires",
        destacado: false,
        imagen: {
            src: "https://res.cloudinary.com/drctvgyqd/image/upload/v1790147370/tratamientos/implantes-dentales-am-estetica-dental-puerto-madero.png",
            alt: "Implante dental de titanio con corona de porcelana — AM Estética Dental, Puerto Madero",
        },
    },
    {
        id: "08",
        nombre: "Armonización Orofacial",
        tagline: "Más allá de los dientes",
        descripcion: "Trabajamos el contorno de los labios y el marco facial para que tu sonrisa y tu cara cuenten la misma historia. No invasivo. Resultados que sorprenden.",
        impacto: "Complementa cualquier tratamiento dental con una dimensión estética que transforma la percepción total del rostro.",
        href: null,
        destacado: false,
        imagen: {
            src: "https://res.cloudinary.com/drctvgyqd/image/upload/v1790147371/tratamientos/armonizacion-orofacial-am-estetica-dental-puerto-madero.png",
            alt: "Armonización orofacial, contorno de labios y rostro — AM Estética Dental, Puerto Madero",
        },
    },
    {
        id: "09",
        nombre: "Estética Gingival",
        tagline: "La sonrisa gingival tiene solución",
        descripcion: "Si tu encía tapa demasiado tu diente o está despareja, existe un procedimiento de contorno gingival que equilibra las proporciones en una sola sesión.",
        impacto: "Cambia la proporción completa de tu sonrisa. Pocas personas saben que esto existe.",
        href: null,
        destacado: false,
        imagen: {
            src: "https://res.cloudinary.com/drctvgyqd/image/upload/v1790147372/tratamientos/estetica-gingival-am-estetica-dental-puerto-madero.png",
            alt: "Estética gingival, contorno de encías — AM Estética Dental, Puerto Madero",
        },
    },
    {
        id: "10",
        nombre: "Prótesis Estéticas",
        tagline: "Rehabilitación de alta gama",
        descripcion: "Coronas y prótesis diseñadas a medida con materiales de última generación. Restauramos la función y la belleza de forma simultánea, sin comprometer ninguna de las dos.",
        impacto: "Para casos complejos que merecen una solución a la altura.",
        href: "/coronas-y-fundas-dentales",
        destacado: false,
        imagen: {
            src: "https://res.cloudinary.com/drctvgyqd/image/upload/v1790147374/tratamientos/protesis-esteticas-coronas-fundas-am-estetica-dental-puerto-madero.png",
            alt: "Prótesis estéticas, coronas y puentes dentales — AM Estética Dental, Puerto Madero",
        },
    },
] as const;

const quickLinks = [
    { label: "Inversión en carillas", tone: "Para quien busca: cuánto cuesta", href: "/precio-carillas-dentales-buenos-aires" },
    { label: "Carillas vs Alineadores", tone: "Para quien compara: qué me conviene", href: "/carillas-vs-alineadores" },
    { label: "Porcelana vs Resina", tone: "Para quien elige material", href: "/carillas-de-porcelana-vs-resina" },
    { label: "Carillas impresas 3D", tone: "Para quien quiere lo más nuevo", href: "/carillas-de-resina-impresas-3d" },
    { label: "Alineadores impresos en 3D", tone: "Para quien quiere el tratamiento más rápido", href: "/alineadores-invisibles-impresos-3d" },
    // Dos entradas de bruxismo a propósito, porque son dos momentos distintos del
    // mismo problema: frenarlo antes de que rompa, o reconstruir lo ya roto. Quien
    // busca "botox para bruxismo" no quiere carillas, y al revés.
    { label: "Bruxismo: Botox + placa", tone: "Para quien quiere frenarlo", href: "/bruxismo-botox-placa-precio-buenos-aires" },
    { label: "Bruxismo + Desgaste", tone: "Para quien ya tiene daño dental", href: "/bruxismo-desgaste-dental-carillas-ceramicas" },
    { label: "Implantes Buenos Aires", tone: "Para quien perdió dientes", href: "/implantes-dentales-buenos-aires" },
    { label: "Diseño de Sonrisa", tone: "Para quien quiere transformarse", href: "/diseno-de-sonrisa-precio-buenos-aires" },
];


type TreatmentCopy = { nombre: string; tagline: string; descripcion: string; alt: string };

const TREATMENT_COPY: Record<Exclude<SiteLocale, "es">, Record<(typeof tratamientos)[number]["id"], TreatmentCopy>> = {
    en: {
        "01": { nombre: "Digital Smile Design", tagline: "See your result before we start", descripcion: "We design your new smile in 3D before touching a single tooth. You see the result, you approve it, and only then do we execute it with millimetric precision. No surprises. No blind faith.", alt: "Digital 3D smile design — AM Estética Dental, Puerto Madero, Buenos Aires" },
        "02": { nombre: "Porcelain Veneers", tagline: "Ultra-definition porcelain and composite", descripcion: "Minimally invasive porcelain veneers and ultra-thin veneers that correct color, shape and size in just a few sessions. Maximum durability with the least possible tooth preparation. The favourite of patients who want immediate, permanent results.", alt: "Ultra-definition porcelain veneers — AM Estética Dental, Puerto Madero" },
        "03": { nombre: "3D-Printed Composite Veneers", tagline: "Ultra-thin veneers from 0.1 to 0.2 mm", descripcion: "High-performance composite is 3D-printed from your digital smile design. The thin design helps preserve enamel. When the case allows, treatment can be planned for around one week.", alt: "Ultra-thin 3D-printed composite veneers" },
        "04": { nombre: "At-Home Whitening", tagline: "Custom trays, even results in 7 to 10 days", descripcion: "No lights, no rushed chairside session. We design custom trays for your upper and lower arch; you apply the gel at home, most patients simply overnight, for 7 to 10 days. No white-food diet, far less sensitivity risk.", alt: "Custom upper and lower at-home whitening trays and gel syringes — AM Estética Dental, Puerto Madero" },
        "05": { nombre: "AM Aligners", tagline: "Orthodontics without brackets, without hassle", descripcion: "Invisible aligners with 100% digital planning. You wear the clear aligners at your own pace, and every stage is calculated to move your teeth with fraction-of-a-millimetre precision.", alt: "AM Aligners, invisible aligners — AM Estética Dental, Puerto Madero, Buenos Aires" },
        "06": { nombre: "3D-Printed Clear Aligners", tagline: "Shape-memory resin", descripcion: "Clear aligners are printed directly in a resin that returns to its programmed shape to exert steady pressure. The number of attachments and the timeline depend on the case.", alt: "3D-printed clear aligners with shape-memory resin" },
        "07": { nombre: "Dental Implants", tagline: "The tooth you would never guess is artificial", descripcion: "We replace missing teeth with implants that integrate into your bone. The result is indistinguishable from a natural tooth — in function and in aesthetics.", alt: "Titanium dental implant with porcelain crown — AM Estética Dental, Puerto Madero" },
        "08": { nombre: "Orofacial Harmonization", tagline: "Beyond the teeth", descripcion: "We work on the lip contour and facial frame so that your smile and your face tell the same story. Non-invasive. Results that surprise.", alt: "Orofacial harmonization, lip and facial contour — AM Estética Dental, Puerto Madero" },
        "09": { nombre: "Gum Contouring", tagline: "A gummy smile has a solution", descripcion: "If your gum covers too much of your tooth or sits unevenly, a gum contouring procedure can rebalance the proportions in a single session.", alt: "Gum contouring aesthetics — AM Estética Dental, Puerto Madero" },
        "10": { nombre: "Aesthetic Prosthetics", tagline: "High-end rehabilitation", descripcion: "Crowns and prosthetics designed to measure with state-of-the-art materials. We restore function and beauty simultaneously, without compromising either.", alt: "Aesthetic prosthetics, crowns and bridges — AM Estética Dental, Puerto Madero" },
    },
    pt: {
        "01": { nombre: "Design digital do sorriso", tagline: "Veja o resultado antes de começar", descripcion: "Planejamos seu sorriso em 3D antes de intervir nos dentes. Você vê o projeto, aprova os ajustes e só então iniciamos o tratamento.", alt: "Design digital do sorriso em 3D" },
        "02": { nombre: "Facetas dentárias", tagline: "Porcelana e resina de alta definição", descripcion: "Facetas de porcelana minimamente invasivas e lentes de contato dental para ajustar cor, forma e tamanho em poucas sessões, preservando o máximo possível de esmalte.", alt: "Facetas dentárias de porcelana" },
        "03": { nombre: "Facetas de resina impressas em 3D", tagline: "Ultrafinas, de 0,1 a 0,2 mm", descripcion: "Resina de alto desempenho impressa em 3D a partir do design digital do sorriso. A espessura reduzida ajuda a preservar o esmalte. Quando o caso permite, o tratamento pode ser planejado para cerca de uma semana.", alt: "Facetas ultrafinas de resina impressas em 3D" },
        "04": { nombre: "Clareamento ambulatorial", tagline: "Moldeiras sob medida, em 7 a 10 dias", descripcion: "Fazemos moldeiras para as arcadas superior e inferior. O gel é aplicado em casa, geralmente à noite, durante 7 a 10 dias, conforme a orientação do dentista.", alt: "Moldeiras superior e inferior para clareamento e seringas de gel" },
        "05": { nombre: "AM Aligners", tagline: "Ortodontia com alinhadores transparentes", descripcion: "Planejamos os movimentos dos dentes de forma digital. Você usa alinhadores transparentes seguindo o cronograma recomendado para cada etapa.", alt: "Alinhadores transparentes AM Aligners" },
        "06": { nombre: "Alinhadores impressos em 3D", tagline: "Resina com memória de forma", descripcion: "Alinhadores impressos diretamente em 3D com resina que volta à forma programada para exercer pressão contínua. A necessidade de pontos de apoio e a duração dependem do caso.", alt: "Alinhadores transparentes impressos em 3D com memória de forma" },
        "07": { nombre: "Implantes dentários", tagline: "Reposição de dentes ausentes", descripcion: "Substituímos dentes ausentes com implantes que se integram ao osso. O planejamento busca restaurar a função e a aparência, preservando os dentes vizinhos.", alt: "Implante dentário de titânio com coroa de porcelana" },
        "08": { nombre: "Harmonização orofacial", tagline: "Além dos dentes", descripcion: "Avaliamos o contorno dos lábios e da face para que o sorriso fique em harmonia com as proporções do rosto. Pode complementar o tratamento odontológico.", alt: "Harmonização orofacial e contorno de lábios e rosto" },
        "09": { nombre: "Estética gengival", tagline: "Contorno e proporção da gengiva", descripcion: "O contorno gengival pode ajustar a proporção quando a gengiva cobre parte dos dentes ou apresenta diferenças de nível. O tempo de cicatrização é avaliado antes das etapas seguintes.", alt: "Contorno gengival" },
        "10": { nombre: "Próteses estéticas", tagline: "Reabilitação sob medida", descripcion: "Coroas e próteses são planejadas sob medida com materiais selecionados para restaurar tanto a função quanto a aparência.", alt: "Próteses estéticas, coroas e pontes dentárias" },
    },
    ru: {
        "01": { nombre: "Цифровой дизайн улыбки", tagline: "Проект до начала лечения", descripcion: "Моделируем улыбку в 3D до вмешательства. Вы видите проект, утверждаете изменения, и только затем мы переходим к лечению.", alt: "Цифровой 3D-дизайн улыбки" },
        "02": { nombre: "Виниры", tagline: "Высокоточная керамика и композит", descripcion: "Минимально инвазивные керамические и ультратонкие виниры позволяют менять оттенок, форму и размер зубов за несколько визитов с максимально бережной подготовкой эмали.", alt: "Керамические виниры" },
        "03": { nombre: "Композитные виниры, напечатанные на 3D-принтере", tagline: "Ультратонкие накладки от 0,1 до 0,2 мм", descripcion: "Прочный композит печатают по цифровому проекту улыбки. Малая толщина помогает сохранить эмаль. Если позволяет клиническая ситуация, лечение можно спланировать примерно на неделю.", alt: "Ультратонкие композитные виниры, напечатанные на 3D-принтере" },
        "04": { nombre: "Домашнее отбеливание", tagline: "Индивидуальные капы, курс 7–10 дней", descripcion: "Изготавливаем капы для верхней и нижней челюсти. Гель применяют дома, чаще ночью, в течение 7–10 дней по инструкции стоматолога.", alt: "Индивидуальные капы для отбеливания и шприцы с гелем" },
        "05": { nombre: "AM Aligners", tagline: "Ортодонтическое лечение прозрачными капами", descripcion: "Мы цифровым способом планируем перемещение зубов. Пациент носит прозрачные элайнеры по рекомендованному графику для каждого этапа лечения.", alt: "Прозрачные элайнеры AM Aligners" },
        "06": { nombre: "Элайнеры, напечатанные на 3D-принтере", tagline: "Полимер с памятью формы", descripcion: "Элайнеры печатают из полимера, который возвращается к заданной форме и поддерживает давление на зубы. Потребность в дополнительных креплениях и сроки зависят от случая.", alt: "Прозрачные элайнеры с памятью формы, напечатанные на 3D-принтере" },
        "07": { nombre: "Дентальные имплантаты", tagline: "Замещение утраченных зубов", descripcion: "Для замещения утраченных зубов используются имплантаты, которые интегрируются в кость. План лечения учитывает внешний вид и функцию с сохранением соседних зубов.", alt: "Титановый имплантат с керамической коронкой" },
        "08": { nombre: "Орофациальная гармонизация", tagline: "Улыбка в пропорциях лица", descripcion: "Оцениваем контуры губ и лица, чтобы улыбка гармонировала с их пропорциями. Эта работа может дополнять стоматологическое лечение.", alt: "Орофациальная гармонизация и контуры губ" },
        "09": { nombre: "Эстетика дёсен", tagline: "Коррекция контура дёсен", descripcion: "Коррекция контура может помочь, если десна закрывает часть зубов или её край неровный. Перед дальнейшим лечением оцениваем срок заживления.", alt: "Коррекция контура дёсен" },
        "10": { nombre: "Эстетическое протезирование", tagline: "Индивидуальное восстановление", descripcion: "Коронки и протезы проектируют индивидуально из подобранных материалов, чтобы восстановить функцию и внешний вид зубов.", alt: "Эстетические протезы, коронки и мосты" },
    },
};

const quickLinksEn = [
    { label: "Dental Tourism", tone: "For patients traveling from abroad", href: "/en/dental-tourism-argentina" },
    { label: "Porcelain Veneers", tone: "For those who want a definitive change", href: "/en/porcelain-veneers-buenos-aires" },
    { label: "Smile Design", tone: "For those planning a full transformation", href: "/en/smile-design-buenos-aires" },
    { label: "Before & After", tone: "For those who want to see real results", href: "/en/before-after" },
    { label: "The Clinic", tone: "For those who want to know the space", href: "/en/clinic" },
    { label: "The Team", tone: "For those who want to know who treats them", href: "/en/team" },
];

const QUICK_LINK_COPY: Record<Exclude<SiteLocale, "es">, { label: string; tone: string }[]> = {
    en: [
        { label: "Veneer investment", tone: "See what goes into the investment" },
        { label: "Veneers vs. aligners", tone: "Compare the options" },
        { label: "Porcelain vs. composite", tone: "Choose a material" },
        { label: "3D-printed veneers", tone: "Discover the technique" },
        { label: "3D-printed aligners", tone: "Explore shape-memory aligners" },
        { label: "Bruxism: Botox and splint", tone: "Options for managing grinding" },
        { label: "Bruxism and tooth wear", tone: "For patients with tooth damage" },
        { label: "Implants in Buenos Aires", tone: "For those with missing teeth" },
        { label: "Smile design", tone: "Plan a change to your smile" },
    ],
    pt: [
        { label: "Investimento em facetas", tone: "Veja o que compõe o investimento" },
        { label: "Facetas ou alinhadores", tone: "Compare as opções" },
        { label: "Porcelana ou resina", tone: "Escolha o material" },
        { label: "Facetas impressas em 3D", tone: "Conheça a técnica" },
        { label: "Alinhadores impressos em 3D", tone: "Conheça os alinhadores com memória de forma" },
        { label: "Bruxismo: Botox e placa", tone: "Opções para controlar o bruxismo" },
        { label: "Bruxismo e desgaste", tone: "Para quem já tem desgaste dental" },
        { label: "Implantes em Buenos Aires", tone: "Para repor dentes ausentes" },
        { label: "Design do sorriso", tone: "Planeje a mudança do seu sorriso" },
    ],
    ru: [
        { label: "Стоимость виниров", tone: "Из чего складывается сумма" },
        { label: "Виниры или элайнеры", tone: "Сравните варианты" },
        { label: "Керамика или композит", tone: "Выберите материал" },
        { label: "Виниры с 3D-печатью", tone: "Узнайте о технологии" },
        { label: "Элайнеры с 3D-печатью", tone: "Элайнеры с памятью формы" },
        { label: "Бруксизм: ботокс и капа", tone: "Способы уменьшить скрежетание" },
        { label: "Бруксизм и износ зубов", tone: "Если зубы уже повреждены" },
        { label: "Имплантаты в Буэнос-Айресе", tone: "Для замещения утраченных зубов" },
        { label: "Дизайн улыбки", tone: "Спланируйте изменения" },
    ],
};

const UI = {
    es: {
        eyebrow: "Especialidades",
        h2a: "Cada tratamiento",
        h2b: "tiene su propio resultado",
        lead: "No hay dos sonrisas iguales. Por eso cada tratamiento se diseña alrededor de tu caso, tu inversión y el resultado clínico-estético que buscás.",
        consult: "Consultar",
        more: "Ver más",
        waPrefix: "https://api.whatsapp.com/send?phone=5491170219298&text=Hola!%20Me%20interesa%20saber%20m%C3%A1s%20sobre%20",
        qlEyebrow: "Explorá por intención",
        qlH3a: "Las búsquedas que más acercan",
        qlH3b: " a una decisión real",
        qlLead: "Si ya sabés lo que querés resolver, entrá por precio, por técnica o por comparación clínica en vez de navegar toda la web.",
    },
    en: {
        eyebrow: "Specialties",
        h2a: "Every treatment",
        h2b: "has its own result",
        lead: "No two smiles are alike. That is why every treatment is tailored to your case, your budget and your goals.",
        consult: "Ask about it",
        more: "Learn more",
        waPrefix: "https://api.whatsapp.com/send?phone=5491170219298&text=Hi!%20I'd%20like%20to%20know%20more%20about%20",
        qlEyebrow: "Explore by intent",
        qlH3a: "The pages that bring you closest",
        qlH3b: " to a real decision",
        qlLead: "If you already know what you want to solve, go straight in by treatment, by result or by what matters to you as an international patient.",
    },
    pt: {
        eyebrow: "Especialidades",
        h2a: "Cada tratamento",
        h2b: "tem seu próprio resultado",
        lead: "Cada sorriso é único. Planejamos o tratamento de acordo com o seu caso, o investimento e o resultado clínico e estético que você busca.",
        consult: "Consultar",
        more: "Saiba mais",
        waPrefix: "https://api.whatsapp.com/send?phone=5491170219298&text=Ol%C3%A1%21%20Gostaria%20de%20saber%20mais%20sobre%20",
        qlEyebrow: "Encontre o que você procura",
        qlH3a: "As páginas que ajudam",
        qlH3b: " a tomar uma decisão",
        qlLead: "Se você já sabe o que quer resolver, vá direto ao investimento, à técnica ou à comparação clínica.",
    },
    ru: {
        eyebrow: "Направления лечения",
        h2a: "Каждое лечение",
        h2b: "решает свою задачу",
        lead: "Каждая улыбка уникальна. План лечения учитывает клиническую ситуацию, бюджет и эстетические цели.",
        consult: "Запросить консультацию",
        more: "Подробнее",
        waPrefix: "https://api.whatsapp.com/send?phone=5491170219298&text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%21%20%D0%A5%D0%BE%D1%87%D1%83%20%D1%83%D0%B7%D0%BD%D0%B0%D1%82%D1%8C%20%D0%BF%D0%BE%D0%B4%D1%80%D0%BE%D0%B1%D0%BD%D0%B5%D0%B5%20%D0%BE%D0%B1%20%D1%83%D1%81%D0%BB%D1%83%D0%B3%D0%B5%3A%20",
        qlEyebrow: "Выберите свою задачу",
        qlH3a: "Материалы, которые помогут",
        qlH3b: " принять решение",
        qlLead: "Если вы уже знаете, что хотите изменить, изучите стоимость, методику или сравнение вариантов лечения.",
    },
} as const;

export default function Tratamientos({ lang = "es" }: { lang?: SiteLocale }) {
    const t = UI[lang];
    const items = lang === "es" ? tratamientos : tratamientos.map((item) => {
        const copy = TREATMENT_COPY[lang][item.id];
        return {
            ...item,
            ...copy,
            href: item.href ? localizedPath(item.href, lang) : null,
            imagen: { ...item.imagen, alt: copy.alt },
        };
    });
    const links = lang === "es" ? quickLinks : quickLinks.map((link, index) => ({
        ...QUICK_LINK_COPY[lang][index],
        href: localizedPath(link.href, lang),
    }));
    if (lang === "en") {
        const hrefs = new Set(links.map((link) => link.href));
        links.push(...quickLinksEn.filter((link) => !hrefs.has(link.href)));
    }
    return (
        <section id="tratamientos" className="w-full px-6 py-24 max-w-7xl mx-auto scroll-mt-28 min-w-0">
            {lang === "en" && <span id="treatments" className="scroll-mt-28" />}
            <div className="space-y-10">
                {/* Encabezado */}
                <div className="mb-12">
                    <span className="text-oro/60 font-manrope uppercase tracking-[0.35em] text-xs block mb-4">
                        {t.eyebrow}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-light text-crema leading-tight mb-6">
                        {t.h2a} <span className="font-cormorant italic text-oro">{t.h2b}</span>
                    </h2>
                    <p className="text-crema/60 font-manrope text-base leading-relaxed max-w-2xl">
                        {t.lead}
                    </p>
                </div>

                {/* Pestañas de acceso rápido — ver todos los tratamientos de un vistazo y saltar a cualquiera */}
                <TratamientosChips items={items.map((item) => ({ id: item.id, nombre: item.nombre }))} />

                {/* Tratamientos — tarjetas compactas. La descripción queda en el DOM (recortada a 2 líneas) para SEO. */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => (
                        <article
                            key={item.id}
                            id={`trat-${item.id}`}
                            className="group flex flex-col overflow-hidden rounded-2xl border border-oro/10 bg-carbon scroll-mt-28 transition-colors hover:border-oro/25"
                        >
                            <div className="relative aspect-[16/10] overflow-hidden">
                                <Image
                                    src={item.imagen.src}
                                    alt={item.imagen.alt}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-carbon/70 via-transparent to-transparent" />
                                <span className="absolute left-4 top-3 font-manrope text-xs font-medium uppercase tracking-widest text-oro">
                                    {item.id}
                                </span>
                            </div>

                            <div className="flex flex-1 flex-col gap-3 p-5">
                                <span className="font-manrope text-[11px] uppercase tracking-[0.25em] text-oro/60">
                                    {item.tagline}
                                </span>
                                <h3 className="font-manrope text-lg font-light leading-snug text-crema">
                                    {item.nombre}
                                </h3>
                                <p className="line-clamp-2 font-manrope text-sm leading-relaxed text-crema/65">
                                    {item.descripcion}
                                </p>
                                <div className="mt-auto flex flex-wrap items-center gap-4 pt-2">
                                    {item.href && (
                                        <Link
                                            href={item.href}
                                            className="font-manrope text-sm text-crema/80 transition-colors hover:text-oro"
                                        >
                                            {t.more} →
                                        </Link>
                                    )}
                                    <a
                                        href={`${t.waPrefix}${encodeURIComponent(item.nombre)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-manrope text-sm font-semibold text-oro transition-colors hover:text-oro/80"
                                    >
                                        {t.consult} →
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Quick Links */}
                <div className="mt-12 rounded-[2rem] border border-oro/10 bg-carbon px-6 py-8 md:px-8">
                    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                        <div>
                            <span className="text-oro/65 font-manrope uppercase tracking-[0.32em] text-[10px] block mb-3">
                                {t.qlEyebrow}
                            </span>
                            <h3 className="text-2xl md:text-3xl font-manrope font-light text-crema leading-tight">
                                {t.qlH3a}
                                <span className="font-cormorant italic text-oro">{t.qlH3b}</span>
                            </h3>
                        </div>
                        <p className="max-w-xl text-crema/50 font-manrope text-sm leading-relaxed">
                            {t.qlLead}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                        {links.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="rounded-2xl border border-oro/12 bg-carbon-soft px-5 py-5 transition-colors hover:border-oro/30 group"
                            >
                                <span className="text-crema font-manrope font-medium text-sm block mb-2 group-hover:text-oro transition-colors">
                                    {item.label}
                                </span>
                                <span className="text-crema/45 font-manrope text-xs leading-relaxed block">
                                    {item.tone}
                                </span>
                                <span className="text-oro/40 group-hover:text-oro transition-colors text-sm mt-3 block">→</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
