import { type Currency } from './account.ts';

export type FinancingType =
    | 'FINANCIAMENTO_IMOBILIARIO'
    | 'FINANCIAMENTO_VEICULO'
    | 'FINANCIAMENTO_BENS'
    | 'MICROCREDITO';

export type FinancingStatus =
    | 'CONTRATADO'
    | 'QUITADO'
    | 'RENEGOCIADO';

export type TaxType =
    | 'NOMINAL'
    | 'EFETIVA';

export type InterestRateType =
    | 'SIMPLES'
    | 'COMPOSTO';

export type AmortizationType =
    | 'SAC'
    | 'PRICE'
    | 'OUTROS';

export interface FinancingFee {
    feeName: string;
    feeCode: string;
    feeAmount: Currency;
    frequency: 'UNICA' | 'POR_PARCELA';
}

export interface FinancingCharge {
    chargeType: string;
    chargeAmount: Currency;
    frequency: 'UNICA' | 'POR_PARCELA';
}

export interface InterestRate {
    taxType: TaxType;
    interestRateType: InterestRateType;
    monthlyRate: number;
    yearlyRate: number;
}

export interface Warranty {
    warrantyType: string;
    warrantySubType: string;
    warrantyAmount: Currency;
}

export interface ReleasedInstalment {
    releaseId: string;
    releaseDate: string;
    currency: string;
    releaseAmount: Currency;
    percentageReleased?: number;
}

export interface FinancingPayment {
    paymentId: string;
    paymentDate?: string;
    paymentAmount: Currency;
    dueDate: string;
    instalment: number;
    contractRemainingDays?: number;
    contractRemainingAmount?: Currency;
    balanceAmount?: Currency;
}

export interface FinancingContract {
    contractId: string;
    brandName: string;
    companyCnpj: string;
    productType: FinancingType;
    productSubType?: string;
    ipocCode?: string;
    contractDate: string;
    disbursementDate: string;
    settlementDate?: string;
    contractAmount: Currency;
    instalment: {
        totalNumber: number;
        typeNumberOfInstalments: 'DIA' | 'SEMANA' | 'MES' | 'ANO';
        paidInstalments?: number;
        dueInstalments?: number;
        pastDueInstalments?: number;
        instalmentsAmount: Currency;
    };
    status: FinancingStatus;
    contractedFees?: FinancingFee[];
    contractedFinanceCharges?: FinancingCharge[];
    interestRates: InterestRate[];
    contractedWarranties?: Warranty[];
    releasedInstalments?: ReleasedInstalment[];
    payments?: FinancingPayment[];
    amortizationScheduled?: AmortizationType;
    cnpjConsignee?: string;
    interestMoratoryRate?: number;
    lateFeeRate?: number;
}