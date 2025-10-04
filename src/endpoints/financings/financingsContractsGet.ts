import { type Context } from 'koa';
import { financingService } from '../../services/financingService.ts';

export const financingsContractsGet = async (ctx: Context) => {
  const { cpf, cnpj } = ctx.query;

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

  // Buscar contratos
  const contracts = financingService.getFinancingContracts(cpfCnpj as string);

  const now = new Date();

  ctx.status = 200;
  ctx.body = {
    data: {
      requestDateTime: now.toISOString(),
      brand: {
        name: 'Open Finance Fintech',
        companies: [{
          name: 'Open Finance Fintech',
          cnpjNumber: '12345678901234',
          contracts
        }]
      }
    },
    links: {
      self: '/open-banking/financings/v2/contracts',
      first: '/open-banking/financings/v2/contracts',
      last: '/open-banking/financings/v2/contracts'
    },
    meta: {
      totalRecords: contracts.length,
      totalPages: 1,
      requestDateTime: now.toISOString()
    }
  };
};
