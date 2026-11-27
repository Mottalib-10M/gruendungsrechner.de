/** Page ug-gruendung-kosten : voie (Musterprotokoll / statuts propres), associés 1-3, capital < 25 000 €, en ligne. */
import { gruendungKapGes, DE } from '../engine';
import { T, eur, type L, yesNoOpts, EX } from './_kit';
import { postenRows, kurzRows, quellenNotar } from './_kosten';
import { pfad, gewerbeSpanne } from './_schritte';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet Ihre UG beim Notar und beim Register?', 'What will your UG cost at the notary and register?'),
  cta: T(l, 'Wie schnell die UG zur GmbH wird', 'How fast the UG becomes a GmbH'),
  ensuite: { texte: T(l, 'Vereinbaren Sie den Beurkundungstermin beim Notar (vor Ort oder per Video); das Stammkapital der UG zahlen Sie vor der Anmeldung zum Register voll ein.', 'Book the notarisation appointment (in person or by video); pay in the UG’s share capital in full before the register filing.'), lien: [T(l, 'Wie viel Sie vorher einzahlen →', 'How much you pay in first →'), pfad(l, 'stammkapital-gmbh', 'gmbh-share-capital-payment', 'land=1')] },
  exemple: (v) => T(l, `Beispiel: eine Gründerin, ${eur(v.kapital, l)} Stammkapital, Musterprotokoll`, `Example: one founder, ${eur(v.kapital, l)} share capital, model protocol`),
  inputs: [
    { id: 'kapital', label: T(l, 'Stammkapital der UG', 'UG share capital'), help: T(l, `Mindestens 1 €, unter ${eur(DE.gmbh.stammkapitalMin, l)}`, `At least €1, below ${eur(DE.gmbh.stammkapitalMin, l)}`), def: EX.kapitalUG, unit: '€', max: DE.gmbh.stammkapitalMin - 1 },
    { id: 'gesellschafter', label: T(l, 'Gesellschafter', 'Shareholders'), def: EX.gesellschafter, options: [1, 2, 3].map((n) => ({ value: String(n), label: String(n) })) },
    { id: 'muster', label: T(l, 'Gründung mit Musterprotokoll?', 'Use the model protocol?'), help: T(l, 'Gesetzliches Formular, nur ein Geschäftsführer (bei zwei Gründern ist nur einer Geschäftsführer), keine eigenen Regeln.', 'Statutory form, one managing director only (with two founders, only one of them manages), no custom rules.'), def: EX.muster, options: yesNoOpts(l) },
    { id: 'online', label: T(l, 'Beurkundung per Video?', 'Notarised by video call?'), def: EX.online, options: yesNoOpts(l), avance: true },
  ],
  run: (v) => {
    const k = gruendungKapGes({ kapital: Math.max(1, v.kapital), gesellschafter: v.gesellschafter, muster: v.muster === 1, online: v.online === 1 });
    return {
      head: [T(l, 'Notar und Handelsregister Ihrer UG', 'Notary and commercial register for your UG'), eur(k.gesamt, l, 2)],
      // Total « tout compris » (testeurs du 27/11) : notaire + registre + Gewerbeanmeldung des villes lues.
      rows: [...kurzRows(k, l), (() => { const g = gewerbeSpanne('jp'); return [T(l, 'Zusammen mit der Gewerbeanmeldung, je nach Stadt', 'Total with trade registration, depending on the city'), `${eur(k.gesamt + g.von, l, 2)} ${T(l, 'bis', 'to')} ${eur(k.gesamt + g.bis, l, 2)}`] as [string, string]; })()],
      note: T(l, 'Dazu kommen Dokumentenpauschale und Registerabrufe des Notars (meist wenige Euro). Das Stammkapital ist kein Kostenpunkt: es bleibt Vermögen der UG.', 'On top come the notary’s copying charges and register look-ups (usually a few euros). The share capital is not a cost: it stays with the UG.'),
      alert: v.muster !== 1 ? T(l, `Ohne Musterprotokoll gilt der Mindestwert von ${eur(DE.notar.wertGesellschaftsvertragMin, l)}: die Beurkundung wird teurer.`, `Without the model protocol the minimum value of ${eur(DE.notar.wertGesellschaftsvertragMin, l)} applies, so notarisation costs more.`)
        : v.gesellschafter >= 2 ? T(l, 'Mit Musterprotokoll darf nur einer von Ihnen Geschäftsführer sein. Beide? Dann „Nein“ wählen.', 'With the model protocol only one of you may be managing director. Both? Then choose “No”.') : undefined,
      details: postenRows(k, l),
      sources: quellenNotar(l),
    };
  },
});
