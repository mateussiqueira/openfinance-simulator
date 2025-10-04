import 'dotenv/config';
import { createServer } from 'node:http';
import { app } from './app.ts';
import { config } from './config.ts';

const requestListener = app.callback();

const server = createServer(requestListener);

server.listen(config.PORT, () => {
  // eslint-disable-next-line
  console.log(`Server started on port http://localhost:${config.PORT}`);
});
