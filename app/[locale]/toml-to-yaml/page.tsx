'use client';

import { FormatConverter } from '@/components/tools/format-converter';
import { parseToml } from '@/lib/formats/toml';
import { stringifyYaml } from '@/lib/formats/yaml';

const convert = (input: string) => stringifyYaml(parseToml(input));

export default function TomlToYamlPage() {
  return <FormatConverter conversion="tomlToYaml" convert={convert} />;
}
