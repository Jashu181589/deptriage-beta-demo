'use strict';

const { version } = require('./package.json');

/**
 * Legacy parser API (removed in hypothetical 3.0.0).
 * @param {string} input
 * @returns {{ ok: boolean, api: string, version: string, tokens: string[] }}
 */
function legacyParser(input) {
  const text = typeof input === 'string' ? input : String(input ?? '');
  const tokens = text
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return {
    ok: true,
    api: 'legacyParser',
    version,
    tokens
  };
}

/**
 * Modern parser API (retained in hypothetical 3.0.0).
 * @param {string} input
 * @returns {{ ok: boolean, api: string, version: string, tokens: string[] }}
 */
function parse(input) {
  const text = typeof input === 'string' ? input : String(input ?? '');
  const tokens = text
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return {
    ok: true,
    api: 'parse',
    version,
    tokens
  };
}

module.exports = {
  legacyParser,
  parse
};
