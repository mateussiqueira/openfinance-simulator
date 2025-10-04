import { type Context } from 'koa';
import { creditCardService } from '../../services/creditCardService.ts';

export const creditCardsAccountsGet = async (ctx: Context) => {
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

  const cards = creditCardService.getCreditCards(cpfCnpj);

  // Agrupa cartões por empresa (CNPJ)
  const cardsByCompany = cards.reduce((acc, card) => {
    if (!acc[card.companyCnpj]) {
      acc[card.companyCnpj] = {
        name: card.brandName,
        cnpjNumber: card.companyCnpj,
        creditCardAccounts: []
      };
    }
    acc[card.companyCnpj].creditCardAccounts.push({
      creditCardAccountId: card.creditCardAccountId,
      brandName: card.brandName,
      name: card.name,
      productType: card.productType,
      productAdditionalInfo: card.productAdditionalInfo,
      creditCardNetwork: card.creditCardNetwork,
      networkAdditionalInfo: card.networkAdditionalInfo,
      status: card.status,
      paymentMethod: card.paymentMethod
    });
    return acc;
  }, {} as Record<string, any>);

  const now = new Date();

  ctx.status = 200;
  ctx.body = {
    data: {
      brand: {
        name: 'Openfinance Bank',
        companies: Object.values(cardsByCompany)
      }
    },
    meta: {
      totalRecords: cards.length,
      totalPages: 1,
      requestDateTime: now.toISOString()
    },
    links: {
      self: '/open-banking/credit-cards-accounts/v2/accounts',
      first: '/open-banking/credit-cards-accounts/v2/accounts',
      last: '/open-banking/credit-cards-accounts/v2/accounts'
    }
  };
};
