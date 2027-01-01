'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import { ArrowLeftRight, Copy, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ToolLayout } from '@/components/layout/tool-layout';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useCopy } from '@/hooks/use-copy';
import { Link } from '@/i18n/navigation';
import { runConverter, type Converter } from '@/lib/formats/run-converter';
import type { ToolId } from '@/lib/tools';

const conversions = {
  jsonToYaml: { from: 'JSON', to: 'YAML', reverse: 'yaml-to-json' },
  jsonToToml: { from: 'JSON', to: 'TOML', reverse: 'toml-to-json' },
  jsonToXml: { from: 'JSON', to: 'XML', reverse: 'xml-to-json' },
  yamlToJson: { from: 'YAML', to: 'JSON', reverse: 'json-to-yaml' },
  yamlToToml: { from: 'YAML', to: 'TOML', reverse: 'toml-to-yaml' },
  tomlToJson: { from: 'TOML', to: 'JSON', reverse: 'json-to-toml' },
  tomlToYaml: { from: 'TOML', to: 'YAML', reverse: 'yaml-to-toml' },
  xmlToJson: { from: 'XML', to: 'JSON', reverse: 'json-to-xml' },
} satisfies Record<string, { from: string; to: string; reverse: ToolId }>;

interface FormatConverterProps {
  conversion: keyof typeof conversions;
  /** Define it at module level: a new function on every render would convert every time. */
  convert: Converter;
}

/** Carries the output to the reverse converter, which is a separate route. */
let handoff: string | null = null;

const paneClass = 'h-[50vh] min-h-64 resize-y font-mono text-sm [field-sizing:fixed]';

export function FormatConverter({ conversion, convert }: FormatConverterProps) {
  const t = useTranslations(conversion);
  const tc = useTranslations('common');
  const id = useId();
  const { from, to, reverse } = conversions[conversion];

  const [input, setInput] = useState(() => handoff ?? '');
  useEffect(() => {
    handoff = null;
  }, []);

  const { output, error } = useMemo(() => runConverter(convert, input), [convert, input]);
  const { copy } = useCopy({ source: output });

  return (
    <ToolLayout>
      <div className="grid w-full gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          <div className="flex h-9 items-center justify-between">
            <Label htmlFor={`${id}-input`}>{from}</Label>
            <Button variant="ghost" size="sm" disabled={!input} onClick={() => setInput('')}>
              <X aria-hidden className="size-4" />
              {tc('clear')}
            </Button>
          </div>
          <Textarea
            id={`${id}-input`}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={t('inputPlaceholder')}
            aria-invalid={error !== null}
            aria-describedby={error ? `${id}-error` : undefined}
            spellCheck={false}
            className={paneClass}
          />
          {error && (
            <div id={`${id}-error`} role="alert" className="text-destructive space-y-1 text-sm">
              <p>{tc('conversionFailed', { format: from })}</p>
              <p className="font-mono text-xs break-words whitespace-pre-wrap">{error}</p>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex h-9 items-center justify-between">
            <Label htmlFor={`${id}-output`}>{to}</Label>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/${reverse}`} onClick={() => (handoff = output || null)}>
                  <ArrowLeftRight aria-hidden className="size-4" />
                  {tc('swap')}
                </Link>
              </Button>
              <Button size="sm" disabled={!output} onClick={copy}>
                <Copy aria-hidden className="size-4" />
                {tc('copy')}
              </Button>
            </div>
          </div>
          <Textarea
            id={`${id}-output`}
            value={output}
            readOnly
            placeholder={t('outputPlaceholder')}
            spellCheck={false}
            className={`${paneClass} bg-muted`}
          />
        </div>
      </div>
    </ToolLayout>
  );
}
