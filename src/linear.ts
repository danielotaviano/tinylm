export class Linear {
  private weights: number[][];
  private bias: number[];
  private outputSize: number;

  constructor(inputSize: number, outputSize: number) {
    this.outputSize = outputSize;
    this.weights = [];
    this.bias = [];

    for (let i = 0; i < inputSize; i++) {
      const row = [];
      for (let j = 0; j < outputSize; j++) {
        row[j] = Math.random() * 2 - 1;
      }
      this.weights.push(row);
    }

    for (let j = 0; j < outputSize; j++) {
      this.bias.push(Math.random() * 2 - 1);
    }
  }
  backward(input: number[], error: number[], lr: number) {
    const gradInput = new Array(input.length).fill(0);

    for (let i = 0; i < input.length; i++) {
      for (let j = 0; j < error.length; j++) {
        const gradw = input[i] * error[j];
        this.weights[i][j] -= lr * gradw;
        gradInput[i] += this.weights[i][j] * error[j];
      }
    }

    for (let j = 0; j < error.length; j++) {
      this.bias[j] -= lr * error[j];
    }

    return gradInput;
  }

  forward(input: number[][]): number[][] {
    const result = [];
    for (let i = 0; i < input.length; i++) {
      const outputVector = [];
      for (let j = 0; j < this.outputSize; j++) {
        let sum = 0;
        for (let k = 0; k < input[i].length; k++) {
          sum += input[i][k] * this.weights[k][j];
        }
        sum += this.bias[j];
        outputVector.push(sum);
      }
      result.push(outputVector);
    }
    return result;
  }
}
