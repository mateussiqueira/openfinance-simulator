import { type Context } from 'koa';
import { financingService } from '../../services/financingService.ts';

export const financingsContractsContractIdGet = async (ctx: Context) => {
    const { contractId } = ctx.params;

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

    // Buscar contrato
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

    const now = new Date();

    ctx.status = 200;
    ctx.body = {
        data: {
            requestDateTime: now.toISOString(),
            contract
        },
        links: {
            self: `/open-banking/financings/v2/contracts/${contractId}`,
            first: `/open-banking/financings/v2/contracts/${contractId}`,
            last: `/open-banking/financings/v2/contracts/${contractId}`
        },
        meta: {
            totalRecords: 1,
            totalPages: 1,
            requestDateTime: now.toISOString()
        }
    };
};