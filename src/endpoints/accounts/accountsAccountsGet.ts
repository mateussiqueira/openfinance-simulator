import { type Context } from 'koa';
import { accountService } from '../../services/accountService.ts';

export const accountsAccountsGet = async (ctx: Context) => {
  const cpfCnpj = (ctx.request.headers['x-cpf-number'] as string) || 
                  (ctx.request.headers['x-cnpj-number'] as string);

  if (!cpfCnpj) {
    ctx.status = 400;
    ctx.body = {
      errors: [{
        code: 'MISSING_IDENTIFICATION',
        title: 'Identificação não informada',
        detail: 'O header x-cpf-number ou x-cnpj-number é obrigatório'
      }]
    };
    return;
  }

  const accounts = accountService.getAccounts(cpfCnpj);

  // Agrupa contas por empresa (CNPJ)
  const accountsByCompany = accounts.reduce((acc, account) => {
    if (!acc[account.companyCnpj]) {
      acc[account.companyCnpj] = {
        name: account.brandName,
        cnpjNumber: account.companyCnpj,
        accounts: []
      };
    }
    acc[account.companyCnpj].accounts.push({
      type: account.type,
      subtype: account.subtype,
      compeCode: account.compeCode,
      branchCode: account.branchCode,
      number: account.number,
      checkDigit: account.checkDigit,
      accountId: account.accountId
    });
    return acc;
  }, {} as Record<string, any>);

  const now = new Date();

  ctx.status = 200;
  ctx.body = {
    data: {
      brand: {
        name: 'Openfinance Bank',
        companies: Object.values(accountsByCompany)
      }
    },
    meta: {
      totalRecords: accounts.length,
      totalPages: 1,
      requestDateTime: now.toISOString()
    },
    links: {
      self: '/open-banking/accounts/v2/accounts',
      first: '/open-banking/accounts/v2/accounts',
      last: '/open-banking/accounts/v2/accounts'
    }
  };
};
