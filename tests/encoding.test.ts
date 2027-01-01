import { describe, expect, it } from 'vitest';
import { base64ToText, isValidBase64, textToBase64 } from '@/lib/base64-utils';
import { convertArrayToCsv } from '@/lib/json-to-csv';
import { decodeJwt } from '@/lib/jwt-utils';
import {
  convertAsciiBinaryToText,
  convertTextToAsciiBinary,
  isValidAsciiBinary,
} from '@/lib/text-to-ascii-binary';
import { convertTextToUnicode, convertUnicodeToText, isValidUnicode } from '@/lib/text-to-unicode';

const samples = ['hello', 'café', '你好，世界', '👩‍💻 emoji 😀'];

describe.each(samples)('round trips %s', (text) => {
  it('through Base64', () => {
    expect(base64ToText(textToBase64(text))).toBe(text);
    const urlSafe = textToBase64(text, { makeUrlSafe: true });
    expect(urlSafe).not.toMatch(/[+/=]/);
    expect(base64ToText(urlSafe, { makeUrlSafe: true })).toBe(text);
  });
  it('through binary', () => {
    expect(convertAsciiBinaryToText(convertTextToAsciiBinary(text))).toBe(text);
  });
  it('through Unicode entities', () => {
    expect(convertUnicodeToText(convertTextToUnicode(text))).toBe(text);
  });
});

describe('known values and invalid input', () => {
  it('encodes to the standard representation', () => {
    expect(textToBase64('你好')).toBe('5L2g5aW9');
    expect(convertTextToUnicode('😀')).toBe('&#128512;');
    expect(convertUnicodeToText('&#x1F600;')).toBe('😀');
    expect(convertTextToAsciiBinary('Hi')).toBe('01001000 01101001');
  });
  it('rejects malformed input', () => {
    expect(isValidBase64('%%%')).toBe(false);
    expect(isValidAsciiBinary('0100100')).toBe(false);
    expect(isValidAsciiBinary('hello')).toBe(false);
    expect(isValidUnicode('plain')).toBe(false);
  });
});

describe('JWT', () => {
  it('decodes non-ASCII claims as UTF-8', () => {
    const part = (value: object) => textToBase64(JSON.stringify(value), { makeUrlSafe: true });
    const decoded = decodeJwt(`${part({ alg: 'HS256' })}.${part({ name: '张三' })}.sig`);
    expect(decoded?.payload[0].value).toBe('张三');
  });
});

describe('CSV', () => {
  it('escapes per RFC 4180', () => {
    expect(
      convertArrayToCsv([
        { 'a,b': 'say "hi"', c: 'x\ny' },
        { c: null, d: { k: 1 } },
      ])
    ).toBe('"a,b",c,d\n"say ""hi""","x\ny",\n,,"{""k"":1}"');
  });
});
