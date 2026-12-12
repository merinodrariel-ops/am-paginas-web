import type { Lang } from "./tipos";

type Tarjeta = [nombre: string, desc: string, esHref: string];

/** Las 7 tarjetas de /carillas-dentales más las que cada idioma ya tenía. */
export const RELACIONADOS_CARILLAS: Record<Lang, Tarjeta[]> = {
    en: [
        ["Where to get veneers", "The 7 criteria to compare clinics in Buenos Aires before deciding.", "/donde-hacerse-carillas-buenos-aires"],
        ["Ultra-thin veneers", "The most conservative version, for cases that allow minimal intervention.", "/lentes-de-contacto-dental"],
        ["Minimal-prep veneers", "How little tooth preparation a case can really need.", "/carillas-sin-desgaste"],
        ["Veneer investment", "What changes the figure: material, number of teeth and case complexity.", "/precio-carillas-dentales-buenos-aires"],
        ["Porcelain vs composite", "Compare lifespan, natural look, investment and maintenance.", "/carillas-de-porcelana-vs-resina"],
        ["3D-printed composite veneers", "The newest option: ultra-thin, 0.1 to 0.2 mm, ready in an estimated week.", "/carillas-de-resina-impresas-3d"],
        ["Veneers vs aligners", "When to change the shape and when to move the teeth.", "/carillas-vs-alineadores"],
        ["Dental Tourism in Argentina", "How international patients get their veneers done in a single trip to Buenos Aires.", "/turismo-dental"],
        ["Real Before & After Cases", "Documented smile transformations by Dr. Ariel Merino.", "/casos-antes-y-despues"],
    ],
    pt: [
        ["Onde fazer facetas", "Os 7 critérios para comparar clínicas em Buenos Aires antes de decidir.", "/donde-hacerse-carillas-buenos-aires"],
        ["Lentes de contato dental", "A versão mais conservadora, para casos que permitem intervenção mínima.", "/lentes-de-contacto-dental"],
        ["Facetas com preparo mínimo", "Quão pequeno o preparo do dente pode ser em cada caso.", "/carillas-sin-desgaste"],
        ["Investimento em facetas", "O que muda o valor: material, número de dentes e complexidade do caso.", "/precio-carillas-dentales-buenos-aires"],
        ["Porcelana vs resina", "Compare durabilidade, naturalidade, investimento e manutenção.", "/carillas-de-porcelana-vs-resina"],
        ["Facetas de resina impressas em 3D", "A novidade: ultrafinas, de 0,1 a 0,2 mm, prontas em uma semana estimada.", "/carillas-de-resina-impresas-3d"],
        ["Facetas vs alinhadores", "Quando convém mudar o formato e quando convém mover os dentes.", "/carillas-vs-alineadores"],
        ["Turismo odontológico na Argentina", "Como pacientes internacionais fazem suas facetas em uma única viagem a Buenos Aires.", "/turismo-dental"],
        ["Casos reais de antes e depois", "Transformações de sorriso documentadas pelo Dr. Ariel Merino.", "/casos-antes-y-despues"],
    ],
    ru: [
        ["Где сделать виниры", "7 критериев, чтобы сравнить клиники Буэнос-Айреса перед решением.", "/donde-hacerse-carillas-buenos-aires"],
        ["Ультратонкие виниры", "Самый щадящий вариант для случаев, где достаточно минимального вмешательства.", "/lentes-de-contacto-dental"],
        ["Виниры с минимальной подготовкой", "Насколько малой может быть подготовка зуба в конкретном случае.", "/carillas-sin-desgaste"],
        ["Инвестиция в виниры", "Что влияет на сумму: материал, количество зубов и сложность случая.", "/precio-carillas-dentales-buenos-aires"],
        ["Керамика или композит", "Сравните срок службы, естественность, инвестицию и уход.", "/carillas-de-porcelana-vs-resina"],
        ["Композитные виниры, напечатанные на 3D-принтере", "Новинка: ультратонкие, 0,1–0,2 мм, ориентировочно за неделю.", "/carillas-de-resina-impresas-3d"],
        ["Виниры или элайнеры", "Когда лучше изменить форму, а когда переместить зубы.", "/carillas-vs-alineadores"],
        ["Дизайн улыбки", "Как мы планируем весь результат до начала работы.", "/diseno-de-sonrisa"],
        ["До и после", "Реальные документированные случаи.", "/casos-antes-y-despues"],
    ],
};
