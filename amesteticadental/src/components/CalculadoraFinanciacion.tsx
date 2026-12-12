"use client";

import { useState, useMemo } from "react";
import type { SiteLocale } from "@/lib/i18n-routes";

const TASA_ANUAL = 0.18;

const COPY = {
    es: {
        numberLocale: "es-AR",
        total: "Valor total del tratamiento (USD)",
        deposit: "Anticipo",
        depositOption: "% de anticipo",
        count: "Cantidad de cuotas",
        countOption: " cuotas",
        times: "x",
        monthlyPayment: "Cuota mensual",
        estimatedPayment: "Cobro mensual estimado",
        base: "Deuda base mensual",
        financing: "financiación",
        financed: "Total financiado",
        interest: "Interés total",
        note: "Cálculo estimativo con tasa fija del 18% anual. El presupuesto definitivo se entrega después de la evaluación inicial. Los valores en USD se abonan en pesos al tipo de cambio oficial del Banco Nación del día del pago.",
    },
    en: {
        numberLocale: "en-US",
        total: "Total treatment investment (USD)",
        deposit: "Deposit",
        depositOption: "%",
        count: "Number of instalments",
        countOption: "",
        times: "×",
        monthlyPayment: "Monthly instalment",
        estimatedPayment: "Estimated monthly payment",
        base: "Monthly principal",
        financing: "financing",
        financed: "Total including financing",
        interest: "Total interest",
        note: "Estimate at a fixed annual rate of 18%. Your final quote follows the initial assessment. USD figures are paid in pesos at Banco Nación’s official exchange rate on the day of payment.",
    },
    pt: {
        numberLocale: "pt-BR",
        total: "Investimento total no tratamento (USD)",
        deposit: "Entrada",
        depositOption: "%",
        count: "Número de parcelas",
        countOption: "",
        times: "×",
        monthlyPayment: "Parcela mensal",
        estimatedPayment: "Pagamento mensal estimado",
        base: "Valor mensal sem juros",
        financing: "financiamento",
        financed: "Total com financiamento",
        interest: "Juros totais",
        note: "Simulação com taxa fixa de 18% ao ano. O orçamento definitivo é apresentado após a avaliação inicial. Os valores em USD são pagos em pesos argentinos pelo câmbio oficial do Banco Nación no dia do pagamento.",
    },
    ru: {
        numberLocale: "ru-RU",
        total: "Общая стоимость лечения (USD)",
        deposit: "Аванс",
        depositOption: "%",
        count: "Количество платежей",
        countOption: "",
        times: "×",
        monthlyPayment: "Ежемесячный взнос",
        estimatedPayment: "Расчётный ежемесячный платёж",
        base: "Сумма в месяц без процентов",
        financing: "проценты",
        financed: "Всего с учётом рассрочки",
        interest: "Сумма процентов",
        note: "Расчёт ориентировочный, по фиксированной ставке 18% годовых. Окончательную смету вы получите после первичного осмотра. Суммы в USD оплачиваются в песо по официальному курсу Banco Nación в день оплаты.",
    },
};

interface CalculadoraFinanciacionProps {
    defaultMonto?: number;
    lang?: SiteLocale;
}

