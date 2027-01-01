'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ToolCard } from '@/components/layout/tool-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useFavorites } from '@/contexts/favorites-context';
import { useTools, type LocalizedTool } from '@/hooks/use-tools';
import { searchTools } from '@/lib/search-tools';
import { categories, type CategoryId } from '@/lib/tools';

function ToolSection({ title, tools }: { title?: string; tools: LocalizedTool[] }) {
  if (tools.length === 0) return null;
  return (
    <section>
      {title && <h2 className="mb-3 text-lg font-semibold">{title}</h2>}
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </ul>
    </section>
  );
}

export function HomeContent() {
  const t = useTranslations('home');
  const tools = useTools();
  const { favorites } = useFavorites();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryId | null>(null);

  const results = useMemo(
    () => searchTools(tools, query).filter((tool) => !category || tool.category === category),
    [tools, query, category]
  );
  const browsing = !query.trim() && !category;
  const favoriteTools = favorites.flatMap((id) => tools.filter((tool) => tool.id === id));

  return (
    <>
      <div className="mt-6 space-y-4">
        <div className="relative max-w-xl">
          <Search
            aria-hidden
            className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2"
          />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('searchPlaceholder')}
            aria-label={t('searchPlaceholder')}
            className="h-11 pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {[null, ...categories.map((item) => item.id)].map((id) => (
            <Button
              key={id ?? 'all'}
              size="sm"
              variant={category === id ? 'default' : 'outline'}
              aria-pressed={category === id}
              onClick={() => setCategory(id)}
            >
              {id ? t(`categories.${id}`) : t('allCategories')}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-8 space-y-10">
        {browsing ? (
          <>
            <ToolSection title={t('favorites')} tools={favoriteTools} />
            <ToolSection
              title={t('featuredTools')}
              tools={tools.filter((tool) => 'featured' in tool)}
            />
            {categories.map(({ id }) => (
              <ToolSection
                key={id}
                title={t(`categories.${id}`)}
                tools={tools.filter((tool) => tool.category === id)}
              />
            ))}
          </>
        ) : results.length > 0 ? (
          <ToolSection tools={results} />
        ) : (
          <div className="space-y-3 py-8">
            <p className="font-medium">{t('noToolsFound', { query })}</p>
            <p className="text-muted-foreground text-sm">{t('noToolsHint')}</p>
            <Button
              variant="outline"
              onClick={() => {
                setQuery('');
                setCategory(null);
              }}
            >
              {t('clearSearch')}
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
