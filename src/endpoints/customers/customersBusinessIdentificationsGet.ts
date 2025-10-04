import { type Context } from 'koa';
import { customerService } from '../../services/customerService.ts';

export const customersBusinessIdentificationsGet = async (ctx: Context) => {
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

  const identification = customerService.getBusinessIdentification(cnpj as string);

  if (!identification) {
    ctx.status = 404;
    ctx.body = {
      errors: [{
        code: 'NOT_FOUND',
        title: 'Empresa não encontrada',
        detail: 'Não foi encontrada uma empresa com o CNPJ informado'
      }]
    };
    return;
  }

  const now = new Date();

  ctx.status = 200;
  ctx.body = {
    data: identification,
    meta: {
      totalRecords: 1,
      totalPages: 1,
      requestDateTime: now.toISOString()
    },
    links: {
      self: '/open-banking/customers/v2/business/identifications',
      first: '/open-banking/customers/v2/business/identifications',
      last: '/open-banking/customers/v2/business/identifications'
    }
  };
};
