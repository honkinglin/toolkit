import { parse, stringify } from 'yaml';

export const parseYaml = (input: string): unknown => parse(input, { merge: true });
export const stringifyYaml = (value: unknown) => stringify(value);
