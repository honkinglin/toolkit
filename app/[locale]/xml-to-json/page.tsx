'use client';

import { FormatConverter } from '@/components/tools/format-converter';
import { stringifyJson } from '@/lib/formats/json';
import { parseXml } from '@/lib/formats/xml';

const convert = (input: string) => stringifyJson(parseXml(input));

export default function XmlToJsonPage() {
  return <FormatConverter conversion="xmlToJson" convert={convert} />;
}
