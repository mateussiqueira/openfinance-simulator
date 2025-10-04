import type {
    CreditCard,
    CreditCardBill,
    CreditCardLimits,
    CreditCardTransaction
} from '../types/creditCard.ts';

class CreditCardService {
    private cards: Map<string, CreditCard>;
    private bills: Map<string, CreditCardBill[]>;
    private limits: Map<string, CreditCardLimits[]>;
    private transactions: Map<string, CreditCardTransaction[]>;

    constructor() {
        this.cards = new Map();
        this.bills = new Map();
        this.limits = new Map();
        this.transactions = new Map();

        this.initializeMockData();
    }

    private initializeMockData() {
        // Mock Credit Cards
        const mockCards: CreditCard[] = [
            {
                creditCardAccountId: 'card1',
                brandName: 'Open Finance Bank',
                companyCnpj: '12345678901234',
                name: 'Cartão Ouro',
                productType: 'GOLD',
                productAdditionalInfo: 'Cartão com benefícios exclusivos',
                creditCardNetwork: 'VISA',
                status: 'AVAILABLE',
                paymentMethod: 'DEBITO_CONTA'
            },
            {
                creditCardAccountId: 'card2',
                brandName: 'Open Finance Bank',
                companyCnpj: '12345678901234',
                name: 'Cartão Platinum',
                productType: 'PLATINUM',
                productAdditionalInfo: 'Cartão premium com milhas',
                creditCardNetwork: 'MASTERCARD',
                status: 'AVAILABLE',
                paymentMethod: 'DEBITO_CONTA'
            }
        ];

        // Adiciona cartões
        mockCards.forEach(card => {
            this.cards.set(card.creditCardAccountId, card);

            // Inicializa limites para cada cartão
            const limits: CreditCardLimits[] = [{
                creditCardAccountId: card.creditCardAccountId,
                limitType: 'TOTAL',
                consolidationType: 'CONSOLIDADO',
                identificationNumber: card.creditCardAccountId,
                lineName: card.name,
                lineType: 'CREDITO_A_VISTA',
                limitAmount: { amount: card.productType === 'PLATINUM' ? '25000.00' : '10000.00', currency: 'BRL' },
                usedAmount: { amount: '0.00', currency: 'BRL' },
                availableAmount: { amount: card.productType === 'PLATINUM' ? '25000.00' : '10000.00', currency: 'BRL' }
            }];
            this.limits.set(card.creditCardAccountId, limits);
        });

        // Inicializa faturas e transações para cada cartão
        mockCards.forEach(card => {
            // Faturas
            const bills: CreditCardBill[] = [
                {
                    billId: `bill-${card.creditCardAccountId}`,
                    dueDate: '2025-10-10',
                    billTotalAmount: { amount: '0.00', currency: 'BRL' },
                    billMinimumAmount: { amount: '0.00', currency: 'BRL' },
                    isInstalment: false,
                    status: 'OPEN',
                    financeCharges: [{
                        type: 'JUROS',
                        amount: { amount: '0.00', currency: 'BRL' }
                    }],
                    payments: []
                }
            ];
            this.bills.set(card.creditCardAccountId, bills);

            // Transações
            const transactions: CreditCardTransaction[] = [
                {
                    transactionId: `trx-${card.creditCardAccountId}-1`,
                    identificationNumber: card.creditCardAccountId,
                    lineName: card.name,
                    transactionName: 'Supermercado ABC',
                    billId: `bill-${card.creditCardAccountId}`,
                    creditDebitType: 'DEBITO',
                    transactionType: 'PAGAMENTO',
                    paymentType: 'A_VISTA',
                    transactionAmount: { amount: card.productType === 'PLATINUM' ? '1000.00' : '500.00', currency: 'BRL' },
                    transactionCurrency: 'BRL',
                    transactionDate: '2025-10-01',
                    billPostDate: '2025-10-01'
                },
                {
                    transactionId: `trx-${card.creditCardAccountId}-2`,
                    identificationNumber: card.creditCardAccountId,
                    lineName: card.name,
                    transactionName: 'Shopping XYZ',
                    billId: `bill-${card.creditCardAccountId}`,
                    creditDebitType: 'DEBITO',
                    transactionType: 'PAGAMENTO',
                    paymentType: 'PARCELADO',
                    transactionAmount: { amount: card.productType === 'PLATINUM' ? '2000.00' : '1000.00', currency: 'BRL' },
                    transactionCurrency: 'BRL',
                    transactionDate: '2025-10-02',
                    billPostDate: '2025-10-02',
                    installments: {
                        numberOfInstallments: 10,
                        installmentAmount: { amount: card.productType === 'PLATINUM' ? '200.00' : '100.00', currency: 'BRL' },
                        installmentFrequency: 'MENSAL'
                    }
                }
            ];
            this.transactions.set(card.creditCardAccountId, transactions);
        });
    }

    getCreditCards(cpfCnpj?: string): CreditCard[] {
        return Array.from(this.cards.values())
            .filter(card => !cpfCnpj || card.companyCnpj === cpfCnpj);
    }

    getCreditCard(creditCardId: string): CreditCard | undefined {
        return this.cards.get(creditCardId);
    }

    getCreditCardBills(creditCardId: string): CreditCardBill[] {
        return this.bills.get(creditCardId) || [];
    }

    getCreditCardLimits(creditCardId: string): CreditCardLimits[] {
        return this.limits.get(creditCardId) || [];
    }

    getCreditCardTransactions(
        creditCardId: string,
        fromDate?: string,
        toDate?: string,
        filters: {
            payeeMCC?: string;
            transactionType?: string;
        } = {}
    ): CreditCardTransaction[] {
        const transactions = this.transactions.get(creditCardId) || [];

        return transactions.filter(trx => {
            // Filtro de data
            const trxDate = new Date(trx.transactionDate);
            const isAfterFrom = !fromDate || trxDate >= new Date(fromDate);
            const isBeforeTo = !toDate || trxDate <= new Date(toDate);

            // Filtros adicionais
            const matchesMCC = !filters.payeeMCC || trx.payeeMCC === filters.payeeMCC;
            const matchesType = !filters.transactionType || trx.transactionType === filters.transactionType;

            return isAfterFrom && isBeforeTo && matchesMCC && matchesType;
        });
    }
}

// Singleton instance
export const creditCardService = new CreditCardService();