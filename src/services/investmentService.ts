import type {
    InvestmentBalance,
    InvestmentPortfolio,
    InvestmentProduct,
    InvestmentTransaction,
    InvestmentType
} from '../types/investment.ts';

class InvestmentService {
    private products: Map<string, InvestmentProduct>;
    private balances: Map<string, InvestmentBalance[]>;
    private transactions: Map<string, InvestmentTransaction[]>;
    private portfolios: Map<string, InvestmentPortfolio>;

    constructor() {
        this.products = new Map();
        this.balances = new Map();
        this.transactions = new Map();
        this.portfolios = new Map();

        this.initializeMockData();
    }

    private initializeMockData() {
        // Mock Produtos de Investimento
        const mockProducts: InvestmentProduct[] = [
            {
                productId: 'CDB1',
                brandName: 'Open Finance Bank',
                companyCnpj: '12345678901234',
                name: 'CDB Pós-fixado',
                type: 'RENDA_FIXA',
                subtype: 'CDB',
                status: 'ATIVO',
                indexer: 'CDI',
                indexerRate: 110,
                minimumAmount: { amount: '1000.00', currency: 'BRL' },
                riskGrade: 'BAIXO',
                maturityDate: '2026-10-04'
            },
            {
                productId: 'TD1',
                brandName: 'Open Finance Bank',
                companyCnpj: '12345678901234',
                name: 'Tesouro IPCA+',
                type: 'RENDA_FIXA',
                subtype: 'TESOURO_DIRETO',
                status: 'ATIVO',
                indexer: 'IPCA',
                indexerRate: 5.75,
                minimumAmount: { amount: '100.00', currency: 'BRL' },
                riskGrade: 'MUITO_BAIXO',
                maturityDate: '2028-10-04'
            }
        ];

        mockProducts.forEach(product => {
            this.products.set(product.productId, product);

            // Mock Saldos
            const balances: InvestmentBalance[] = [{
                investmentId: product.productId,
                quantity: product.subtype === 'TESOURO_DIRETO' ? 5 : undefined,
                unitPrice: product.subtype === 'TESOURO_DIRETO' ?
                    { amount: '1200.00', currency: 'BRL' } : undefined,
                totalValue: {
                    amount: product.subtype === 'TESOURO_DIRETO' ?
                        '6000.00' : '10000.00',
                    currency: 'BRL'
                },
                purchaseDate: '2025-01-15',
                maturityDate: product.maturityDate,
                profitability: {
                    rate: product.indexerRate || 0,
                    indexer: product.indexer || 'PRE_FIXADO'
                }
            }];
            this.balances.set(product.productId, balances);

            // Mock Transações
            const transactions: InvestmentTransaction[] = [
                {
                    transactionId: `trx-${product.productId}-1`,
                    investmentId: product.productId,
                    transactionType: 'APLICACAO',
                    transactionDate: '2025-01-15',
                    quantity: product.subtype === 'TESOURO_DIRETO' ? 5 : undefined,
                    unitPrice: product.subtype === 'TESOURO_DIRETO' ?
                        { amount: '1000.00', currency: 'BRL' } : undefined,
                    transactionAmount: { amount: '5000.00', currency: 'BRL' },
                    indexer: product.indexer,
                    indexerRate: product.indexerRate
                }
            ];
            this.transactions.set(product.productId, transactions);
        });

        // Mock Portfolios por tipo de investimento
        const portfolioTypes: InvestmentType[] = ['RENDA_FIXA'];
        portfolioTypes.forEach(type => {
            const typeProducts = mockProducts.filter(p => p.type === type);
            const portfolio: InvestmentPortfolio = {
                portfolioId: `portfolio-${type}`,
                brandName: 'Open Finance Bank',
                companyCnpj: '12345678901234',
                investmentType: type,
                totalValue: {
                    amount: '16000.00',
                    currency: 'BRL'
                },
                products: typeProducts,
                balances: typeProducts.flatMap(p => this.balances.get(p.productId) || [])
            };
            this.portfolios.set(type, portfolio);
        });
    }

    getInvestmentPortfolios(cpfCnpj?: string): InvestmentPortfolio[] {
        return Array.from(this.portfolios.values())
            .filter(portfolio => !cpfCnpj || portfolio.companyCnpj === cpfCnpj);
    }

    getInvestmentPortfolio(portfolioId: string): InvestmentPortfolio | undefined {
        return this.portfolios.get(portfolioId);
    }

    getInvestmentProduct(productId: string): InvestmentProduct | undefined {
        return this.products.get(productId);
    }

    getInvestmentBalances(productId: string): InvestmentBalance[] {
        return this.balances.get(productId) || [];
    }

    getInvestmentTransactions(
        productId: string,
        fromDate?: string,
        toDate?: string
    ): InvestmentTransaction[] {
        const transactions = this.transactions.get(productId) || [];

        if (!fromDate && !toDate) return transactions;

        return transactions.filter(trx => {
            const trxDate = new Date(trx.transactionDate);
            const isAfterFrom = !fromDate || trxDate >= new Date(fromDate);
            const isBeforeTo = !toDate || trxDate <= new Date(toDate);
            return isAfterFrom && isBeforeTo;
        });
    }
}

// Singleton instance
export const investmentService = new InvestmentService();