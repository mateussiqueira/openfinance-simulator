import { type Context } from 'koa';
import { investmentService } from '../../services/investmentService.ts';

export const investmentsPortfoliosPortfolioIdGet = async (ctx: Context) => {
    const { portfolioId } = ctx.params;

    if (!portfolioId) {
        ctx.status = 400;
        ctx.body = {
            errors: [{
                code: 'MISSING_PORTFOLIO_ID',
                title: 'ID do portfólio não informado',
                detail: 'O ID do portfólio é obrigatório'
            }]
        };
        return;
    }

    // Buscar portfólio
    const portfolio = investmentService.getInvestmentPortfolio(portfolioId);
    if (!portfolio) {
        ctx.status = 404;
        ctx.body = {
            errors: [{
                code: 'PORTFOLIO_NOT_FOUND',
                title: 'Portfólio não encontrado',
                detail: `Não foi encontrado um portfólio com o ID ${portfolioId}`
            }]
        };
        return;
    }

    const now = new Date();

    ctx.status = 200;
    ctx.body = {
        data: portfolio,
        links: {
            self: `/open-banking/investments/v1/portfolios/${portfolioId}`,
            first: `/open-banking/investments/v1/portfolios/${portfolioId}`,
            last: `/open-banking/investments/v1/portfolios/${portfolioId}`
        },
        meta: {
            totalRecords: 1,
            totalPages: 1,
            requestDateTime: now.toISOString()
        }
    };
};