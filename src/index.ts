import { CharacterTokenizer } from './tokenizer';
import { Embedding } from './embedding';
import { test } from 'node:test';
import assert from 'node:assert/strict';

test('should encode and decode properly', (t) => {
  const tokenizer = new CharacterTokenizer();
  const text = 'Hello world!';
  const tokens = tokenizer.encode(text);
  const decodedText = tokenizer.decode(tokens);

  assert.strictEqual(text.length, tokens.length);
  assert.strictEqual(text, decodedText);
});

test('should embedding', (t) => {
  const tokenizer = new CharacterTokenizer();
  const text = 'Hello world!';
  const tokens = tokenizer.encode(text);
  //  embed(tokens: Token[]): number[][] {
  // Helo" "wrd
  const embedding = new Embedding(9, 4);
  const embedded = embedding.embed(tokens);
    console.log(embedded)
  assert.strictEqual(embedded.length, text.length);
  assert.strictEqual(embedded[0].length, 4);
});
