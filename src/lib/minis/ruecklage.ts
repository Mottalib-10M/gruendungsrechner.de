/** Page ug-gruenden : réserve légale ¼ du Jahresüberschuss, année où 25 000 € sont atteints. */
import { ugRuecklage, DE } from '../engine';
import { T, eur, type L, EX } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'In wie vielen Jahren wird Ihre UG zur GmbH?', 'How many years until your UG can become a GmbH?'),
  cta: T(l, 'Was die UG-Gründung kostet', 'What forming a UG costs'),
  ensuite: { texte: T(l, 'Stellen Sie in jedem Jahresabschluss ein Viertel des Jahresüberschusses in die gesetzliche Rücklage ein.', 'In every set of annual accounts, put a quarter of the annual surplus into the statutory reserve.') },
  exemple: (v) => T(l, `Beispiel: ${eur(v.start, l)} Stammkapital, ${eur(v.ueberschuss, l)} Jahresüberschuss`, `Example: ${eur(v.start, l)} share capital, ${eur(v.ueberschuss, l)} annual surplus`),
  inputs: [
    { id: 'start', label: T(l, 'Stammkapital bei Gründung', 'Share capital at formation'), def: EX.kapitalUG, unit: '€', max: DE.gmbh.stammkapitalMin - 1 },
    { id: 'ueberschuss', label: T(l, 'Jahresüberschuss der UG (nach Steuern)', 'UG annual surplus (after tax)'), def: 20000, unit: '€', max: 100000000 },
  ],
  run: (v) => {
    const r = ugRuecklage(v.start, v.ueberschuss);
    const letzte = r.jahre[r.jahre.length - 1];
    return {
      head: [T(l, `Jahre bis ${eur(DE.gmbh.stammkapitalMin, l)}`, `Years to ${eur(DE.gmbh.stammkapitalMin, l)}`), r.jahreBisZiel == null ? T(l, 'nicht absehbar', 'not in sight') : T(l, `${r.jahreBisZiel} Jahre`, `${r.jahreBisZiel} years`)],
      rows: [
        [T(l, 'Pflicht-Rücklage pro Jahr (ein Viertel)', 'Compulsory reserve per year (a quarter)'), eur(v.ueberschuss * DE.gmbh.ugRuecklageAnteil, l)],
        [T(l, 'Stammkapital plus Rücklage am Ende', 'Capital plus reserve at the end'), letzte ? eur(letzte.summe, l) : eur(v.start, l)],
      ],
      alert: v.ueberschuss <= 0 ? T(l, 'Ohne Überschuss keine Rücklage: Sie können das Kapital nur durch eigene Einzahlung erhöhen.', 'No surplus, no reserve: you can only raise capital by paying in yourself.') : undefined,
      note: T(l, 'Verluste aus Vorjahren werden zuerst abgezogen. Schneller geht es mit einer Kapitalerhöhung gegen Einlage.', 'Losses carried forward are deducted first. A cash capital increase is faster.'),
      sources: T(l, '§ 5a Abs. 3 und 5 GmbHG.', 's. 5a(3), (5) GmbHG.'),
    };
  },
});
