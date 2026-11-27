/** Page handelsregistereintrag : coût d'une inscription ultérieure (registre + Beglaubigung du notaire). */
import { spaetereEintragung, SPAETER, DE } from '../engine';
import { T, eur, type L, EX } from './_kit';
import { postenRows, kurzRows, quellenNotar } from './_kosten';
import type { MiniSpec } from '../mini-types';
const LIB: Record<string, [string, string]> = {
  gf: ['Neuer Geschäftsführer (GmbH/UG)', 'New managing director (GmbH/UG)'], prokura: ['Prokura erteilen (GmbH/UG)', 'Grant a general power of attorney (GmbH/UG)'],
  adresse: ['Neue Geschäftsanschrift (GmbH/UG)', 'New business address (GmbH/UG)'], ekAenderung: ['Änderung beim e.K. (z. B. Firma, Inhaber-Wohnort)', 'Change for an e.K. (e.g. name)'],
  ekLoeschung: ['e.K. löschen (Firma erloschen)', 'Strike off an e.K.'], aufloesung: ['GmbH auflösen, Liquidator eintragen', 'Dissolve a GmbH, register the liquidator'],
};
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet die Eintragung oder Änderung?', 'What does the entry or change cost?'),
  cta: T(l, 'GmbH auflösen: das Sperrjahr', 'Dissolving a GmbH: the blocking year'),
  ensuite: { texte: T(l, 'Lassen Sie die Anmeldung beim Notar beglaubigen; die Kosten oben enthalten Beglaubigung und Datenübermittlung ans Registergericht.', 'Have the filing certified by a notary; the costs above include certification and data transfer to the register court.') },
  exemple: (v) => T(l, `Beispiel: Geschäftsführerwechsel, ${eur(v.kapital, l)} Stammkapital`, `Example: change of director, ${eur(v.kapital, l)} share capital`),
  inputs: [
    { id: 'art', label: T(l, 'Was soll eingetragen werden?', 'What is to be registered?'), def: 1, options: SPAETER.map((a, i) => ({ value: String(i + 1), label: T(l, ...LIB[a]) })) },
    { id: 'kapital', label: T(l, 'Stammkapital der GmbH oder UG', 'Share capital of the GmbH or UG'), def: EX.kapitalGmbH, unit: '€', max: 100000000, showIf: (v) => [1, 2, 6].includes(v.art) },
  ],
  run: (v) => {
    const a = SPAETER[v.art - 1] ?? 'gf', k = spaetereEintragung(a, Math.max(1, v.kapital));
    return {
      head: [T(l, 'Kosten der Eintragung', 'Cost of the entry'), eur(k.gesamt, l, 2)],
      rows: kurzRows(k, l),
      note: [1, 2, 6].includes(v.art) ? T(l, `Wert der Anmeldung: 1 % des Stammkapitals, mindestens ${eur(DE.notar.wertAnmeldungMin, l)}.`, `Filing value: 1% of share capital, at least ${eur(DE.notar.wertAnmeldungMin, l)}.`) : undefined,
      details: postenRows(k, l),
      sources: quellenNotar(l),
    };
  },
});
