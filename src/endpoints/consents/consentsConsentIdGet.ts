import { type Context } from 'koa';

import { consentService } from '../../services/consentService.ts';

export const consentsConsentIdGet = async (ctx: Context) => {
  const { consentId } = ctx.params;

  // Busca o consentimento pelo ID
  const consent = consentService.findById(consentId);

  if (!consent) {
    ctx.status = 404;
    ctx.body = {
      errors: [{
        code: 'CONSENT_NOT_FOUND',
        title: 'Consentimento não encontrado',
        detail: `Não foi encontrado um consentimento com o ID ${consentId}`
      }]
    };
    return;
  }

  const now = new Date();

  ctx.status = 200;
  ctx.body = {
    data: consent,
    meta: {
      totalRecords: 1,
      totalPages: 1,
      requestDateTime: now.toISOString(),
      requestedAt: now.toISOString()
    },
    links: {
      self: `/open-banking/consents/v2/consents/${consentId}`
    }
  };
};
