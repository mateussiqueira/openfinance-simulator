import { type Context } from 'koa';
import { accountService } from '../../services/accountService.ts';

export const accountsAccountIdTransactionsGet = async (ctx: Context) => {
  const { accountId } = ctx.params;
  const { fromDate, toDate } = ctx.query;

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

  // Validação das datas
  if (fromDate && !Date.parse(fromDate as string)) {
    ctx.status = 400;
    ctx.body = {
      errors: [{
        code: 'INVALID_FROM_DATE',
        title: 'Data inicial inválida',
        detail: 'O formato da data inicial deve ser YYYY-MM-DD'
      }]
    };
    return;
  }

  if (toDate && !Date.parse(toDate as string)) {
    ctx.status = 400;
    ctx.body = {
      errors: [{
        code: 'INVALID_TO_DATE',
        title: 'Data final inválida',
        detail: 'O formato da data final deve ser YYYY-MM-DD'
      }]
    };
    return;
  }

  const transactions = accountService.getTransactions(
    accountId, 
    fromDate as string | undefined, 
    toDate as string | undefined
  );

  const now = new Date();

  ctx.status = 200;
  ctx.body = {
    data: transactions,
    meta: {
      totalRecords: transactions.length,
      totalPages: 1,
      requestDateTime: now.toISOString()
    },
    links: {
      self: `/open-banking/accounts/v2/accounts/${accountId}/transactions`,
      first: `/open-banking/accounts/v2/accounts/${accountId}/transactions`,
      last: `/open-banking/accounts/v2/accounts/${accountId}/transactions`
    }
  };
};
