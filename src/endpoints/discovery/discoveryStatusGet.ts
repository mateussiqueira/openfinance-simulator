import { type Context } from 'koa';

interface ComponentStatus {
  name: string;
  status: 'UP' | 'DOWN' | 'WARNING';
  statusDescription?: string;
}

interface DiscoveryStatus {
  status: 'UP' | 'DOWN' | 'WARNING';
  timestamp: string;
  components: ComponentStatus[];
  environment: string;
}

export const discoveryStatusGet = async (ctx: Context) => {
  const status: DiscoveryStatus = {
    status: 'UP',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    components: [
      {
        name: 'database',
        status: 'UP'
      },
      {
        name: 'consents',
        status: 'UP'
      },
      {
        name: 'accounts',
        status: 'UP'
      },
      {
        name: 'resources',
        status: 'UP'
      }
    ]
  };

  ctx.status = 200;
  ctx.body = status;
};
