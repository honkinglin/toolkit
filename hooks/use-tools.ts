'use client';

import { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { tools } from '@/lib/tools';

/** The tool registry with titles and descriptions in the current language. */
export function useTools() {
  const t = useTranslations('home.tools');

  return useMemo(
    () =>
      tools.map((tool) => ({
        ...tool,
        title: t(`${tool.id}.title`),
        description: t(`${tool.id}.description`),
      })),
    [t]
  );
}

export type LocalizedTool = ReturnType<typeof useTools>[number];
