import { type Currency } from './account.ts';

export type NetworkName = 'VISA' | 'MASTERCARD' | 'ELO' | 'AMEX' | 'HIPERCARD';
export type CreditCardStatus = 'AVAILABLE' | 'BLOCKED' | 'CANCELED' | 'FROZEN';
export type BillStatus = 'OPEN' | 'CLOSED' | 'OVERDUE';

export interface CreditCard {
    creditCardAccountId: string;
    brandName: string;
    companyCnpj: string;
    name: string;
    productType: string;
    productAdditionalInfo?: string;
    creditCardNetwork: NetworkName;
    networkAdditionalInfo?: string;
    status: CreditCardStatus;
    paymentMethod: 'DEBITO_CONTA' | 'BOLETO';
}

export interface CreditCardBill {
    billId: string;
    dueDate: string;
    billTotalAmount: Currency;
    billMinimumAmount: Currency;
    isInstalment: boolean;
    financeCharges?: Array<{
        type: string;
        amount: Currency;
    }>;
    payments?: Array<{
        paymentDate: string;
        paymentMode: string;
        paymentAmount: Currency;
    }>;
    status: BillStatus;
}

export interface CreditCardLimits {
    creditCardAccountId: string;
    limitType: 'TOTAL' | 'DOMESTIC' | 'INTERNATIONAL';
    consolidationType: 'CONSOLIDADO' | 'INDIVIDUAL_LIMITE';
    identificationNumber: string;
    lineName: string;
    lineType: string;
    limitAmount: Currency;
    usedAmount: Currency;
    availableAmount: Currency;
}

export interface CreditCardTransaction {
    transactionId: string;
    identificationNumber: string;
    lineName: string;
    transactionName: string;
    billId: string;
    creditDebitType: 'CREDITO' | 'DEBITO';
    transactionType: string;
    paymentType: string;
    feeType?: string;
    feeAmount?: Currency;
    otherCreditsType?: string;
    otherCreditsAmount?: Currency;
    transactionAmount: Currency;
    transactionCurrency: string;
    transactionDate: string;
    billPostDate: string;
    payeeMCC?: string;
    installments?: {
        numberOfInstallments: number;
        installmentAmount: Currency;
        installmentFrequency: string;
    };
}