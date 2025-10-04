import type {
    FinancingCharge,
    FinancingContract,
    FinancingFee,
    FinancingPayment,
    ReleasedInstalment,
    Warranty
} from '../types/financing.ts';

class FinancingService {
    private contracts: Map<string, FinancingContract>;
    private contractsByCustomer: Map<string, string[]>;

    constructor() {
        this.contracts = new Map();
        this.contractsByCustomer = new Map();
        this.initializeMockData();
    }

    private initializeMockData() {
        // Mock de taxas e encargos comuns
        const commonFees: FinancingFee[] = [
            {
                feeName: 'Taxa de Abertura',
                feeCode: 'OPENING_FEE',
                feeAmount: { amount: '1500.00', currency: 'BRL' },
                frequency: 'UNICA'
            }
        ];

        const commonCharges: FinancingCharge[] = [
            {
                chargeType: 'IOF',
                chargeAmount: { amount: '2500.00', currency: 'BRL' },
                frequency: 'UNICA'
            }
        ];

        // Mock de contratos
        const mockContracts: FinancingContract[] = [
            {
                contractId: 'financing1',
                brandName: 'Open Finance Fintech',
                companyCnpj: '12345678901234',
                productType: 'FINANCIAMENTO_VEICULO',
                contractDate: '2025-01-15',
                disbursementDate: '2025-01-16',
                contractAmount: { amount: '50000.00', currency: 'BRL' },
                instalment: {
                    totalNumber: 48,
                    typeNumberOfInstalments: 'MES',
                    paidInstalments: 9,
                    dueInstalments: 39,
                    pastDueInstalments: 0,
                    instalmentsAmount: { amount: '1250.00', currency: 'BRL' }
                },
                status: 'CONTRATADO',
                contractedFees: commonFees,
                contractedFinanceCharges: commonCharges,
                interestRates: [{
                    taxType: 'EFETIVA',
                    interestRateType: 'COMPOSTO',
                    monthlyRate: 1.2,
                    yearlyRate: 15.39
                }],
                contractedWarranties: [{
                    warrantyType: 'VEICULO',
                    warrantySubType: 'AUTOMOVEL',
                    warrantyAmount: { amount: '60000.00', currency: 'BRL' }
                }],
                releasedInstalments: [{
                    releaseId: 'release1',
                    releaseDate: '2025-01-16',
                    currency: 'BRL',
                    releaseAmount: { amount: '50000.00', currency: 'BRL' },
                    percentageReleased: 100
                }],
                amortizationScheduled: 'PRICE'
            },
            {
                contractId: 'financing2',
                brandName: 'Open Finance Fintech',
                companyCnpj: '12345678901234',
                productType: 'FINANCIAMENTO_BENS',
                contractDate: '2025-03-01',
                disbursementDate: '2025-03-02',
                contractAmount: { amount: '15000.00', currency: 'BRL' },
                instalment: {
                    totalNumber: 24,
                    typeNumberOfInstalments: 'MES',
                    paidInstalments: 6,
                    dueInstalments: 18,
                    pastDueInstalments: 0,
                    instalmentsAmount: { amount: '750.00', currency: 'BRL' }
                },
                status: 'CONTRATADO',
                contractedFees: commonFees,
                contractedFinanceCharges: commonCharges,
                interestRates: [{
                    taxType: 'EFETIVA',
                    interestRateType: 'COMPOSTO',
                    monthlyRate: 1.8,
                    yearlyRate: 23.87
                }],
                contractedWarranties: [{
                    warrantyType: 'BEM_FINANCIADO',
                    warrantySubType: 'MAQUINARIO',
                    warrantyAmount: { amount: '18000.00', currency: 'BRL' }
                }],
                amortizationScheduled: 'SAC'
            }
        ];

        // Associar contratos aos clientes e gerar pagamentos
        const customerCpf = '12345678901';
        const customerContracts: string[] = [];

        mockContracts.forEach(contract => {
            // Adicionar contrato
            this.contracts.set(contract.contractId, contract);
            customerContracts.push(contract.contractId);

            // Gerar pagamentos
            const payments = this.generateMockPayments(contract);
            contract.payments = payments;
        });

        this.contractsByCustomer.set(customerCpf, customerContracts);
    }

    private generateMockPayments(contract: FinancingContract): FinancingPayment[] {
        const payments: FinancingPayment[] = [];
        const instalment = contract.instalment;
        const instalmentAmount = instalment.instalmentsAmount;
        const startDate = new Date(contract.disbursementDate);

        let remainingAmount = Number(contract.contractAmount.amount);
        const monthlyPayment = Number(instalmentAmount.amount);

        for (let i = 1; i <= instalment.totalNumber; i++) {
            const dueDate = new Date(startDate);
            dueDate.setMonth(startDate.getMonth() + i);

            const isPaid = i <= (instalment.paidInstalments || 0);
            const payment: FinancingPayment = {
                paymentId: `payment-${contract.contractId}-${i}`,
                paymentDate: isPaid ? dueDate.toISOString().split('T')[0] : undefined,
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

    getFinancingContracts(cpfCnpj?: string): FinancingContract[] {
        if (!cpfCnpj) {
            return Array.from(this.contracts.values());
        }

        const customerContracts = this.contractsByCustomer.get(cpfCnpj) || [];
        return customerContracts.map(id => this.contracts.get(id)!);
    }

    getFinancingContract(contractId: string): FinancingContract | undefined {
        return this.contracts.get(contractId);
    }

    getFinancingPayments(
        contractId: string,
        fromDueDate?: string,
        toDueDate?: string
    ): FinancingPayment[] {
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

    getFinancingWarranties(contractId: string): Warranty[] {
        const contract = this.contracts.get(contractId);
        return contract?.contractedWarranties || [];
    }

    getFinancingReleases(contractId: string): ReleasedInstalment[] {
        const contract = this.contracts.get(contractId);
        return contract?.releasedInstalments || [];
    }
}

// Singleton instance
export const financingService = new FinancingService();