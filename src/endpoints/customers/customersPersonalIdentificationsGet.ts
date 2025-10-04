import { type Context } from 'koa';
import { customerService } from '../../services/customerService.ts';

export const customersPersonalIdentificationsGet = async (ctx: Context) => {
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

  const identification = customerService.getPersonalIdentification(cpf as string);

  if (!identification) {
    ctx.status = 404;
    ctx.body = {
      errors: [{
        code: 'NOT_FOUND',
        title: 'Cliente não encontrado',
        detail: 'Não foi encontrado um cliente com o CPF informado'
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
      self: '/open-banking/customers/v2/personal/identifications',
      first: '/open-banking/customers/v2/personal/identifications',
      last: '/open-banking/customers/v2/personal/identifications'
    }
  };
};
