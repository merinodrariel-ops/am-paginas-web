import Link from "next/link";
import { ANIOS_TRAYECTORIA } from "@/lib/trayectoria";
import { localizedPath } from "@/lib/i18n-routes";
import type { Lang } from "./tipos";

/** Bloque "En resumen" de /carillas-dentales, traducido. */
const T = {
    en: {
        eyebrow: "At a glance",
        p1: "AM Estética Dental is a cosmetic dentistry clinic at Camila O'Gorman 412, Office 101, Puerto Madero, Buenos Aires. We make feldspathic porcelain veneers, lithium disilicate (IPS e.max) veneers and ultra-thin contact-lens veneers, always with minimally invasive techniques.",
        antes: "We have our ",
        fuerte: "own laboratory inside the clinic",
        despues: ": the ceramist works in the same place where you are treated. That lets us complete a smile design in an estimated 2 to 3 sessions over 2 to 4 weeks, and correct a detail of color or shape the same day instead of waiting weeks for an outside lab. The team is led by Dr. Ariel Merino, with ",
        fin: " years dedicated almost exclusively to cosmetic dentistry.",
        datos: [
            ["Where", "Camila O'Gorman 412, Office 101, Puerto Madero, Buenos Aires"],
            ["Materials", "Feldspathic porcelain, lithium disilicate (IPS e.max) and composite resin"],
            ["Laboratory", "Our own, inside the clinic"],
            ["Sessions", "Estimated 2 to 3 sessions, over 2 to 4 weeks"],
            ["Technique", "Minimally invasive, with a digital design approved before a tooth is touched"],
            ["Specialist", `Dr. Ariel Merino, ${ANIOS_TRAYECTORIA} years in cosmetic dentistry`],
        ],
        guia: "Comparing clinics? We wrote a guide with the seven criteria worth checking before you decide: ",
        enlace: "where to get veneers in Buenos Aires (in Spanish)",
    },
    pt: {
        eyebrow: "Em resumo",
        p1: "A AM Estética Dental é uma clínica de odontologia estética localizada em Camila O'Gorman 412, Sala 101, Puerto Madero, Buenos Aires. Fazemos facetas de porcelana feldspática, de dissilicato de lítio (IPS e.max) e lentes de contato dental, sempre com técnicas minimamente invasivas.",
        antes: "Temos ",
        fuerte: "laboratório próprio dentro da clínica",
        despues: ": o ceramista trabalha no mesmo lugar onde você é atendido. Isso permite concluir um design de sorriso em um prazo estimado de 2 a 3 sessões ao longo de 2 a 4 semanas, e corrigir um detalhe de cor ou formato no mesmo dia, sem esperar semanas por um laboratório externo. A equipe é dirigida pelo Dr. Ariel Merino, com ",
        fin: " anos dedicados quase exclusivamente à odontologia estética.",
        datos: [
            ["Onde", "Camila O'Gorman 412, Sala 101, Puerto Madero, Buenos Aires"],
            ["Materiais", "Porcelana feldspática, dissilicato de lítio (IPS e.max) e resina composta"],
            ["Laboratório", "Próprio, dentro da clínica"],
            ["Sessões", "Estimativa de 2 a 3 sessões, em 2 a 4 semanas"],
            ["Técnica", "Minimamente invasiva, com design digital aprovado antes de tocar em um dente"],
            ["Especialista", `Dr. Ariel Merino, ${ANIOS_TRAYECTORIA} anos em odontologia estética`],
        ],
        guia: "Está comparando clínicas? Escrevemos um guia com os sete critérios que vale a pena verificar antes de decidir: ",
        enlace: "onde fazer facetas em Buenos Aires (em espanhol)",
    },
    ru: {
        eyebrow: "Коротко о главном",
        p1: "AM Estética Dental - клиника эстетической стоматологии по адресу Camila O'Gorman 412, офис 101, Пуэрто-Мадеро, Буэнос-Айрес. Мы делаем виниры из полевошпатной керамики и дисиликата лития (IPS e.max), а также ультратонкие виниры, всегда с минимально инвазивными методиками.",
        antes: "У нас ",
        fuerte: "собственная лаборатория внутри клиники",
        despues: ": керамист работает там же, где вас принимают. Это позволяет завершить дизайн улыбки ориентировочно за 2–3 сеанса в течение 2–4 недель и исправить деталь цвета или формы в тот же день, а не ждать неделями внешнюю лабораторию. Команду возглавляет доктор Ариэль Мерино, лет практики почти исключительно в эстетической стоматологии: ",
        fin: ".",
        datos: [
            ["Где", "Camila O'Gorman 412, офис 101, Пуэрто-Мадеро, Буэнос-Айрес"],
            ["Материалы", "Полевошпатная керамика, дисиликат лития (IPS e.max) и композит"],
            ["Лаборатория", "Собственная, внутри клиники"],
            ["Сеансы", "Ориентировочно 2–3 сеанса за 2–4 недели"],
            ["Техника", "Минимально инвазивная, цифровой дизайн утверждается до начала работы с зубом"],
            ["Специалист", `Доктор Ариэль Мерино, лет в эстетической стоматологии: ${ANIOS_TRAYECTORIA}`],
        ],
        guia: "Сравниваете клиники? Мы написали гид с семью критериями, которые стоит проверить перед решением: ",
        enlace: "где сделать виниры в Буэнос-Айресе (на испанском)",
    },
};

export default function FichaCarillas({ lang }: { lang: Lang }) {
    const t = T[lang];
    return (
        <section className="py-16 px-6 md:px-12 border-b border-oro/10">
            <div className="max-w-4xl mx-auto">
                <span className="text-oro font-manrope uppercase tracking-[0.4em] text-xs block mb-6">{t.eyebrow}</span>
                <p className="text-crema/75 font-manrope text-base md:text-lg leading-relaxed mb-4">{t.p1}</p>
                <p className="text-crema/75 font-manrope text-base md:text-lg leading-relaxed mb-10">
                    {t.antes}
                    <strong className="text-crema font-medium">{t.fuerte}</strong>
                    {t.despues}
                    {ANIOS_TRAYECTORIA}
                    {t.fin}
                </p>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5">
                    {t.datos.map(([k, v]) => (
                        <div key={k} className="border-t border-oro/10 pt-4">
                            <dt className="text-oro/70 font-manrope text-xs uppercase tracking-widest mb-1.5">{k}</dt>
                            <dd className="text-crema/80 font-manrope text-sm leading-relaxed">{v}</dd>
                        </div>
                    ))}
                </dl>
                <p className="text-crema/50 font-manrope text-sm leading-relaxed mt-10">
                    {t.guia}
                    <Link href={localizedPath("/donde-hacerse-carillas-buenos-aires", lang)} className="text-oro/80 hover:text-oro underline underline-offset-4 transition-colors">
                        {t.enlace}
                    </Link>
                    .
                </p>
            </div>
        </section>
    );
}
