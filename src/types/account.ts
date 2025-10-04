export type AccountType = 'CONTA_DEPOSITO_A_VISTA' | 'CONTA_POUPANCA' | 'CONTA_PAGAMENTO_PRE_PAGA';
export type AccountSubType = 'INDIVIDUAL' | 'CONJUNTA_SIMPLES' | 'CONJUNTA_SOLIDARIA';
export type CurrencyCode = 'BRL' | 'USD' | 'EUR';
export type TransactionType = 'CREDITO' | 'DEBITO';
export type TransactionStatus = 'AGENDADO' | 'LANCADO' | 'LIQUIDADO';

export interface Currency {
    amount: string;
    currency: CurrencyCode;
}

export interface Account {
    brandName: string;
    companyCnpj: string;
    type: AccountType;
    subtype: AccountSubType;
    compeCode: string;
    branchCode: string;
    number: string;
    checkDigit: string;
    accountId: string;
    status: 'AVAILABLE' | 'CLOSED';
    currency: CurrencyCode;
    accountHolder: {
        name: string;
        type: 'PESSOA_NATURAL' | 'PESSOA_JURIDICA';
        cpfCnpj: string;
    };
}

export interface AccountBalance {
    accountId: string;
    availableAmount: Currency;
    blockedAmount: Currency;
    automaticallyInvestedAmount: Currency;
    updateDateTime: string;
}

export interface Transaction {
    transactionId: string;
    completedAuthorisedPaymentType: string;
    creditDebitType: TransactionType;
    transactionName: string;
    type: string;
    amount: Currency;
    transactionDate: string;
    partieCnpjCpf?: string;
    partieName?: string;
    transactionStatus: TransactionStatus;
}

export interface OverdraftLimit {
    accountId: string;
    overdraftContractedLimit: Currency;
    overdraftUsedLimit: Currency;
    overdraftLimitUpdateDateTime: string;
}