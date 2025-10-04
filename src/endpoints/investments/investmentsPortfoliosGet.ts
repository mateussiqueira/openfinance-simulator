import { type Context } from 'koa';
import { investmentService } from '../../services/investmentService.ts';

export const investmentsPortfoliosGet = async (ctx: Context) => {
    const { cpf, cnpj } = ctx.query;
    const now = new Date();

    // Verificar se foi fornecido CPF ou CNPJ
    if (!cpf && !cnpj) {
        ctx.status = 400;
        ctx.body = {
            errors: [{
                code: 'MISSING_IDENTIFICATION',
                title: 'Identificação não informada',
                detail: 'É necessário informar CPF ou CNPJ'
            }]
        };
        return;
    }

    // Validar formato do CPF/CNPJ
    const cpfCnpj = cpf || cnpj;
    if (!/^\d{11}$/.test(cpfCnpj as string) && !/^\d{14}$/.test(cpfCnpj as string)) {
        ctx.status = 400;
        ctx.body = {
            errors: [{
                code: 'INVALID_IDENTIFICATION',
                title: 'Identificação inválida',
                detail: 'CPF deve ter 11 dígitos ou CNPJ deve ter 14 dígitos'
            }]
        };
        return;
    }

    // Buscar portfólios
    const portfolios = investmentService.getInvestmentPortfolios(cpfCnpj as string);

    ctx.status = 200;
    ctx.body = {
        data: portfolios,
        links: {
            self: '/open-banking/investments/v1/portfolios',
            first: '/open-banking/investments/v1/portfolios',
            last: '/open-banking/investments/v1/portfolios'
        },
        meta: {
            totalRecords: portfolios.length,
            totalPages: 1,
            requestDateTime: now.toISOString()
        }
    };
};