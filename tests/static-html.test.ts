import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { useComputedRefreshable } from '@/hooks/use-computed-refreshable';

describe('useComputedRefreshable', () => {
  it('does not compute while prerendering, so random values stay out of the static HTML', () => {
    const compute = vi.fn(() => 'secret');
    const Probe = () => createElement('p', null, useComputedRefreshable(compute)[0]);
    expect(renderToString(createElement(Probe))).toBe('<p></p>');
    expect(compute).not.toHaveBeenCalled();
  });
});
