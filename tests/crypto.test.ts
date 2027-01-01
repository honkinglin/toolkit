import { describe, expect, it, vi } from 'vitest';
import {
  base32toHex,
  buildKeyUri,
  generateHOTP,
  generateSecret,
  generateTOTP,
  validateSecret,
} from '@/lib/otp-utils';
import { secureRandomInt } from '@/lib/random';
import { createToken } from '@/lib/token-generator';
import { generateUUIDs, isValidUUID } from '@/lib/uuid-generator';

// "12345678901234567890", the shared secret used by the RFC 4226 and RFC 6238 vectors.
const RFC_SECRET = 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ';

describe('OTP', () => {
  it('matches the RFC 4226 HOTP vectors', () => {
    const codes = Array.from({ length: 10 }, (_, counter) =>
      generateHOTP({ key: RFC_SECRET, counter })
    );
    expect(codes).toEqual([
      '755224',
      '287082',
      '359152',
      '969429',
      '338314',
      '254676',
      '287922',
      '162583',
      '399871',
      '520489',
    ]);
  });

  it.each([
    [59, '287082'],
    [1111111109, '081804'],
    [1111111111, '050471'],
    [1234567890, '005924'],
    [2000000000, '279037'],
    [20000000000, '353130'],
  ])('matches the RFC 6238 TOTP vector at t=%i', (seconds, code) => {
    expect(generateTOTP({ key: RFC_SECRET, now: seconds * 1000 })).toBe(code);
  });

  it('accepts secrets the way authenticator setup pages print them', () => {
    const spaced = 'gezd gnbv gy3t qojq gezd gnbv gy3t qojq';
    expect(validateSecret(spaced)).toBe(true);
    expect(generateTOTP({ key: spaced, now: 59000 })).toBe('287082');
    expect(buildKeyUri({ secret: spaced })).toContain(`secret=${RFC_SECRET}`);
    expect(validateSecret('not base32 !')).toBe(false);
  });

  it('decodes base32 without inventing trailing bytes', () => {
    expect(base32toHex('MFRGG')).toBe('616263');
    expect(validateSecret(generateSecret())).toBe(true);
  });
});

describe('secure randomness', () => {
  it('never uses Math.random', () => {
    const spy = vi.spyOn(Math, 'random');
    generateSecret();
    createToken({
      length: 64,
      withUppercase: true,
      withLowercase: true,
      withNumbers: true,
      withSymbols: true,
    });
    generateUUIDs('v1', 5);
    generateUUIDs('v4', 5);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  it('stays in range and honours the charset', () => {
    for (let i = 0; i < 500; i++) expect(secureRandomInt(7)).toBeLessThan(7);
    expect(() => secureRandomInt(0)).toThrow(RangeError);
    const token = createToken({
      length: 200,
      withUppercase: false,
      withLowercase: false,
      withNumbers: true,
      withSymbols: false,
    });
    expect(token).toMatch(/^\d{200}$/);
  });

  it('generates distinct v1 UUIDs', () => {
    const ids = generateUUIDs('v1', 100);
    expect(new Set(ids).size).toBe(100);
    expect(ids.every(isValidUUID)).toBe(true);
  });
});
