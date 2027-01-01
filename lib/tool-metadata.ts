import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { siteName } from './site';
import type { ToolId } from './tools';

/** Canonical and hreflang links for a path that exists in every locale. */
export function localizedAlternates(locale: string, path = ''): Metadata['alternates'] {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      ...Object.fromEntries(routing.locales.map((item) => [item, `/${item}${path}`])),
      'x-default': `/${routing.defaultLocale}${path}`,
    },
  };
}

export function createToolMetadata(id: ToolId) {
  return async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'home.tools' });
    const title = t(`${id}.title`);
    const description = t(`${id}.description`);

    return {
      title,
      description,
      alternates: localizedAlternates(locale, `/${id}`),
      openGraph: { title, description, siteName, type: 'website', locale, url: `/${locale}/${id}` },
      twitter: { card: 'summary', title, description },
    };
  };
}
