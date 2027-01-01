import JSON5 from 'json5';

/** Accepts JSON5, so comments, single quotes and trailing commas are allowed. */
export const parseJson = (input: string): unknown => JSON5.parse(input);
export const stringifyJson = (value: unknown) => JSON.stringify(value, null, 2);
