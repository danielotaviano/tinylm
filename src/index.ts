import { WordTokenizer } from './tokenizer';
import { Embedding } from './embedding';
import { Linear } from './linear';
import { test } from 'node:test';
import { softmax } from './softmax';
import { createTrainingSequences, crossEntropy } from './helper';
import fs from 'fs';

const text = fs.readFileSync('./input.txt', 'utf8');
//const text = fs.readFileSync('./input-small.txt', 'utf8');
const tokenizer = new WordTokenizer();
const tokens = tokenizer.encode(text);

const vocabSize = tokens.length;
const learningRate = 0.01;
const contextSize = 10;
const embeddingSize = 4;
const { inputs, targets } = createTrainingSequences(tokens, contextSize);

const linear = new Linear(contextSize * embeddingSize, vocabSize);
const embedding = new Embedding(vocabSize, embeddingSize);

for (let epoch = 0; epoch < 1000; epoch++) {
  let totalLoss = 0;
  for (let i = 0; i < inputs.length; i++) {
    const contextTokens = inputs[i];
    const targetToken = targets[i];

    const embedded = embedding.embed(contextTokens);
    const inputVector = embedded.flat();
    const logits = linear.forward([inputVector]);
    const probs = softmax(logits[0]);
    const loss = crossEntropy(probs, targetToken);
    const error = [...probs];
    error[targetToken] -= 1;
    const gradInput = linear.backward(inputVector, error, learningRate);
    for (let k = 0; k < contextSize; k++) {
      const grad = gradInput.slice(k * embeddingSize, (k + 1) * embeddingSize);

      embedding.backward(contextTokens[k], grad, learningRate);
    }
    totalLoss += loss;
  }
  const avgLoss = totalLoss / inputs.length;
  if (epoch % 100 === 0) {
    console.log('epoch', epoch, 'loss', avgLoss);
  }
}
function predictNext(text: string): string {
  const tokens = tokenizer.encode(text);
  const embedded = embedding.embed(tokens);
  const logits = linear.forward(embedded);
  const lastLogits = logits[logits.length - 1];
  const probs = softmax(lastLogits);
  const nextToken = probs.indexOf(Math.max(...probs));
  return tokenizer.decode([nextToken]);
}
