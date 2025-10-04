import { type Context } from 'koa';
import { customerService } from '../../services/customerService.ts';

export const customersBusinessFinancialRelationsGet = async (ctx: Context) => {
  const cnpj = ctx.request.headers['x-cnpj-number'];

  if (!cnpj) {
    ctx.status = 400;
    ctx.body = {
      errors: [{
        code: 'MISSING_CNPJ',
        title: 'CNPJ não informado',
        detail: 'O header x-cnpj-number é obrigatório'
      }]
    };
    return;
  }

  const financialRelation = customerService.getBusinessFinancialRelation(cnpj as string);

  if (!financialRelation) {
    ctx.status = 404;
    ctx.body = {
      errors: [{
        code: 'NOT_FOUND',
        title: 'Relacionamento não encontrado',
        detail: 'Não foi encontrado um relacionamento financeiro para o CNPJ informado'
      }]
    };
    return;
  }

  const now = new Date();

  ctx.status = 200;
  ctx.body = {
    data: financialRelation,
    meta: {
      totalRecords: 1,
      totalPages: 1,
      requestDateTime: now.toISOString()
    },
    links: {
      self: '/open-banking/customers/v2/business/financial-relations',
      first: '/open-banking/customers/v2/business/financial-relations',
      last: '/open-banking/customers/v2/business/financial-relations'
    }
  };
};
