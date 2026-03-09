import { CharacterTokenizer } from './tokenizer';
import assert from 'node:assert/strict';
import { test } from 'node:test';

test('should encode and decode properly', (t) => {
  const tokenizer = new CharacterTokenizer();
  const text = 'Hello world!';
  const tokens = tokenizer.encode(text);
  const decodedText = tokenizer.decode(tokens);

  assert.strictEqual(text.length, tokens.length);
  assert.strictEqual(text, decodedText);
});
