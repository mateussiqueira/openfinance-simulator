import { type Context } from 'koa';

interface Outage {
  outageTime: string;
  duration: string;
  isPartial: boolean;
  explanation: string;
  unavailableEndpoints: string[];
}

interface OutageResponse {
  data: Outage[];
  meta: {
    totalRecords: number;
    totalPages: number;
    requestDateTime: string;
  };
}

export const discoveryOutagesGet = async (ctx: Context) => {
  // Simula algumas indisponibilidades planejadas
  const outages: Outage[] = [
    {
      outageTime: '2025-10-05T02:00:00Z',
      duration: 'PT2H',
      isPartial: true,
      explanation: 'Manutenção programada do sistema',
      unavailableEndpoints: [
        '/open-banking/accounts/v1/accounts',
        '/open-banking/accounts/v1/balances'
      ]
    }
  ];

  const response: OutageResponse = {
    data: outages,
    meta: {
      totalRecords: outages.length,
      totalPages: 1,
      requestDateTime: new Date().toISOString(),
    }
  };

  ctx.status = 200;
  ctx.body = response;
};
