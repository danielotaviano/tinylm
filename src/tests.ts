import { CharacterTokenizer } from './tokenizer';
import { Embedding } from './embedding';
import { Linear } from './linear';
import { test } from 'node:test';
import { softmax } from './softmax';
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
  const embedding = new Embedding(9, 4);
  const embedded = embedding.embed(tokens);

  assert.strictEqual(embedded.length, text.length);
  assert.strictEqual(embedded[0].length, 4);
});

test('should transform into linear', (t) => {
  const tokenizer = new CharacterTokenizer();
  const text = 'Hello world!';
  const tokens = tokenizer.encode(text);
  const embedding = new Embedding(9, 4);
  const embedded = embedding.embed(tokens);
  const linear = new Linear(4, 9);
  const result = linear.forward(embedded);

  assert.strictEqual(result.length, 12);
  assert.strictEqual(result[0].length, 9);
});

test('should use softmax', (t) => {
  const tokenizer = new CharacterTokenizer();
  const text = 'Hello world! H';
  const tokens = tokenizer.encode(text);
  const embedding = new Embedding(9, 4);
  const embedded = embedding.embed(tokens);
  const linear = new Linear(4, 9);
  const result = linear.forward(embedded);

  const probs = softmax(result[result.length - 1]);
  const nextToken = probs.indexOf(Math.max(...probs));
  const nextChar = tokenizer.decode([nextToken]);
  console.log('probs', nextChar);
});
