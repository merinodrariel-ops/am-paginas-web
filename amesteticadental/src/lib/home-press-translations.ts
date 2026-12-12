// Traducción editorial de notas destacadas y usadas en las páginas de tratamientos
// (DESTACADAS_IDS de src/components/Prensa.tsx). Los artículos originales siguen
// en español: el enlace, el medio y la fecha no cambian.
//
// Clave: locale -> id de la nota en NOTAS_PRENSA (src/lib/prensa.ts).
// Si se agrega una nota a DESTACADAS_IDS, agregar aquí sus tres traducciones.

export type HomePressTranslation = {
    titular: string;
    extracto: string;
    cita?: string;
};

export const HOME_PRESS_TRANSLATIONS: Record<
    "en" | "pt" | "ru",
    Record<string, HomePressTranslation>
> = {
    en: {
        "lanacion-regeneracion": {
            titular: "Japanese researchers advance a treatment that might regrow teeth",
            extracto: "La Nación consulted Dr. Merino on an experimental Japanese drug that blocks the USAG-1 gene to grow new teeth.",
            cita: "All indications suggest the drug will be similar to a vaccine administered intravenously",
        },
        "lanacion-guia-alimentaria": {
            titular: "The impact of the new US dietary guidelines on oral health",
            extracto:
                "Column signed by Dr. Merino on how cutting refined carbohydrates changes the ground where cavities and periodontal disease appear.",
        },
        "ambito-bruxismo-longevidad": {
            titular: "Bruxism: the silent enemy of sleep, health and longevity",
            extracto:
                "Column signed by Dr. Merino: why bruxism is not a teeth problem but a sleep problem, and what happens in the body when rest breaks every night.",
        },
        "lanacion-robotica": {
            titular: "The robotics revolution in dentistry is already a reality",
            extracto:
                "Article signed by Dr. Ariel Merino (M.N. 34.869) in Argentina's most-read reference newspaper.",
        },
        "ambito-turismo-dental": {
            titular: "Why is Argentina a must-stop when redesigning your smile?",
            extracto:
                "Opinion column signed by Dr. Ariel Merino for Argentina's economic daily with the largest circulation.",
        },
        "forbes-ia-sonrisa": {
            titular: "From 1 to 10, how beautiful is your smile? AI will tell you in seconds",
            extracto:
                "Dr. Ariel Merino and AM Estética Dental, referents in incorporating artificial intelligence into smile design in Argentina.",
        },
        "infobae-posturas-dormir": {
            titular: "Sleeping positions that can improve or worsen sleep, according to specialists",
            extracto:
                "Consulted by Infobae on the weight of bruxism in sleep quality: almost 80% of the population has some trait of it.",
            cita: "Bruxism is like a pandemic",
        },
    },
    pt: {
        "lanacion-regeneracion": {
            titular: "Cientistas japoneses avançam em um tratamento que pode regenerar dentes",
            extracto: "O jornal La Nación consultou o Dr. Merino sobre um medicamento experimental japonês que bloqueia o gene USAG-1 para fazer crescer novos dentes.",
            cita: "Tudo indica que o medicamento será semelhante a uma vacina administrada por via intravenosa",
        },
        "lanacion-guia-alimentaria": {
            titular: "O impacto da nova diretriz alimentar dos Estados Unidos na saúde bucal",
            extracto:
                "Coluna assinada pelo Dr. Merino sobre como a redução de carboidratos refinados muda o terreno onde surgem a cárie e a doença periodontal.",
        },
        "ambito-bruxismo-longevidad": {
            titular: "Bruxismo: o inimigo silencioso do sono, da saúde e da longevidade",
            extracto:
                "Coluna assinada pelo Dr. Merino: por que o bruxismo não é um problema dos dentes, mas do sono, e o que acontece no corpo quando o descanso se interrompe todas as noites.",
        },
        "lanacion-robotica": {
            titular: "A revolução da robótica na odontologia já é uma realidade",
            extracto:
                "Artigo assinado pelo Dr. Ariel Merino (M.N. 34.869) no jornal de referência mais lido da Argentina.",
        },
        "ambito-turismo-dental": {
            titular: "Por que a Argentina é uma parada obrigatória para redesenhar o seu sorriso?",
            extracto:
                "Coluna de opinião assinada pelo Dr. Ariel Merino para o jornal econômico de maior tiragem da Argentina.",
        },
        "forbes-ia-sonrisa": {
            titular: "De 1 a 10, quão bonito é o seu sorriso? A IA te diz em segundos",
            extracto:
                "O Dr. Ariel Merino e a AM Estética Dental, referências na incorporação da inteligência artificial no design de sorrisos na Argentina.",
        },
        "infobae-posturas-dormir": {
            titular: "As posições para dormir que podem melhorar ou piorar o sono, segundo especialistas",
            extracto:
                "Consultado pela Infobae sobre o peso do bruxismo na qualidade do sono: quase 80% da população tem algum traço.",
            cita: "O bruxismo é como uma pandemia",
        },
    },
    ru: {
        "lanacion-regeneracion": {
            titular: "Японские учёные продвинулись в разработке метода, который может восстановить зубы",
            extracto: "La Nación проконсультировалась с доктором Мерино об экспериментальном японском препарате, блокирующем ген USAG-1, чтобы вырастить новые зубы.",
            cita: "Всё указывает на то, что препарат будет похож на вакцину, которую вводят внутривенно",
        },
        "lanacion-guia-alimentaria": {
            titular: "Влияние новых американских рекомендаций по питанию на здоровье полости рта",
            extracto:
                "Колонка доктора Мерино о том, как сокращение рафинированных углеводов меняет условия, в которых возникают кариес и заболевания пародонта.",
        },
        "ambito-bruxismo-longevidad": {
            titular: "Бруксизм: тихий враг сна, здоровья и долголетия",
            extracto:
                "Колонка доктора Мерино: почему бруксизм — это не проблема зубов, а проблема сна, и что происходит с организмом, когда отдых нарушается каждую ночь.",
        },
        "lanacion-robotica": {
            titular: "Революция робототехники в стоматологии уже стала реальностью",
            extracto:
                "Статья доктора Ариэля Мерино (M.N. 34.869) в самой читаемой референсной газете Аргентины.",
        },
        "ambito-turismo-dental": {
            titular: "Почему Аргентина — обязательная остановка, когда речь идет о смене улыбки?",
            extracto:
                "Колонка-мнение доктора Ариэля Мерино в экономической газете Аргентины с самым большим тиражом.",
        },
        "forbes-ia-sonrisa": {
            titular: "От 1 до 10: насколько красивая у вас улыбка? ИИ скажет за несколько секунд",
            extracto:
                "Доктор Ариэль Мерино и AM Estética Dental — ведущие специалисты, внедряющие искусственный интеллект в дизайн улыбки в Аргентине.",
        },
        "infobae-posturas-dormir": {
            titular: "Позы для сна, которые могут улучшить или ухудшить сон, по мнению специалистов",
            extracto:
                "Консультация для Infobae о влиянии бруксизма на качество сна: почти у 80% населения есть его признаки.",
            cita: "Бруксизм — это как пандемия",
        },
    },
};
