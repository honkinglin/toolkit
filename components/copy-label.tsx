'use client';

import { useTranslations } from 'next-intl';

export function CopyLabel({ copied }: { copied: boolean }) {
  const t = useTranslations('common');
  return <p>{copied ? t('copied') : t('copy')}</p>;
}
