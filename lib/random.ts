/** Unbiased, cryptographically secure integer in [0, max). */
export function secureRandomInt(max: number): number {
  if (!Number.isInteger(max) || max < 1 || max > 2 ** 32) {
    throw new RangeError('max must be an integer between 1 and 2^32');
  }

  // Values past the last full multiple of max would favour the low results, so redraw them.
  const limit = 2 ** 32 - (2 ** 32 % max);
  const buffer = new Uint32Array(1);
  do {
    crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);

  return buffer[0] % max;
}

export function secureRandomString(length: number, charset: string): string {
  return Array.from({ length }, () => charset[secureRandomInt(charset.length)]).join('');
}
