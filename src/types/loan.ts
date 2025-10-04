import { type Currency } from './account.ts';

export type LoanType =
    | 'EMPRESTIMO_PESSOAL'
    | 'EMPRESTIMO_CONSIGNADO'
    | 'HOME_EQUITY'
    | 'CREDITO_ROTATIVO';

export type LoanStatus =
    | 'CONTRATADO'
    | 'QUITADO'
    | 'RENEGOCIADO';

export type InterestRateType =
    | 'SIMPLES'
    | 'COMPOSTO';

export type TaxType =
    | 'NOMINAL'
    | 'EFETIVA';

export type AmortizationType =
    | 'SAC'
    | 'PRICE'
    | 'OUTROS';

export interface ContractedFee {
    feeName: string;
    feeCode: string;
    feeAmount: Currency;
    frequency: 'UNICA' | 'POR_PARCELA';
}

export interface ContractedFinanceCharge {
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
    warrantyAmount: Currency;
}

export interface LoanPayment {
    paymentId: string;
    paymentDate: string;
    paymentAmount: Currency;
    dueDate: string;
    instalment: number;
    contractRemainingDays?: number;
    contractRemainingAmount?: Currency;
    balanceAmount?: Currency;
}

export interface LoanContract {
    contractId: string;
    brandName: string;
    companyCnpj: string;
    productType: LoanType;
    productSubType?: string;
    contractDate: string;
    disbursementDate: string;
    settlementDate?: string;
    contractAmount: Currency;
    instalment: {
        totalNumber: number;
        paidNumber?: number;
        dueNumber?: number;
        pastDueNumber?: number;
        instalmentsAmount: Currency;
    };
    status: LoanStatus;
    disbursementIds?: string[];
    contractedFees?: ContractedFee[];
    contractedFinanceCharges?: ContractedFinanceCharge[];
    interestRates: InterestRate[];
    contractedWarranties?: Warranty[];
    payments?: LoanPayment[];
    amortizationType?: AmortizationType;
    cnpjConsignee?: string;
    interestMoratoryRate?: number;
    lateFeeRate?: number;
}