export default function CalculadoraFinanciacion({ defaultMonto = 3600, lang = "es" }: CalculadoraFinanciacionProps) {
    const copy = COPY[lang];
    const [precio, setPrecio] = useState(defaultMonto);
    const [anticipoPct, setAnticipoPct] = useState(50);
    const [cuotas, setCuotas] = useState(6);

    const calculo = useMemo(() => {
        const anticipo = precio * (anticipoPct / 100);
        const saldo = precio - anticipo;
        const interesMensual = TASA_ANUAL / 12;
        const cuota = saldo > 0 ? (saldo * interesMensual) / (1 - Math.pow(1 + interesMensual, -cuotas)) : 0;
        const deudaBaseMensual = cuotas > 0 ? saldo / cuotas : 0;
        const totalFinanciado = anticipo + cuota * cuotas;
        return {
            anticipo: Math.round(anticipo),
            saldo: Math.round(saldo),
            deudaBaseMensual: Math.round(deudaBaseMensual),
            cuota: Math.round(cuota),
            total: Math.round(totalFinanciado),
            interes: Math.round(totalFinanciado - precio),
        };
    }, [precio, anticipoPct, cuotas]);

    return (
        <div className="border border-oro/15 rounded-2xl p-8 bg-carbon-soft">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <div>
                        <label htmlFor="calc-precio" className="text-crema/70 font-manrope text-sm block mb-2">
                            {copy.total}
                        </label>
                        <input
                            id="calc-precio"
                            type="number"
                            value={precio}
                            onChange={(e) => setPrecio(Number(e.target.value) || 0)}
                            min={500}
                            step={100}
                            className="w-full bg-carbon border border-oro/20 rounded-xl px-4 py-3 text-crema font-manrope text-sm focus:border-oro/50 focus:outline-none"
                        />
                    </div>
                    <div>
                        <label htmlFor="calc-anticipo" className="text-crema/70 font-manrope text-sm block mb-2">
                            {copy.deposit}
                        </label>
                        <select
                            id="calc-anticipo"
                            value={anticipoPct}
                            onChange={(e) => setAnticipoPct(Number(e.target.value))}
                            className="w-full bg-carbon border border-oro/20 rounded-xl px-4 py-3 text-crema font-manrope text-sm focus:border-oro/50 focus:outline-none"
                        >
                            {[30, 50].map((percent) => (
                                <option key={percent} value={percent}>{`${percent}${copy.depositOption}`}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="calc-cuotas" className="text-crema/70 font-manrope text-sm block mb-2">
                            {copy.count}
                        </label>
                        <select
                            id="calc-cuotas"
                            value={cuotas}
                            onChange={(e) => setCuotas(Number(e.target.value))}
                            className="w-full bg-carbon border border-oro/20 rounded-xl px-4 py-3 text-crema font-manrope text-sm focus:border-oro/50 focus:outline-none"
                        >
                            {[3, 6, 12].map((count) => (
                                <option key={count} value={count}>{`${count}${copy.countOption}`}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="flex flex-col justify-center space-y-4">
                    <div className="border border-oro/10 rounded-xl p-5 bg-carbon">
                        <p className="text-crema/50 font-manrope text-xs uppercase tracking-widest mb-1">{copy.deposit} ({anticipoPct}%)</p>
                        <p className="text-crema font-manrope font-semibold text-2xl">${calculo.anticipo.toLocaleString(copy.numberLocale)} USD</p>
                    </div>
                    <div className="border border-oro/10 rounded-xl p-5 bg-carbon">
                        <p className="text-crema/50 font-manrope text-xs uppercase tracking-widest mb-1">{copy.monthlyPayment} ({cuotas}{copy.times})</p>
                        <p className="text-oro font-manrope font-semibold text-2xl">${calculo.cuota.toLocaleString(copy.numberLocale)} USD</p>
                    </div>
                    <div className="border border-oro/30 rounded-xl p-5 bg-oro/5">
                        <p className="text-oro/70 font-manrope text-xs uppercase tracking-widest mb-1">{copy.estimatedPayment}</p>
                        <p className="text-oro font-manrope font-semibold text-2xl">${calculo.cuota.toLocaleString(copy.numberLocale)} USD</p>
                        <p className="text-crema/40 font-manrope text-xs mt-2">
                            {copy.base}: ${calculo.deudaBaseMensual.toLocaleString(copy.numberLocale)} USD + {copy.financing}.
                        </p>
                    </div>
                    <div className="border border-oro/10 rounded-xl p-5 bg-carbon">
                        <p className="text-crema/50 font-manrope text-xs uppercase tracking-widest mb-1">{copy.financed}</p>
                        <p className="text-crema font-manrope font-semibold text-2xl">${calculo.total.toLocaleString(copy.numberLocale)} USD</p>
                    </div>
                    <div className="border border-oro/10 rounded-xl p-5 bg-carbon">
                        <p className="text-crema/50 font-manrope text-xs uppercase tracking-widest mb-1">{copy.interest}</p>
                        <p className="text-crema-muted font-manrope font-semibold text-lg">${calculo.interes.toLocaleString(copy.numberLocale)} USD</p>
                    </div>
                </div>
            </div>

            <p className="text-crema/35 font-manrope text-xs mt-6">
                * {copy.note}
            </p>
        </div>
    );
}
