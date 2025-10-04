import { type Context } from 'koa';
import { creditCardService } from '../../services/creditCardService.ts';

export const creditCardsAccountIdTransactionsGet = async (ctx: Context) => {
  const { creditCardAccountId } = ctx.params;
  const { fromTransactionDate, toTransactionDate, payeeMCC, transactionType } = ctx.query;

  if (!creditCardAccountId) {
    ctx.status = 400;
    ctx.body = {
      errors: [{
        code: 'MISSING_CREDIT_CARD_ID',
        title: 'ID do cartão não informado',
        detail: 'O ID do cartão de crédito é obrigatório'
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

  // Verificar se o cartão existe
  const card = creditCardService.getCreditCard(creditCardAccountId);
  if (!card) {
    ctx.status = 404;
    ctx.body = {
      errors: [{
        code: 'CREDIT_CARD_NOT_FOUND',
        title: 'Cartão não encontrado',
        detail: `Não foi encontrado um cartão com o ID ${creditCardAccountId}`
      }]
    };
    return;
  }

  // Buscar transações com filtros
  const transactions = creditCardService.getCreditCardTransactions(
    creditCardAccountId,
    fromTransactionDate as string,
    toTransactionDate as string,
    {
      payeeMCC: payeeMCC as string,
      transactionType: transactionType as string
    });

  const now = new Date();

  ctx.status = 200;
  ctx.body = {
    data: {
      requestDateTime: now.toISOString(),
      creditCardAccount: {
        creditCardAccountId,
        brandName: card.brandName,
        creditCardNetwork: card.creditCardNetwork,
        networkAdditionalInfo: card.networkAdditionalInfo,
        transactions
      }
    },
    links: {
      self: `/open-banking/credit-cards-accounts/v2/accounts/${creditCardAccountId}/transactions`,
      first: `/open-banking/credit-cards-accounts/v2/accounts/${creditCardAccountId}/transactions`,
      last: `/open-banking/credit-cards-accounts/v2/accounts/${creditCardAccountId}/transactions`
    },
    meta: {
      totalRecords: transactions.length,
      totalPages: 1,
      requestDateTime: now.toISOString()
    }
  };
};
