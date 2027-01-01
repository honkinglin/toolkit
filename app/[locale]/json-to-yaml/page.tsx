'use client';

import { FormatConverter } from '@/components/tools/format-converter';
import { parseJson } from '@/lib/formats/json';
import { stringifyYaml } from '@/lib/formats/yaml';

const convert = (input: string) => stringifyYaml(parseJson(input));

export default function JsonToYamlPage() {
  return <FormatConverter conversion="jsonToYaml" convert={convert} />;
}
