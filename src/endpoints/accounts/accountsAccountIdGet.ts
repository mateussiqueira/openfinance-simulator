import { type Context } from 'koa';
import { accountService } from '../../services/accountService.ts';

export const accountsAccountIdGet = async (ctx: Context) => {
  const { accountId } = ctx.params;

  if (!accountId) {
    ctx.status = 400;
    ctx.body = {
      errors: [{
        code: 'MISSING_ACCOUNT_ID',
        title: 'ID da conta não informado',
        detail: 'O ID da conta é obrigatório'
      }]
    };
    return;
  }

  const account = accountService.getAccount(accountId);

  if (!account) {
    ctx.status = 404;
    ctx.body = {
      errors: [{
        code: 'ACCOUNT_NOT_FOUND',
        title: 'Conta não encontrada',
        detail: `Não foi encontrada uma conta com o ID ${accountId}`
      }]
    };
    return;
  }

  const now = new Date();

  ctx.status = 200;
  ctx.body = {
    data: {
      brandName: account.brandName,
      companyCnpj: account.companyCnpj,
      type: account.type,
      subtype: account.subtype,
      compeCode: account.compeCode,
      branchCode: account.branchCode,
      number: account.number,
      checkDigit: account.checkDigit,
      accountId: account.accountId,
      status: account.status,
      currency: account.currency,
      accountHolder: account.accountHolder
    },
    meta: {
      totalRecords: 1,
      totalPages: 1,
      requestDateTime: now.toISOString()
    },
    links: {
      self: `/open-banking/accounts/v2/accounts/${accountId}`
    }
  };
};
