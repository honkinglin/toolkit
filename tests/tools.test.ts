import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import en from '@/locales/en';
import zh from '@/locales/zh';
import { parseFavorites } from '@/lib/favorites';
import { searchTools } from '@/lib/search-tools';
import { categories, tools } from '@/lib/tools';

const appDir = new URL('../app/[locale]/', import.meta.url);
const ids = tools.map((tool) => tool.id);

function keyPaths(value: object, prefix = ''): string[] {
  return Object.entries(value).flatMap(([key, child]) =>
    child && typeof child === 'object' ? keyPaths(child, `${prefix}${key}.`) : [`${prefix}${key}`]
  );
}

describe('tool registry', () => {
  it('lists exactly the routes that exist', () => {
    const routes = readdirSync(appDir).filter(
      (name) => !name.startsWith('[') && existsSync(new URL(`${name}/page.tsx`, appDir))
    );
    expect([...ids].sort()).toEqual(routes.sort());
  });

  it.each(ids)('%s has metadata for its own id', (id) => {
    expect(readFileSync(new URL(`${id}/layout.tsx`, appDir), 'utf8')).toContain(
      `createToolMetadata('${id}')`
    );
  });

  it('has tools in every category', () => {
    for (const category of categories) {
      expect(tools.some((tool) => tool.category === category.id)).toBe(true);
    }
  });
});

describe('translations', () => {
  it('have the same keys in every language', () => {
    expect(keyPaths(zh).sort()).toEqual(keyPaths(en).sort());
  });

  it('name exactly the registered tools', () => {
    expect(Object.keys(en.home.tools).sort()).toEqual([...ids].sort());
  });
});

describe('search', () => {
  const localize = (messages: typeof en) =>
    tools.map((tool) => ({ ...tool, ...messages.home.tools[tool.id] }));

  it('matches all words in any order, in either language', () => {
    expect(
      searchTools(localize(en), 'yaml json')
        .map((tool) => tool.id)
        .slice(0, 2)
        .sort()
    ).toEqual(['json-to-yaml', 'yaml-to-json']);
    expect(searchTools(localize(zh as typeof en), '二维码')).toHaveLength(2);
    expect(searchTools(localize(zh as typeof en), 'qr code')).toHaveLength(2);
  });

  it('finds tools by keyword, and nothing for nonsense', () => {
    expect(searchTools(localize(en), 'totp')[0].id).toBe('otp-code-generator');
    expect(searchTools(localize(en), 'zzzz')).toEqual([]);
  });
});

describe('favorites', () => {
  it('migrates the old format and drops unknown tools', () => {
    const saved = JSON.stringify([
      { id: 'bcrypt', title: 'x', href: '/en/bcrypt' },
      'json-diff',
      'gone',
      null,
      'bcrypt',
    ]);
    expect(parseFavorites(saved)).toEqual(['bcrypt', 'json-diff']);
    expect(parseFavorites('{bad')).toEqual([]);
    expect(parseFavorites(null)).toEqual([]);
  });
});
