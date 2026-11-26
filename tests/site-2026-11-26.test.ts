/** Contrôles propres à gruendungsrechner.de : menu court, chaque page dans une rubrique, chaque mini rendu proprement. */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { navCategories } from '../src/i18n/nav';
import { PAGES } from '../src/lib/guides';
import MiniSim from '../src/components/calc/MiniSim';

describe('menu', () => {
  it('au plus 5 rubriques, chaque page dans une rubrique', () => {
    for (const lang of ['de', 'en'] as const) {
      const cats = navCategories(lang);
      expect(cats.length).toBeLessThanOrEqual(5);
      const ids = new Set(cats.flatMap((c) => c.links.map((l) => l.href)));
      expect(ids.size).toBeGreaterThanOrEqual(PAGES.length);
    }
  });
});

describe('minis', () => {
  const kinds = ['wegweiser', ...PAGES.map((p) => p.mini!).filter(Boolean)];
  for (const kind of kinds) for (const lang of ['de', 'en'] as const) {
    it(`${kind} ${lang} : exemple ou attente, aucun § avant les sources, pas de NaN`, () => {
      const h = renderToStaticMarkup(createElement(MiniSim, { kind, lang, idPrefix: 't' }));
      expect(h).toMatch(/data-exemple|data-attente/);
      expect(h.split('data-sources')[0]).not.toMatch(/§\s*\d|Art\.\s*\d/);
      expect(h).not.toMatch(/NaN|undefined/);
    });
  }
});
