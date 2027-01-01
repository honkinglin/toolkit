'use client';

import { FormatConverter } from '@/components/tools/format-converter';
import { stringifyJson } from '@/lib/formats/json';
import { parseYaml } from '@/lib/formats/yaml';

const convert = (input: string) => stringifyJson(parseYaml(input));

export default function YamlToJsonPage() {
  return <FormatConverter conversion="yamlToJson" convert={convert} />;
}
