import Link from "next/link";
import { localizedPath } from "@/lib/i18n-routes";
import type { Lang } from "./tipos";

/** Los 11 artículos de /carillas-dentales. Sin traducción, el enlace va al original y se avisa. */
const SLUGS = [
    "carillas-porcelana-antes-despues",
    "carillas-disilicato-vs-porcelana-feldespatica",
    "cuanto-cuestan-las-carillas-dentales-en-argentina",
    "preguntas-antes-de-hacerse-carillas",
    "sonrisa-natural-vs-hollywood",
    "chatgpt-puede-disenar-tu-sonrisa",
    "20-carillas-en-5-dias-caso-mendoza-turismo-dental",
    "mock-up-dental-prueba-sonrisa-antes-de-carillas",
    "carillas-de-porcelana-con-bruxismo-mitos-y-cuidados",
    "se-manchan-las-carillas-de-porcelana-con-cafe-o-mate",
    "gingivectomia-estetica-sonrisa-gingival-carillas",
];

const T = {
    en: {
        eyebrow: "Decision guides",
        h2: "Articles and answers ",
        acento: "about dental veneers.",
        bajada: "In-depth clinical information, material comparisons and answers to the most common doubts before treatment.",
        leer: "Read article →",
        leerEs: "Read article (in Spanish) →",
        items: [
            ["Porcelain veneers before and after", "What real changes to expect in shape, color and proportion."],
            ["Lithium disilicate vs feldspathic porcelain", "Technical differences, structural strength and natural look."],
            ["Veneer investment in Argentina", "A detailed guide to what defines the figure and hidden items to avoid."],
            ["Key questions before getting veneers", "The 5 points to review with your dentist at the consultation."],
            ["Natural smile vs Hollywood look", "How to avoid the flat, artificially white effect in ceramics."],
            ["Can Artificial Intelligence design your smile?", "The role of 3D software and why clinical judgment remains irreplaceable."],
            ["20 veneers in 5 days: dental tourism", "A real intensive rehabilitation case with our own lab in Puerto Madero."],
            ["Dental mock-up: try your smile first", "An aesthetic try-in without touching the enamel, to validate shape and speech."],
            ["Porcelain veneers and bruxism", "How they withstand clenching and the essential role of the rigid night guard."],
            ["Do they stain with mate, coffee or wine?", "Why glazed porcelain does not stain and which toothpastes to avoid."],
            ["Aesthetic gingivectomy and gummy smile", "Why leveling the gums is often the first step, and its real timing."],
        ],
    },
    pt: {
        eyebrow: "Guias de decisão",
        h2: "Artigos e respostas ",
        acento: "sobre facetas dentárias.",
        bajada: "Informação clínica aprofundada, comparações de materiais e respostas às dúvidas mais frequentes antes do tratamento.",
        leer: "Ler artigo →",
        leerEs: "Ler artigo (em espanhol) →",
        items: [
            ["Antes e depois com facetas de porcelana", "Que mudanças reais esperar em formato, cor e proporção."],
            ["Dissilicato de lítio vs porcelana feldspática", "Diferenças técnicas, resistência estrutural e naturalidade."],
            ["Investimento em facetas na Argentina", "Guia detalhado sobre o que define o valor e itens ocultos a evitar."],
            ["Perguntas essenciais antes das facetas", "Os 5 pontos para avaliar com seu dentista na consulta."],
            ["Sorriso natural vs estética Hollywood", "Como evitar o efeito plano e branco artificial nas cerâmicas."],
            ["A Inteligência Artificial pode desenhar seu sorriso?", "O papel do software 3D e por que o critério clínico continua insubstituível."],
            ["20 facetas em 5 dias: turismo odontológico", "Caso real de reabilitação intensiva com laboratório próprio em Puerto Madero."],
            ["Mock-up dental: experimente seu sorriso antes", "Ensaio estético na boca sem tocar no esmalte, para validar forma e fala."],
            ["Facetas de porcelana e bruxismo", "Como resistem ao apertamento e o papel obrigatório da placa rígida."],
            ["Mancham com mate, café ou vinho?", "Por que a porcelana vitrificada não mancha e quais pastas evitar."],
            ["Gengivectomia estética e sorriso gengival", "Por que nivelar a gengiva costuma ser o primeiro passo e seus prazos reais."],
        ],
    },
    ru: {
        eyebrow: "Гиды для принятия решения",
        h2: "Статьи и ответы ",
        acento: "о винирах.",
        bajada: "Подробная клиническая информация, сравнение материалов и ответы на частые вопросы перед лечением.",
        leer: "Читать статью →",
        leerEs: "Читать статью (на испанском) →",
        items: [
            ["До и после с керамическими винирами", "Каких реальных изменений ожидать в форме, цвете и пропорциях."],
            ["Дисиликат лития или полевошпатная керамика", "Технические различия, прочность и естественность."],
            ["Инвестиция в виниры в Аргентине", "Подробный гид: что определяет сумму и каких скрытых пунктов избегать."],
            ["Важные вопросы перед установкой виниров", "5 пунктов, которые стоит обсудить со стоматологом на консультации."],
            ["Естественная улыбка или голливудская эстетика", "Как избежать плоского и неестественно белого эффекта."],
            ["Может ли искусственный интеллект спроектировать улыбку?", "Роль 3D-программ и почему клиническое суждение незаменимо."],
            ["20 виниров за 5 дней: стоматологический туризм", "Реальный случай интенсивной реабилитации с собственной лабораторией в Пуэрто-Мадеро."],
            ["Mock-up: примерьте улыбку заранее", "Эстетическая примерка без затрагивания эмали для проверки формы и речи."],
            ["Керамические виниры и бруксизм", "Как они переносят сжатие зубов и зачем нужна жёсткая каппа."],
            ["Окрашиваются ли от мате, кофе или вина?", "Почему глазурованная керамика не окрашивается и каких паст избегать."],
            ["Эстетическая гингивэктомия и десневая улыбка", "Почему выравнивание десны часто первый шаг и каковы реальные сроки."],
        ],
    },
};

export default function GuiasCarillas({ lang }: { lang: Lang }) {
    const t = T[lang];
    return (
        <section className="py-16 px-6 md:px-12 bg-carbon">
            <div className="max-w-6xl mx-auto">
                <div className="mb-10">
                    <span className="text-oro font-manrope uppercase tracking-[0.4em] text-[10px] block mb-3">{t.eyebrow}</span>
                    <h2 className="text-2xl font-manrope font-light text-crema">
                        {t.h2}
                        <span className="font-cormorant italic text-oro">{t.acento}</span>
                    </h2>
                    <p className="text-crema/45 font-manrope text-sm mt-3 max-w-xl">{t.bajada}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {t.items.map(([titulo, desc], i) => {
                        const esHref = `/blog/${SLUGS[i]}`;
                        const href = localizedPath(esHref, lang);
                        return (
                            <Link key={esHref} href={href} className="border border-oro/15 rounded-2xl p-5 bg-carbon-soft hover:border-oro/40 transition-colors group flex flex-col justify-between">
                                <div>
                                    <h3 className="text-crema font-manrope font-medium text-sm mb-2 group-hover:text-oro transition-colors">{titulo}</h3>
                                    <p className="text-crema/55 font-manrope text-xs leading-relaxed">{desc}</p>
                                </div>
                                <span className="text-oro/40 group-hover:text-oro transition-colors text-xs font-medium mt-4 block">
                                    {href === esHref ? t.leerEs : t.leer}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
