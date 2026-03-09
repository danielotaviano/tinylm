export type Token = number;
export interface Tokenizer {
  encode(text: string): Token[];
  decode(tokens: Token[]): string;
}

export class CharacterTokenizer implements Tokenizer {
  private charToToken: Map<string, Token>;
  private tokenToChar: Map<Token, string>;

  constructor() {
    this.charToToken = new Map();
    this.tokenToChar = new Map();
  }

  encode(text: string): Token[] {
    const result: Token[] = [];
    for (let c of text) {
      if (!this.charToToken.has(c)) {
        const token = this.charToToken.size;
        this.charToToken.set(c, token);
        this.tokenToChar.set(token, c);
      }

      result.push(this.charToToken.get(c)!);
    }
    return result;
  }

  decode(tokens: Token[]): string {
    let result = '';
    for (let t of tokens) {
      const char = this.tokenToChar.get(t);
      if (!char) {
        throw new Error(`Unknown token: ${t}`);
      }
      result += char;
    }
    return result;
  }
}
