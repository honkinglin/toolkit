import { describe, expect, it } from 'vitest';
import { parseJson, stringifyJson } from '@/lib/formats/json';
import { runConverter, type Converter } from '@/lib/formats/run-converter';
import { parseToml, stringifyToml } from '@/lib/formats/toml';
import { parseXml, stringifyXml } from '@/lib/formats/xml';
import { parseYaml, stringifyYaml } from '@/lib/formats/yaml';

const converters = {
  jsonToYaml: (input) => stringifyYaml(parseJson(input)),
  jsonToToml: (input) => stringifyToml(parseJson(input)),
  jsonToXml: (input) => stringifyXml(parseJson(input)),
  yamlToJson: (input) => stringifyJson(parseYaml(input)),
  yamlToToml: (input) => stringifyToml(parseYaml(input)),
  tomlToJson: (input) => stringifyJson(parseToml(input)),
  tomlToYaml: (input) => stringifyYaml(parseToml(input)),
  xmlToJson: (input) => stringifyJson(parseXml(input)),
} satisfies Record<string, Converter>;

type Conversion = keyof typeof converters;
const convertFormat = (name: Conversion, input: string) => runConverter(converters[name], input);

const cases: [Conversion, string, string][] = [
  ['jsonToYaml', '{"a":[1,2]}', 'a:\n  - 1\n  - 2\n'],
  ['jsonToToml', '{"a":{"b":1}}', '[a]\nb = 1'],
  ['jsonToXml', '{"a":{"_attributes":{"x":"1"}}}', '<a x="1"/>'],
  ['yamlToJson', 'a: 1', '{\n  "a": 1\n}'],
  ['yamlToToml', 'a: hi', 'a = "hi"'],
  ['tomlToJson', 'a = true', '{\n  "a": true\n}'],
  ['tomlToYaml', 'a = "x"', 'a: x\n'],
  ['xmlToJson', '<a>1</a>', '{\n  "a": {\n    "_text": "1"\n  }\n}'],
];

describe('convertFormat', () => {
  it.each(cases)('%s', (conversion, input, output) => {
    expect(convertFormat(conversion, input)).toEqual({ output, error: null });
  });

  it('keeps falsy documents', () => {
    expect(convertFormat('yamlToJson', '0').output).toBe('0');
    expect(convertFormat('yamlToJson', 'false').output).toBe('false');
    expect(convertFormat('jsonToYaml', '0').output).toBe('0\n');
  });

  it('reports why input failed instead of returning nothing', () => {
    expect(convertFormat('jsonToYaml', '{"a":').error).toBeTruthy();
    expect(convertFormat('jsonToToml', '[1]').error).toMatch(/top level/);
    expect(convertFormat('xmlToJson', '<a>').error).toBeTruthy();
    expect(convertFormat('jsonToYaml', '  ')).toEqual({ output: '', error: null });
  });
});
