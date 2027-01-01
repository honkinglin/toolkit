import { parse, stringify, type JsonMap } from '@iarna/toml';

export const parseToml = (input: string): unknown => parse(input);

export function stringifyToml(value: unknown): string {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error('TOML requires an object at the top level');
  }
  return stringify(value as JsonMap).trim();
}
