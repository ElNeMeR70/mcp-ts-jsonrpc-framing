import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('mcp-ts-jsonrpc-framing', async () => {
  assert.equal(mod.mcpSuccess(1, 'ready').result.content[0].text, 'ready');
});
