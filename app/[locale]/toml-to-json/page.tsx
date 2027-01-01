'use client';

import { FormatConverter } from '@/components/tools/format-converter';
import { stringifyJson } from '@/lib/formats/json';
import { parseToml } from '@/lib/formats/toml';

const convert = (input: string) => stringifyJson(parseToml(input));

export default function TomlToJsonPage() {
  return <FormatConverter conversion="tomlToJson" convert={convert} />;
}
