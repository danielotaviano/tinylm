export type Token = number;
export interface Tokenizer {
  encode(text: string): Token[];
  decode(tokens: Token[]): string;
}

export class WordTokenizer implements Tokenizer {
  private vocab: Map<string, Token>;
  private reverse: Map<Token, string>;

  constructor() {
    this.vocab = new Map();
    this.reverse = new Map();
  }

  encode(text: string): Token[] {
    const tokens = text.match(/\w+|[^\s\w]/g) ?? [];
    const result: Token[] = [];
    for (let c of tokens) {
      if (!this.vocab.has(c)) {
        const token = this.vocab.size;
        this.vocab.set(c, token);
        this.reverse.set(token, c);
      }

      result.push(this.vocab.get(c)!);
    }
    return result;
  }

  decode(ids: number[]): string {
    let result = '';

    for (const id of ids) {
      const token = this.reverse.get(id)!;

      if (/^[^\w\s]+$/.test(token)) {
        result += token;
      } else {
        result += ' ' + token;
      }
    }

    return result.trim();
  }
}
