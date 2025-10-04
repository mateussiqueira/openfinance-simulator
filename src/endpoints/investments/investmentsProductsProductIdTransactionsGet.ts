import { type Context } from 'koa';
import { investmentService } from '../../services/investmentService.ts';

export const investmentsProductsProductIdTransactionsGet = async (ctx: Context) => {
    const { productId } = ctx.params;
    const { fromTransactionDate, toTransactionDate } = ctx.query;

    if (!productId) {
        ctx.status = 400;
        ctx.body = {
            errors: [{
                code: 'MISSING_PRODUCT_ID',
                title: 'ID do produto não informado',
                detail: 'O ID do produto é obrigatório'
            }]
        };
        return;
    }

    // Validar datas se fornecidas
    if (fromTransactionDate && !/^\d{4}-\d{2}-\d{2}$/.test(fromTransactionDate as string)) {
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

    if (toTransactionDate && !/^\d{4}-\d{2}-\d{2}$/.test(toTransactionDate as string)) {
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

    // Verificar se o produto existe
    const product = investmentService.getInvestmentProduct(productId);
    if (!product) {
        ctx.status = 404;
        ctx.body = {
            errors: [{
                code: 'PRODUCT_NOT_FOUND',
                title: 'Produto não encontrado',
                detail: `Não foi encontrado um produto com o ID ${productId}`
            }]
        };
        return;
    }

    // Buscar transações
    const transactions = investmentService.getInvestmentTransactions(
        productId,
        fromTransactionDate as string,
        toTransactionDate as string
    );

    const now = new Date();

    ctx.status = 200;
    ctx.body = {
        data: {
            requestDateTime: now.toISOString(),
            productId,
            brandName: product.brandName,
            productName: product.name,
            type: product.type,
            transactions
        },
        links: {
            self: `/open-banking/investments/v1/products/${productId}/transactions`,
            first: `/open-banking/investments/v1/products/${productId}/transactions`,
            last: `/open-banking/investments/v1/products/${productId}/transactions`
        },
        meta: {
            totalRecords: transactions.length,
            totalPages: 1,
            requestDateTime: now.toISOString()
        }
    };
};