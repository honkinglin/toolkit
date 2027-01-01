'use client';

import { Heart } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { useFavorites } from '@/contexts/favorites-context';
import type { ToolId } from '@/lib/tools';
import { cn } from '@/lib/utils';

export function FavoriteToggle({ id, className }: { id: ToolId; className?: string }) {
  const t = useTranslations('common');
  const { isFavorited, toggleFavorite } = useFavorites();
  const favorited = isFavorited(id);
  const label = favorited ? t('removeFavorite') : t('addFavorite');

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => toggleFavorite(id)}
      aria-label={label}
      aria-pressed={favorited}
      title={label}
      className={className}
    >
      <Heart
        className={cn('size-4', favorited ? 'fill-red-500 text-red-500' : 'text-muted-foreground')}
      />
    </Button>
  );
}
