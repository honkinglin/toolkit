'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { parseFavorites } from '@/lib/favorites';
import type { ToolId } from '@/lib/tools';

interface FavoritesContextType {
  favorites: ToolId[];
  toggleFavorite: (id: ToolId) => void;
  isFavorited: (id: ToolId) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

const FAVORITES_KEY = 'toolkit-favorites';

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<ToolId[]>([]);

  // localStorage is unavailable during server rendering, so load after mount.
  useEffect(() => {
    const load = () => {
      try {
        setFavorites(parseFavorites(localStorage.getItem(FAVORITES_KEY)));
      } catch {
        // Storage can be blocked by the browser; favorites then last for this visit only.
      }
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === FAVORITES_KEY) load();
    };

    load();
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggleFavorite = useCallback(
    (id: ToolId) => {
      const next = favorites.includes(id)
        ? favorites.filter((favorite) => favorite !== id)
        : [...favorites, id];
      setFavorites(next);
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // See above.
      }
    },
    [favorites]
  );

  const value = useMemo(
    () => ({ favorites, toggleFavorite, isFavorited: (id: ToolId) => favorites.includes(id) }),
    [favorites, toggleFavorite]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used within a FavoritesProvider');
  return context;
}
