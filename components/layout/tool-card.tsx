'use client';

import { FavoriteToggle } from '@/components/layout/favorite-toggle';
import type { LocalizedTool } from '@/hooks/use-tools';
import { Link } from '@/i18n/navigation';

export function ToolCard({ tool }: { tool: LocalizedTool }) {
  const Icon = tool.icon;

  return (
    <li className="group bg-card hover:border-foreground/25 focus-within:border-ring relative flex gap-3 rounded-lg border p-4 pr-12 transition-colors">
      <Icon
        aria-hidden
        className="text-muted-foreground group-hover:text-foreground mt-0.5 size-5 shrink-0"
      />
      <div className="min-w-0">
        {/* The link covers the card, while the favorite button stays a separate control above it. */}
        <Link
          href={`/${tool.id}`}
          className="font-medium outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-ring"
        >
          {tool.title}
        </Link>
        <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">{tool.description}</p>
      </div>
      <FavoriteToggle id={tool.id} className="absolute top-2 right-2 z-10" />
    </li>
  );
}
