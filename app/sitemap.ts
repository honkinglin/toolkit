import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { siteUrl } from '@/lib/site';
import { tools } from '@/lib/tools';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', ...tools.map((tool) => `/${tool.id}`)];

  return paths.flatMap((path) => {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [locale, `${siteUrl}/${locale}${path}`])
    );
    return routing.locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: { languages },
    }));
  });
}
