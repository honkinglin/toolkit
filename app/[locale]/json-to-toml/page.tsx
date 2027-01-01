'use client';

import { FormatConverter } from '@/components/tools/format-converter';
import { parseJson } from '@/lib/formats/json';
import { stringifyToml } from '@/lib/formats/toml';

const convert = (input: string) => stringifyToml(parseJson(input));

export default function JsonToTomlPage() {
  return <FormatConverter conversion="jsonToToml" convert={convert} />;
}
