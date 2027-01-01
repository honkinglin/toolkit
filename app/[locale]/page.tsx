import { getTranslations, setRequestLocale } from 'next-intl/server';
import { HomeContent } from '@/components/layout/home-content';
import { tools } from '@/lib/tools';
import type { Locale } from '@/i18n/routing';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('home');

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8 md:py-10">
      <h1 className="text-3xl font-semibold tracking-tight text-balance">{t('title')}</h1>
      <p className="text-muted-foreground mt-2 max-w-2xl">
        {t('subtitle', { count: tools.length })}
      </p>
      <HomeContent />
    </div>
  );
}
