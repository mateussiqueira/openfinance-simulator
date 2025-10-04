import { type Context } from 'koa';
import { customerService } from '../../services/customerService.ts';

export const customersPersonalFinancialRelationsGet = async (ctx: Context) => {
  const cpf = ctx.request.headers['x-cpf-number'];

  if (!cpf) {
    ctx.status = 400;
    ctx.body = {
      errors: [{
        code: 'MISSING_CPF',
        title: 'CPF não informado',
        detail: 'O header x-cpf-number é obrigatório'
      }]
    };
    return;
  }

  const financialRelation = customerService.getPersonalFinancialRelation(cpf as string);

  if (!financialRelation) {
    ctx.status = 404;
    ctx.body = {
      errors: [{
        code: 'NOT_FOUND',
        title: 'Relacionamento não encontrado',
        detail: 'Não foi encontrado um relacionamento financeiro para o CPF informado'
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
      self: '/open-banking/customers/v2/personal/financial-relations',
      first: '/open-banking/customers/v2/personal/financial-relations',
      last: '/open-banking/customers/v2/personal/financial-relations'
    }
  };
};
