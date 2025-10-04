import { type Context } from 'koa';

interface ApiResource {
  resourceId: string;
  version: string;
  endpoint: string;
  status: 'AVAILABLE' | 'UNAVAILABLE';
}

interface ResourcesResponse {
  data: {
    resources: ApiResource[];
  };
  meta: {
    requestDateTime: string;
  };
}

export const discoveryResourcesGet = async (ctx: Context) => {
  const resources: ApiResource[] = [
    {
      resourceId: 'discovery',
      version: '2.0.0',
      endpoint: '/discovery',
      status: 'AVAILABLE'
    },
    {
      resourceId: 'consents',
      version: '2.0.0',
      endpoint: '/consents',
      status: 'AVAILABLE'
    },
    {
      resourceId: 'customers',
      version: '2.0.0',
      endpoint: '/customers',
      status: 'AVAILABLE'
    },
    {
      resourceId: 'accounts',
      version: '2.0.0',
      endpoint: '/accounts',
      status: 'AVAILABLE'
    },
    {
      resourceId: 'credit-cards',
      version: '2.0.0',
      endpoint: '/credit-cards',
      status: 'AVAILABLE'
    },
    {
      resourceId: 'loans',
      version: '2.0.0',
      endpoint: '/loans',
      status: 'AVAILABLE'
    },
    {
      resourceId: 'financings',
      version: '2.0.0',
      endpoint: '/financings',
      status: 'AVAILABLE'
    },
    {
      resourceId: 'investments',
      version: '2.0.0',
      endpoint: '/investments',
      status: 'AVAILABLE'
    },
    {
      resourceId: 'insurance',
      version: '2.0.0',
      endpoint: '/insurance',
      status: 'AVAILABLE'
    },
    {
      resourceId: 'pension',
      version: '2.0.0',
      endpoint: '/pension',
      status: 'AVAILABLE'
    }
  ];

  const response: ResourcesResponse = {
    data: {
      resources
    },
    meta: {
      requestDateTime: new Date().toISOString()
    }
  };

  ctx.status = 200;
  ctx.body = response;
};
