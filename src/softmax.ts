export function softmax(logits: number[]): number[] {
  const exps = logits.map(Math.exp);
  const sum = exps.reduce((acc, crr) => crr + acc, 0);
  return exps.map((x) => x / sum);
}
