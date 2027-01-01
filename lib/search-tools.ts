export interface SearchableTool {
  id: string;
  title: string;
  description: string;
  keywords?: string;
}

/**
 * Every word must match somewhere. Matches in the title rank first, then ids and keywords,
 * then descriptions. Ids are English in every locale, so "json yaml" also works in Chinese.
 */
export function searchTools<T extends SearchableTool>(items: readonly T[], query: string): T[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [...items];

  return items
    .map((item) => {
      const title = item.title.toLowerCase();
      const names = `${item.id.replace(/-/g, ' ')} ${item.id} ${item.keywords ?? ''}`.toLowerCase();
      const description = item.description.toLowerCase();

      let score = 0;
      for (const word of words) {
        if (title.startsWith(word)) score += 4;
        else if (title.includes(word)) score += 3;
        else if (names.includes(word)) score += 2;
        else if (description.includes(word)) score += 1;
        else return { item, score: 0 };
      }
      return { item, score };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((result) => result.item);
}
