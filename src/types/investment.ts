import { type Currency } from './account.ts';

export type InvestmentType =
    | 'RENDA_FIXA'
    | 'RENDA_VARIAVEL'
    | 'FUNDOS_INVESTIMENTO'
    | 'PREVIDENCIA';

export type FixedIncomeType =
    | 'CDB'
    | 'RDB'
    | 'LCI'
    | 'LCA'
    | 'CRI'
    | 'CRA'
    | 'DEBENTURES'
    | 'TESOURO_DIRETO';

export type InvestmentStatus =
    | 'ATIVO'
    | 'BLOQUEADO'
    | 'ENCERRADO';

export type InvestmentIndexer =
    | 'PRE_FIXADO'
    | 'POS_FIXADO'
    | 'IPCA'
    | 'IGP_M'
    | 'CDI';

export interface InvestmentProduct {
    productId: string;
    brandName: string;
    companyCnpj: string;
    name: string;
    type: InvestmentType;
    subtype?: FixedIncomeType;
    status: InvestmentStatus;
    indexer?: InvestmentIndexer;
    indexerRate?: number;
    minimumAmount?: Currency;
    riskGrade?: string;
    maturityDate?: string;
}

export interface InvestmentBalance {
    investmentId: string;
    quantity?: number;
    unitPrice?: Currency;
    totalValue: Currency;
    purchaseDate: string;
    maturityDate?: string;
    profitability?: {
        rate: number;
        indexer: InvestmentIndexer;
    };
}

export interface InvestmentTransaction {
    transactionId: string;
    investmentId: string;
    transactionType: 'APLICACAO' | 'RESGATE' | 'VENCIMENTO';
    transactionDate: string;
    quantity?: number;
    unitPrice?: Currency;
    transactionAmount: Currency;
    indexer?: InvestmentIndexer;
    indexerRate?: number;
}

export interface InvestmentPortfolio {
    portfolioId: string;
    brandName: string;
    companyCnpj: string;
    investmentType: InvestmentType;
    totalValue: Currency;
    products: InvestmentProduct[];
    balances: InvestmentBalance[];
}