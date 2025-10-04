import { type Context } from 'koa';
import { creditCardService } from '../../services/creditCardService.ts';

export const creditCardsAccountIdBillsGet = async (ctx: Context) => {
  const { creditCardAccountId } = ctx.params;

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

  const bills = creditCardService.getCreditCardBills(creditCardAccountId);

  const now = new Date();

  ctx.status = 200;
  ctx.body = {
    data: bills,
    meta: {
      totalRecords: bills.length,
      totalPages: 1,
      requestDateTime: now.toISOString()
    },
    links: {
      self: `/open-banking/credit-cards-accounts/v2/accounts/${creditCardAccountId}/bills`,
      first: `/open-banking/credit-cards-accounts/v2/accounts/${creditCardAccountId}/bills`,
      last: `/open-banking/credit-cards-accounts/v2/accounts/${creditCardAccountId}/bills`
    }
  };
};
