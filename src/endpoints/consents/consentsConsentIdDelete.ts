import { type Context } from 'koa';

import { consentService } from '../../services/consentService.ts';

export const consentsConsentIdDelete = async (ctx: Context) => {
  const { consentId } = ctx.params;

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

  if (consent.status === 'REVOKED') {
    ctx.status = 400;
    ctx.body = {
      errors: [{
        code: 'CONSENT_ALREADY_REVOKED',
        title: 'Consentimento já revogado',
        detail: 'Este consentimento já foi revogado anteriormente'
      }]
    };
    return;
  }

  // Atualiza o status do consentimento para REVOKED
  consentService.update(consentId, {
    status: 'REVOKED',
    statusUpdateDateTime: new Date().toISOString()
  });

  ctx.status = 204;
};
