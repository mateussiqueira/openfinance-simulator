import type { Account, AccountBalance, OverdraftLimit, Transaction } from '../types/account.ts';

class AccountService {
    private accounts: Map<string, Account>;
    private balances: Map<string, AccountBalance>;
    private transactions: Map<string, Transaction[]>;
    private overdraftLimits: Map<string, OverdraftLimit>;

    constructor() {
        this.accounts = new Map();
        this.balances = new Map();
        this.transactions = new Map();
        this.overdraftLimits = new Map();

        // Inicializa dados de exemplo
        this.initializeMockData();
    }

    private initializeMockData() {
        // Mock Account
        const accountId = 'acc123';
        const account: Account = {
            brandName: 'Openfinance Bank',
            companyCnpj: '12345678901234',
            type: 'CONTA_DEPOSITO_A_VISTA',
            subtype: 'INDIVIDUAL',
            compeCode: '001',
            branchCode: '0001',
            number: '1234567',
            checkDigit: '8',
            accountId,
            status: 'AVAILABLE',
            currency: 'BRL',
            accountHolder: {
                name: 'João da Silva',
                type: 'PESSOA_NATURAL',
                cpfCnpj: '12345678900'
            }
        };
        this.accounts.set(accountId, account);

        // Mock Balance
        const balance: AccountBalance = {
            accountId,
            availableAmount: { amount: '1000.00', currency: 'BRL' },
            blockedAmount: { amount: '0.00', currency: 'BRL' },
            automaticallyInvestedAmount: { amount: '0.00', currency: 'BRL' },
            updateDateTime: new Date().toISOString()
        };
        this.balances.set(accountId, balance);

        // Mock Transactions
        const transactions: Transaction[] = [
            {
                transactionId: 'trx123',
                completedAuthorisedPaymentType: 'PIX',
                creditDebitType: 'CREDITO',
                transactionName: 'Transferência recebida',
                type: 'PIX',
                amount: { amount: '500.00', currency: 'BRL' },
                transactionDate: new Date().toISOString(),
                partieName: 'Maria Santos',
                transactionStatus: 'LIQUIDADO'
            },
            {
                transactionId: 'trx124',
                completedAuthorisedPaymentType: 'TED',
                creditDebitType: 'DEBITO',
                transactionName: 'Transferência enviada',
                type: 'TED',
                amount: { amount: '300.00', currency: 'BRL' },
                transactionDate: new Date().toISOString(),
                partieName: 'José Oliveira',
                transactionStatus: 'LIQUIDADO'
            }
        ];
        this.transactions.set(accountId, transactions);

        // Mock Overdraft Limit
        const overdraftLimit: OverdraftLimit = {
            accountId,
            overdraftContractedLimit: { amount: '1000.00', currency: 'BRL' },
            overdraftUsedLimit: { amount: '0.00', currency: 'BRL' },
            overdraftLimitUpdateDateTime: new Date().toISOString()
        };
        this.overdraftLimits.set(accountId, overdraftLimit);
    }

    getAccounts(cpfCnpj?: string): Account[] {
        const accounts = Array.from(this.accounts.values());
        if (cpfCnpj) {
            return accounts.filter(acc => acc.accountHolder.cpfCnpj === cpfCnpj);
        }
        return accounts;
    }

    getAccount(accountId: string): Account | undefined {
        return this.accounts.get(accountId);
    }

    getBalance(accountId: string): AccountBalance | undefined {
        return this.balances.get(accountId);
    }

    getTransactions(accountId: string, fromDate?: string, toDate?: string): Transaction[] {
        const transactions = this.transactions.get(accountId) || [];
        if (!fromDate && !toDate) return transactions;

        return transactions.filter(trx => {
            const trxDate = new Date(trx.transactionDate);
            const isAfterFrom = !fromDate || trxDate >= new Date(fromDate);
            const isBeforeTo = !toDate || trxDate <= new Date(toDate);
            return isAfterFrom && isBeforeTo;
        });
    }

    getOverdraftLimit(accountId: string): OverdraftLimit | undefined {
        return this.overdraftLimits.get(accountId);
    }
}

// Singleton instance
export const accountService = new AccountService();