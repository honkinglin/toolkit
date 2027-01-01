import { getTool, type ToolId } from './tools';

/**
 * Reads saved favorites. Earlier versions stored `{ id, title, href }` objects, which froze the
 * language they were saved in, so only the id is kept. Tools that no longer exist are dropped.
 */
export function parseFavorites(saved: string | null): ToolId[] {
  if (!saved) return [];
  try {
    const entries: unknown = JSON.parse(saved);
    if (!Array.isArray(entries)) return [];
    const ids = entries.flatMap((entry) => {
      const tool = getTool(typeof entry === 'string' ? entry : String(entry?.id));
      return tool ? [tool.id] : [];
    });
    return Array.from(new Set(ids));
  } catch {
    return [];
  }
}
