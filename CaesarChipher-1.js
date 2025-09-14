export class CaesarChipher {
    constructor(shift) {
        this.shift = shift % 26;
    }

    _shiftChar(char, shiftAmount) {
        const isUpperCase = char >= 'A' && char <= 'Z';
        const isLowerCase = char >= 'a' && char <= 'z';

        if (isUpperCase) {
            return String.fromCharCode(((char.charCodeAt(0) - 65 + shiftAmount + 26) % 26) + 65);
        }else if (isLowerCase) {
            return String.fromCharCode(((char.charCodeAt(0) - 97 + shiftAmount + 26) % 26) + 65);
        }else {
            return char;
        }
    }
      encode(text) {
    return text
      .split('')
      .map(char => this._shiftChar(char, this.shift))
      .join('');
  }
  decode(text) {
    return text
      .split('')
      .map(char => this._shiftChar(char, -this.shift))
      .join('');
  }
}