'use client';

import { FormatConverter } from '@/components/tools/format-converter';
import { stringifyToml } from '@/lib/formats/toml';
import { parseYaml } from '@/lib/formats/yaml';

const convert = (input: string) => stringifyToml(parseYaml(input));

export default function YamlToTomlPage() {
  return <FormatConverter conversion="yamlToToml" convert={convert} />;
}
