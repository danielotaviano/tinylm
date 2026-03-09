import { Token } from './tokenizer';
export class Embedding {
  private table: number[][];
  constructor(vocabSize: number, embeddingSize: number) {
    this.table = [];

    for (let i = 0; i < vocabSize; i++) {
      const row = [];
      for (let j = 0; j < embeddingSize; j++) {
        row.push(Math.random() * 2 - 1);
      }
      this.table.push(row);
    }
  }

  backward(token: number, grad: number[], lr: number): void {
    const vector = this.table[token];

    for (let i = 0; i < vector.length; i++) {
      vector[i] -= lr * grad[i];
    }
  }

  embed(tokens: Token[]): number[][] {
    const result = [];
    for (let n of tokens) {
      const vector = this.table[n];
      if (!vector) throw new Error('overflow vocab size');
      result.push(vector);
    }
    return result;
  }
}
