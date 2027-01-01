const ENTITY = /&#(?:x([0-9a-f]+)|(\d+));/gi;

export function convertTextToUnicode(text: string): string {
  // Iterating a string yields code points, so emoji stay whole instead of splitting into surrogates.
  return Array.from(text, (char) => `&#${char.codePointAt(0)};`).join('');
}

export function convertUnicodeToText(unicodeStr: string): string {
  return unicodeStr.replace(ENTITY, (match, hex, dec) => {
    const codePoint = hex ? parseInt(hex, 16) : parseInt(dec, 10);
    return codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : match;
  });
}

export function isValidUnicode(unicodeStr: string): boolean {
  return /^(\s*&#(x[0-9a-f]+|\d+);\s*)*$/i.test(unicodeStr);
}
