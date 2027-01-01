export interface ConvertTextToAsciiBinaryOptions {
  separator?: string;
}

/** Encodes as UTF-8 bytes, which is identical to ASCII for ASCII input. */
export function convertTextToAsciiBinary(
  text: string,
  { separator = ' ' }: ConvertTextToAsciiBinaryOptions = {}
): string {
  return Array.from(new TextEncoder().encode(text), (byte) =>
    byte.toString(2).padStart(8, '0')
  ).join(separator);
}

function parseBytes(binary: string): Uint8Array | null {
  const bits = binary.replace(/\s/g, '');
  if (!/^[01]*$/.test(bits) || bits.length % 8 !== 0) return null;
  return Uint8Array.from(bits.match(/.{8}/g) ?? [], (chunk) => parseInt(chunk, 2));
}

export function convertAsciiBinaryToText(binary: string): string {
  const bytes = parseBytes(binary);
  if (!bytes) return '';
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    return '';
  }
}

export function isValidAsciiBinary(binary: string): boolean {
  const bytes = parseBytes(binary);
  if (!bytes) return false;
  try {
    new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    return true;
  } catch {
    return false;
  }
}
