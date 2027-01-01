'use client';

import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { useTools } from '@/hooks/use-tools';
import { useRouter } from '@/i18n/navigation';
import { searchTools } from '@/lib/search-tools';
import { cn } from '@/lib/utils';

export function CommandPalette() {
  const t = useTranslations('home');
  const tc = useTranslations('common');
  const router = useRouter();
  const tools = useTools();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const results = useMemo(() => searchTools(tools, query), [tools, query]);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    setQuery('');
    setActive(0);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((current) => !current);
        setQuery('');
        setActive(0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (open)
      document.getElementById(`palette-option-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const openTool = (id: string) => {
    handleOpenChange(false);
    router.push(`/${id}`);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    // Enter confirms a candidate while an input method is composing; it must not open a tool.
    if (event.nativeEvent.isComposing || results.length === 0) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive((active + step + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      openTool(results[active].id);
    }
  };

  return (
    <>
      <Button
        variant="outline"
        onClick={() => handleOpenChange(true)}
        aria-label={t('searchPlaceholder')}
        aria-keyshortcuts="Meta+K Control+K"
        className="text-muted-foreground w-9 justify-start px-2.5 font-normal sm:w-64"
      >
        <Search aria-hidden className="size-4" />
        <span className="hidden sm:inline">{t('searchPlaceholder')}</span>
        <kbd className="bg-muted ml-auto hidden rounded border px-1.5 font-mono text-xs sm:inline">
          ⌘K
        </kbd>
      </Button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent
          showCloseButton={false}
          className="top-[12vh] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-xl"
        >
          <DialogTitle className="sr-only">{t('searchPlaceholder')}</DialogTitle>
          <DialogDescription className="sr-only">{tc('searchHint')}</DialogDescription>
          <div className="flex items-center gap-2 border-b px-4">
            <Search aria-hidden className="text-muted-foreground size-4 shrink-0" />
            <input
              autoFocus
              role="combobox"
              aria-expanded
              aria-controls="palette-results"
              aria-activedescendant={results.length > 0 ? `palette-option-${active}` : undefined}
              aria-label={t('searchPlaceholder')}
              placeholder={t('searchPlaceholder')}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={handleKeyDown}
              className="placeholder:text-muted-foreground h-12 w-full bg-transparent text-base outline-none"
            />
          </div>
          <ul
            id="palette-results"
            role="listbox"
            aria-label={t('searchPlaceholder')}
            className="max-h-[50vh] overflow-y-auto p-2"
          >
            {results.map((tool, index) => (
              <li
                key={tool.id}
                id={`palette-option-${index}`}
                role="option"
                aria-selected={index === active}
                onMouseMove={() => setActive(index)}
                onClick={() => openTool(tool.id)}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm',
                  index === active && 'bg-accent'
                )}
              >
                <tool.icon aria-hidden className="text-muted-foreground size-4 shrink-0" />
                <span className="truncate">{tool.title}</span>
                <span className="text-muted-foreground ml-auto shrink-0 text-xs">
                  {t(`categories.${tool.category}`)}
                </span>
              </li>
            ))}
          </ul>
          {results.length === 0 && (
            <p role="status" className="text-muted-foreground px-4 pb-6 text-center text-sm">
              {t('noToolsFound', { query })}
            </p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
