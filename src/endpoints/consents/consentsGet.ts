import { type Context } from 'koa';

import { consentService } from '../../services/consentService.ts';

export const consentsGet = async (ctx: Context) => {
  const { status, page = '1', pageSize = '25' } = ctx.query;

  let filteredConsents = consentService.findAll(status as string);

  // Filtra por status se fornecido
  if (status) {
    filteredConsents = filteredConsents.filter(consent => consent.status === status);
  }

  // Paginação
  const currentPage = parseInt(page as string, 10);
  const size = parseInt(pageSize as string, 10);
  const start = (currentPage - 1) * size;
  const end = start + size;

  const paginatedConsents = filteredConsents.slice(start, end);
  const totalRecords = filteredConsents.length;
  const totalPages = Math.ceil(totalRecords / size);

  const now = new Date();

  ctx.status = 200;
  ctx.body = {
    data: paginatedConsents,
    meta: {
      totalRecords,
      totalPages,
      requestDateTime: now.toISOString(),
      requestedAt: now.toISOString()
    },
    links: {
      self: '/open-banking/consents/v2/consents',
      first: '/open-banking/consents/v2/consents?page=1',
      prev: currentPage > 1 ? `/open-banking/consents/v2/consents?page=${currentPage - 1}` : null,
      next: currentPage < totalPages ? `/open-banking/consents/v2/consents?page=${currentPage + 1}` : null,
      last: `/open-banking/consents/v2/consents?page=${totalPages}`
    }
  };
};
