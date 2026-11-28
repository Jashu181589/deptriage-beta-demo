'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { buildServer } = require('../src/server');
const parserPkg = require('legacy-parser/package.json');

test('local workspace package resolves at version 2.4.0', () => {
  assert.equal(parserPkg.name, 'legacy-parser');
  assert.equal(parserPkg.version, '2.4.0');
});

test('Fastify /parse uses modern parse() API with version 2.4.0', async () => {
  const server = buildServer();
  try {
    const response = await server.inject({
      method: 'GET',
      url: '/parse?input=hello%20deptriage'
    });

    assert.equal(response.statusCode, 200);
    const body = response.json();
    assert.equal(body.ok, true);
    assert.equal(body.api, 'parse');
    assert.equal(body.version, '2.4.0');
    assert.deepEqual(body.tokens, ['hello', 'deptriage']);
  } finally {
    await server.close();
  }
});
