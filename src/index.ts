import { CharacterTokenizer } from './tokenizer';
import { Embedding } from './embedding';
import { Linear } from './linear';
import { test } from 'node:test';
import { softmax } from './softmax';
import fs from 'fs';

function main(): void {
  let text = ``;
  const vocabSize = new Set([...text]).size;
  const tokenizer = new CharacterTokenizer();
  const embedding = new Embedding(vocabSize, 128);
  const linear = new Linear(128, vocabSize);
  function predictNext(text: string): string {
    const tokens = tokenizer.encode(text);

    const embedded = embedding.embed(tokens);

    const logits = linear.forward(embedded);

    const lastLogits = logits[logits.length - 1];

    const probs = softmax(lastLogits);

    const nextToken = probs.indexOf(Math.max(...probs));

    return tokenizer.decode([nextToken]);
  }

  fs.appendFileSync('./output.txt', text);
  for (let i = 0; i < 100; i++) {
    const nextChar = predictNext(text);
    fs.appendFileSync('./output.txt', nextChar);
    text += nextChar;
  }
}
main();
