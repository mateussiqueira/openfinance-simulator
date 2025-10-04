import { type Context } from 'koa';
import { v4 as uuidv4 } from 'uuid';
import type { ConsentData } from '../../types/consent.ts';

const validatePermissions = (permissions: any[]): boolean => {
  if (!Array.isArray(permissions)) return false;

  const validPaths = [
    '/accounts',
    '/credit-cards',
    '/loans',
    '/financings',
    '/investments',
    '/insurance',
    '/pension'
  ];

  const validPermissions = ['READ', 'WRITE'];

  return permissions.every(permission =>
    validPaths.includes(permission.path) &&
    permission.permissions.every((p: string) => validPermissions.includes(p))
  );
};

export const consentsPost = async (ctx: Context) => {
  const { data } = ctx.request.body;

  // Validações básicas
  if (!data || !data.loggedUser || !data.businessEntity || !data.permissions) {
    ctx.status = 400;
    ctx.body = {
      errors: [{
        code: 'INVALID_REQUEST_PAYLOAD',
        title: 'Payload inválido',
        detail: 'O payload da requisição está faltando campos obrigatórios'
      }]
    };
    return;
  }

  // Validação de permissões
  if (!validatePermissions(data.permissions)) {
    ctx.status = 400;
    ctx.body = {
      errors: [{
        code: 'INVALID_PERMISSIONS',
        title: 'Permissões inválidas',
        detail: 'As permissões solicitadas são inválidas'
      }]
    };
    return;
  }

  const now = new Date();
  const consentId = uuidv4();

  const consent: ConsentData = {
    loggedUser: data.loggedUser,
    businessEntity: data.businessEntity,
    permissions: data.permissions,
    status: 'AWAITING_AUTHORISATION',
    statusUpdateDateTime: now.toISOString(),
    creationDateTime: now.toISOString(),
    expirationDateTime: new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000).toISOString(), // 90 dias
    transactionFromDateTime: data.transactionFromDateTime || now.toISOString(),
    transactionToDateTime: data.transactionToDateTime || new Date(now.getTime() + 12 * 30 * 24 * 60 * 60 * 1000).toISOString() // 12 meses
  };

  // TODO: Salvar no banco de dados quando estiver disponível

  ctx.status = 201;
  ctx.body = {
    data: {
      consentId,
      ...consent
    },
    meta: {
      requestDateTime: now.toISOString(),
      totalRecords: 1,
      totalPages: 1,
      requestedAt: now.toISOString()
    },
    links: {
      self: `/open-banking/consents/v2/consents/${consentId}`,
      first: `/open-banking/consents/v2/consents/${consentId}`,
      prev: null,
      next: null,
      last: `/open-banking/consents/v2/consents/${consentId}`
    }
  };
};
