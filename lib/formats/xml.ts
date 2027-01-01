import { js2xml, xml2js } from 'xml-js';

export const parseXml = (input: string): unknown => xml2js(input, { compact: true });

export function stringifyXml(value: unknown): string {
  if (typeof value !== 'object' || value === null) {
    throw new Error('XML requires an object or array at the top level');
  }
  return js2xml(value, { compact: true });
}
