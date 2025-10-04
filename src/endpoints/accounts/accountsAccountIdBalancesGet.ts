import { type Context } from 'koa';
import { accountService } from '../../services/accountService.ts';

export const accountsAccountIdBalancesGet = async (ctx: Context) => {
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
  const balance = accountService.getBalance(accountId);

  if (!account || !balance) {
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
      availableAmount: balance.availableAmount,
      blockedAmount: balance.blockedAmount,
      automaticallyInvestedAmount: balance.automaticallyInvestedAmount,
      updateDateTime: balance.updateDateTime
    },
    meta: {
      totalRecords: 1,
      totalPages: 1,
      requestDateTime: now.toISOString()
    },
    links: {
      self: `/open-banking/accounts/v2/accounts/${accountId}/balances`
    }
  };
};
