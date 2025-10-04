import type {
    ContractedFee,
    ContractedFinanceCharge,
    InterestRate,
    LoanContract,
    LoanPayment,
    Warranty
} from '../types/loan.ts';

class LoanService {
    private contracts: Map<string, LoanContract>;
    private contractsByCustomer: Map<string, string[]>;

    constructor() {
        this.contracts = new Map();
        this.contractsByCustomer = new Map();
        this.initializeMockData();
    }

    private initializeMockData() {
        // Mock de taxas e encargos comuns
        const commonFees: ContractedFee[] = [
            {
                feeName: 'Taxa de Abertura',
                feeCode: 'OPENING_FEE',
                feeAmount: { amount: '150.00', currency: 'BRL' },
                frequency: 'UNICA'
            }
        ];

        const commonCharges: ContractedFinanceCharge[] = [
            {
                chargeType: 'IOF',
                chargeAmount: { amount: '250.00', currency: 'BRL' },
                frequency: 'UNICA'
            }
        ];

        const commonRates: InterestRate[] = [
            {
                taxType: 'EFETIVA',
                interestRateType: 'COMPOSTO',
                monthlyRate: 1.5,
                yearlyRate: 19.56
            }
        ];

        // Mock de contratos
        const mockContracts: LoanContract[] = [
            {
                contractId: 'loan1',
                brandName: 'Open Finance Fintech',
                companyCnpj: '12345678901234',
                productType: 'EMPRESTIMO_PESSOAL',
                contractDate: '2025-01-15',
                disbursementDate: '2025-01-16',
                contractAmount: { amount: '10000.00', currency: 'BRL' },
                instalment: {
                    totalNumber: 12,
                    paidNumber: 9,
                    dueNumber: 3,
                    pastDueNumber: 0,
                    instalmentsAmount: { amount: '916.67', currency: 'BRL' }
                },
                status: 'CONTRATADO',
                contractedFees: commonFees,
                contractedFinanceCharges: commonCharges,
                interestRates: commonRates,
                amortizationType: 'PRICE',
                interestMoratoryRate: 1.0,
                lateFeeRate: 2.0
            },
            {
                contractId: 'loan2',
                brandName: 'Open Finance Fintech',
                companyCnpj: '12345678901234',
                productType: 'CREDITO_ROTATIVO',
                contractDate: '2025-03-01',
                disbursementDate: '2025-03-02',
                contractAmount: { amount: '5000.00', currency: 'BRL' },
                instalment: {
                    totalNumber: 6,
                    paidNumber: 4,
                    dueNumber: 2,
                    pastDueNumber: 0,
                    instalmentsAmount: { amount: '916.67', currency: 'BRL' }
                },
                status: 'CONTRATADO',
                contractedFees: commonFees,
                contractedFinanceCharges: commonCharges,
                interestRates: [
                    {
                        taxType: 'EFETIVA',
                        interestRateType: 'COMPOSTO',
                        monthlyRate: 2.5,
                        yearlyRate: 34.49
                    }
                ],
                amortizationType: 'SAC',
                interestMoratoryRate: 1.0,
                lateFeeRate: 2.0
            }
        ];

        // Associar contratos aos clientes
        const customerCpf = '12345678901';
        const customerContracts: string[] = [];

        mockContracts.forEach(contract => {
            this.contracts.set(contract.contractId, contract);
            customerContracts.push(contract.contractId);

            // Gerar pagamentos para cada contrato
            const payments = this.generateMockPayments(contract);
            contract.payments = payments;
        });

        this.contractsByCustomer.set(customerCpf, customerContracts);
    }

    private generateMockPayments(contract: LoanContract): LoanPayment[] {
        const payments: LoanPayment[] = [];
        const instalment = contract.instalment;
        const instalmentAmount = instalment.instalmentsAmount;
        const startDate = new Date(contract.disbursementDate);

        let remainingAmount = Number(contract.contractAmount.amount);
        const monthlyPayment = Number(instalmentAmount.amount);

        for (let i = 1; i <= instalment.totalNumber; i++) {
            const dueDate = new Date(startDate);
            dueDate.setMonth(startDate.getMonth() + i);

            const isPaid = i <= (instalment.paidNumber || 0);
            const payment: LoanPayment = {
                paymentId: `payment-${contract.contractId}-${i}`,
                paymentDate: isPaid ? dueDate.toISOString().split('T')[0] : '',
                dueDate: dueDate.toISOString().split('T')[0],
                paymentAmount: { amount: monthlyPayment.toFixed(2), currency: 'BRL' },
                instalment: i,
                contractRemainingDays: (instalment.totalNumber - i) * 30,
                contractRemainingAmount: {
                    amount: remainingAmount.toFixed(2),
                    currency: 'BRL'
                }
            };

            if (isPaid) {
                remainingAmount -= monthlyPayment;
                payment.balanceAmount = {
                    amount: remainingAmount.toFixed(2),
                    currency: 'BRL'
                };
            }

            payments.push(payment);
        }

        return payments;
    }

    getLoanContracts(cpfCnpj?: string): LoanContract[] {
        if (!cpfCnpj) {
            return Array.from(this.contracts.values());
        }

        const customerContracts = this.contractsByCustomer.get(cpfCnpj) || [];
        return customerContracts.map(id => this.contracts.get(id)!);
    }

    getLoanContract(contractId: string): LoanContract | undefined {
        return this.contracts.get(contractId);
    }

    getLoanPayments(
        contractId: string,
        fromDueDate?: string,
        toDueDate?: string
    ): LoanPayment[] {
        const contract = this.contracts.get(contractId);
        if (!contract || !contract.payments) return [];

        if (!fromDueDate && !toDueDate) return contract.payments;

        return contract.payments.filter(payment => {
            const dueDate = new Date(payment.dueDate);
            const isAfterFrom = !fromDueDate || dueDate >= new Date(fromDueDate);
            const isBeforeTo = !toDueDate || dueDate <= new Date(toDueDate);
            return isAfterFrom && isBeforeTo;
        });
    }

    getLoanWarranties(contractId: string): Warranty[] {
        const contract = this.contracts.get(contractId);
        return contract?.contractedWarranties || [];
    }
}

// Singleton instance
export const loanService = new LoanService();