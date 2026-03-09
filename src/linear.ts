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
