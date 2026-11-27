/** Page gmbh-gruendung-kosten : capital ≥ 25 000 €, associés, Sachgründung, Musterprotokoll / statuts. */
import { gruendungKapGes, musterMoeglich, DE } from '../engine';
import { T, eur, type L, yesNoOpts, EX } from './_kit';
import { postenRows, kurzRows, quellenNotar } from './_kosten';
import { pfad } from './_schritte';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet Ihre GmbH beim Notar und beim Register?', 'What will your GmbH cost at the notary and register?'),
  cta: T(l, 'Wie viel Sie vorher einzahlen', 'How much you pay in first'),
  ensuite: { texte: T(l, 'Vereinbaren Sie den Beurkundungstermin beim Notar; mindestens die Hälfte des Mindestkapitals zahlen Sie vor der Anmeldung zum Register ein.', 'Book the notarisation appointment; pay in at least half of the minimum capital before the register filing.'), lien: [T(l, 'Wie viel Sie vorher einzahlen →', 'How much you pay in first →'), pfad(l, 'stammkapital-gmbh', 'gmbh-share-capital-payment', 'land=1')] },
  exemple: (v) => T(l, `Beispiel: eine Gründerin, ${eur(v.kapital, l)} Stammkapital in bar, Musterprotokoll`, `Example: one founder, ${eur(v.kapital, l)} cash capital, model protocol`),
  inputs: [
    { id: 'kapital', label: T(l, 'Stammkapital', 'Share capital'), help: T(l, `Mindestens ${eur(DE.gmbh.stammkapitalMin, l)}`, `At least ${eur(DE.gmbh.stammkapitalMin, l)}`), def: EX.kapitalGmbH, unit: '€', max: 100000000 },
    { id: 'gesellschafter', label: T(l, 'Gesellschafter', 'Shareholders'), def: EX.gesellschafter, max: 50 },
    { id: 'muster', label: T(l, 'Gründung mit Musterprotokoll?', 'Use the model protocol?'), help: T(l, 'Nur bis drei Gesellschafter, ein Geschäftsführer, Bargründung.', 'Up to three shareholders, one director, cash only.'), def: EX.muster, options: yesNoOpts(l) },
    { id: 'sach', label: T(l, 'Bringt jemand Sachen statt Geld ein (Sachgründung)?', 'Is anyone contributing assets instead of cash?'), def: EX.sach, options: yesNoOpts(l), avance: true },
  ],
  run: (v) => {
    const kapital = Math.max(DE.gmbh.stammkapitalMin, v.kapital), n = Math.max(1, Math.round(v.gesellschafter));
    const k = gruendungKapGes({ kapital, gesellschafter: n, muster: v.muster === 1, sach: v.sach === 1 });
    const kein = v.muster === 1 && !musterMoeglich(n, v.sach === 1);
    return {
      head: [T(l, 'Notar und Handelsregister Ihrer GmbH', 'Notary and commercial register for your GmbH'), eur(k.gesamt, l, 2)],
      rows: kurzRows(k, l),
      alert: v.kapital < DE.gmbh.stammkapitalMin ? T(l, `Unter ${eur(DE.gmbh.stammkapitalMin, l)} ist es eine UG; gerechnet mit dem Mindestkapital.`, `Below ${eur(DE.gmbh.stammkapitalMin, l)} it is a UG; computed with the minimum capital.`) : kein ? T(l, 'Musterprotokoll hier nicht möglich (mehr als drei Gesellschafter oder Sacheinlage): gerechnet mit eigener Satzung.', 'Model protocol not possible here (more than three shareholders or assets contributed): computed with custom articles.') : undefined,
      note: T(l, 'Dazu kommt die Gewerbeanmeldung der Stadt. Ohne Dokumentenpauschale, Registerabrufe und Sachgründungsbericht. Bei Sachgründung prüft das Gericht den Wert; Gutachterkosten kommen dazu.', 'On top comes the city’s trade registration. Excludes copying charges, register look-ups and the in-kind formation report. With assets contributed, the court checks their value; valuation costs come on top.'),
      details: postenRows(k, l),
      sources: quellenNotar(l),
    };
  },
});
