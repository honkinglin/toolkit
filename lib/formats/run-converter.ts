export type Converter = (input: string) => string;

/** Runs a converter that throws on invalid input and returns the outcome as data. */
export function runConverter(
  convert: Converter,
  input: string
): { output: string; error: string | null } {
  if (!input.trim()) return { output: '', error: null };
  try {
    return { output: convert(input), error: null };
  } catch (error) {
    return { output: '', error: error instanceof Error ? error.message : String(error) };
  }
}
