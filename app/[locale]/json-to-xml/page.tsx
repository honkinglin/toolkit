'use client';

import { FormatConverter } from '@/components/tools/format-converter';
import { parseJson } from '@/lib/formats/json';
import { stringifyXml } from '@/lib/formats/xml';

const convert = (input: string) => stringifyXml(parseJson(input));

export default function JsonToXmlPage() {
  return <FormatConverter conversion="jsonToXml" convert={convert} />;
}
