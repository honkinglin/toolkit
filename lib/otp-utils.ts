import { HmacSHA1, enc } from 'crypto-js';
import { secureRandomString } from './random';

/**
 * OTP (One-Time Password) utility functions
 */

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

/** Authenticator setup pages often show secrets in lowercase, spaced groups. */
export function normalizeSecret(secret: string): string {
  return secret.replace(/[\s-]/g, '').replace(/=+$/, '').toUpperCase();
}

/** 160 bits, the length RFC 4226 recommends. */
export function generateSecret(): string {
  return secureRandomString(32, BASE32_ALPHABET);
}

export function base32toHex(base32: string): string {
  const bits = Array.from(normalizeSecret(base32), (char) =>
    Math.max(BASE32_ALPHABET.indexOf(char), 0).toString(2).padStart(5, '0')
  ).join('');

  // Trailing bits that do not fill a byte are base32 padding, not key material.
  return (bits.match(/.{8}/g) ?? [])
    .map((byte) => parseInt(byte, 2).toString(16).padStart(2, '0'))
    .join('');
}

/** RFC 4226 HOTP with HMAC-SHA-1. */
export function generateHOTP({
  key,
  counter = 0,
  digits = 6,
}: {
  key: string;
  counter?: number;
  digits?: number;
}): string {
  const message = enc.Hex.parse(counter.toString(16).padStart(16, '0'));
  const digest = HmacSHA1(message, enc.Hex.parse(base32toHex(key))).toString(enc.Hex);

  const offset = parseInt(digest.slice(-1), 16);
  const truncated = parseInt(digest.slice(offset * 2, offset * 2 + 8), 16) & 0x7fffffff;
  return String(truncated % 10 ** digits).padStart(digits, '0');
}

export function getCounterFromTime({ now, timeStep }: { now: number; timeStep: number }): number {
  return Math.floor(now / 1000 / timeStep);
}

export function generateTOTP({
  key,
  now = Date.now(),
  timeStep = 30,
}: {
  key: string;
  now?: number;
  timeStep?: number;
}): string {
  const counter = getCounterFromTime({ now, timeStep });
  return generateHOTP({ key, counter });
}

export function buildKeyUri({
  secret,
  app = 'Toolkit',
  account = 'demo-user',
  algorithm = 'SHA1',
  digits = 6,
  period = 30,
}: {
  secret: string;
  app?: string;
  account?: string;
  algorithm?: string;
  digits?: number;
  period?: number;
}): string {
  const params = new URLSearchParams({
    issuer: app,
    secret: normalizeSecret(secret),
    algorithm,
    digits: digits.toString(),
    period: period.toString(),
  });

  return `otpauth://totp/${encodeURIComponent(app)}:${encodeURIComponent(account)}?${params.toString()}`;
}

export function validateSecret(secret: string): boolean {
  return /^[A-Z2-7]{2,}$/.test(normalizeSecret(secret));
}
