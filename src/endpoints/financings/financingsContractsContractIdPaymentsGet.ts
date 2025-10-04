import { type Context } from 'koa';
import { financingService } from '../../services/financingService.ts';

export const financingsContractsContractIdPaymentsGet = async (ctx: Context) => {
    const { contractId } = ctx.params;
    const { fromDueDate, toDueDate } = ctx.query;

    if (!contractId) {
        ctx.status = 400;
        ctx.body = {
            errors: [{
                code: 'MISSING_CONTRACT_ID',
                title: 'ID do contrato não informado',
                detail: 'O ID do contrato é obrigatório'
            }]
        };
        return;
    }

    // Validar datas se fornecidas
    if (fromDueDate && !/^\d{4}-\d{2}-\d{2}$/.test(fromDueDate as string)) {
        ctx.status = 400;
        ctx.body = {
            errors: [{
                code: 'INVALID_DATE_FORMAT',
                title: 'Formato de data inválido',
                detail: 'A data inicial deve estar no formato YYYY-MM-DD'
            }]
        };
        return;
    }

    if (toDueDate && !/^\d{4}-\d{2}-\d{2}$/.test(toDueDate as string)) {
        ctx.status = 400;
        ctx.body = {
            errors: [{
                code: 'INVALID_DATE_FORMAT',
                title: 'Formato de data inválido',
                detail: 'A data final deve estar no formato YYYY-MM-DD'
            }]
        };
        return;
    }

    // Verificar se o contrato existe
    const contract = financingService.getFinancingContract(contractId);
    if (!contract) {
        ctx.status = 404;
        ctx.body = {
            errors: [{
                code: 'CONTRACT_NOT_FOUND',
                title: 'Contrato não encontrado',
                detail: `Não foi encontrado um contrato com o ID ${contractId}`
            }]
        };
        return;
    }

    // Buscar pagamentos
    const payments = financingService.getFinancingPayments(
        contractId,
        fromDueDate as string,
        toDueDate as string
    );

    const now = new Date();

    ctx.status = 200;
    ctx.body = {
        data: {
            requestDateTime: now.toISOString(),
            contractId,
            brandName: contract.brandName,
            productName: contract.productType,
            productType: contract.productType,
            contractAmount: contract.contractAmount,
            disbursementDate: contract.disbursementDate,
            dueInstalments: contract.instalment.dueInstalments,
            paidInstalments: contract.instalment.paidInstalments,
            pastDueInstalments: contract.instalment.pastDueInstalments,
            payments
        },
        links: {
            self: `/open-banking/financings/v2/contracts/${contractId}/payments`,
            first: `/open-banking/financings/v2/contracts/${contractId}/payments`,
            last: `/open-banking/financings/v2/contracts/${contractId}/payments`
        },
        meta: {
            totalRecords: payments.length,
            totalPages: 1,
            requestDateTime: now.toISOString()
        }
    };
};