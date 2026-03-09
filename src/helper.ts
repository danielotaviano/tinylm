export function createTrainingPairs(tokens: number[]): {
  inputs: number[];
  targets: number[];
} {
  const inputs = [];
  const targets = [];
  for (let i = 0; i < tokens.length - 1; i++) {
    inputs.push(tokens[i]);
    targets.push(tokens[i + 1]);
  }
  return { inputs, targets };
}
export function createTrainingSequences(tokens: number[], contextSize: number) {
  const inputs: number[][] = [];
  const targets: number[] = [];
  for (let i = 0; i < tokens.length - contextSize; i++) {
    const context = tokens.slice(i, i + contextSize);
    const target = tokens[i + contextSize];

    inputs.push(context);
    targets.push(target);
  }

  return { inputs, targets };
}
export function crossEntropy(probs: number[], target: number): number {
  const p = Math.max(probs[target], 1e-9);
  return -Math.log(p);
}
