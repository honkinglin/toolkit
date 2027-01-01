'use client';

import { useTranslations } from 'next-intl';
import { FavoriteToggle } from '@/components/layout/favorite-toggle';
import { Link, usePathname } from '@/i18n/navigation';
import { getTool, getToolsByCategory } from '@/lib/tools';

const MAX_RELATED = 6;

/** Frame shared by every tool page. The title and description come from the tool registry. */
export function ToolLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations('home');
  const tc = useTranslations('common');
  const tool = getTool(usePathname().slice(1));
  if (!tool) return <>{children}</>;

  const siblings = getToolsByCategory(tool.category);
  const position = siblings.findIndex((item) => item.id === tool.id);
  // Start after the current tool and wrap, so each tool in a category gets linked from others.
  const related = [...siblings.slice(position + 1), ...siblings.slice(0, position)].slice(
    0,
    MAX_RELATED
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-8 md:py-8">
      <header className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-balance">
            {t(`tools.${tool.id}.title`)}
          </h1>
          <p className="text-muted-foreground mt-1 max-w-2xl">
            {t(`tools.${tool.id}.description`)}
          </p>
        </div>
        <FavoriteToggle id={tool.id} />
      </header>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6">{children}</div>

      {related.length > 0 && (
        <nav aria-labelledby="related-tools" className="mt-12 border-t pt-6">
          <h2 id="related-tools" className="mb-3 text-sm font-medium">
            {tc('relatedTools')}
          </h2>
          <ul className="flex flex-wrap gap-2">
            {related.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/${item.id}`}
                  className="hover:bg-accent focus-visible:ring-ring inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm outline-none focus-visible:ring-2"
                >
                  <item.icon aria-hidden className="text-muted-foreground size-4" />
                  {t(`tools.${item.id}.title`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
