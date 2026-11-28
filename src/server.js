'use strict';

const Fastify = require('fastify');
const { parse } = require('legacy-parser');

function buildServer() {
  const fastify = Fastify({ logger: false });

  fastify.get('/health', async () => {
    return { status: 'ok' };
  });

  fastify.get('/parse', async (request) => {
    const input = (request.query && request.query.input) || '';
    return parse(input);
  });

  fastify.post('/parse', async (request) => {
    const input = (request.body && request.body.input) || '';
    return parse(input);
  });

  return fastify;
}

if (require.main === module) {
  const server = buildServer();
  const port = Number(process.env.PORT) || 3000;
  server.listen({ port, host: '0.0.0.0' }, (err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    console.log(`Server listening on port ${port}`);
  });
}

module.exports = { buildServer };
